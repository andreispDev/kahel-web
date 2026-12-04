/**
 * Public counters for the landing page: visits, downloads and likes.
 *
 *   GET  /api/stats                  -> { visits, downloads, likes }
 *   POST /api/stats?event=visit      -> counts one visit per visitor per day
 *   POST /api/stats?event=download   -> counts one download per visitor per day
 *   POST /api/stats?event=like       -> counts one like per visitor, ever
 *
 * Runs as a Vercel Function. The Redis URL and token live only in server environment
 * variables; the browser never sees them. Nothing personal is stored: a visitor is a
 * salted SHA-256 of their IP and browser, used only to stop double counting.
 */
import { createHash } from 'node:crypto'

type Counts = { visits: number; downloads: number; likes: number }
type Event = 'visit' | 'download' | 'like'

const KEYS = { visits: 'kahel:visits', downloads: 'kahel:downloads', likes: 'kahel:likes' } as const
const EVENTS: Record<Event, { counter: string; ttl: number }> = {
  visit: { counter: KEYS.visits, ttl: 60 * 60 * 24 },
  download: { counter: KEYS.downloads, ttl: 60 * 60 * 24 },
  like: { counter: KEYS.likes, ttl: 0 },
}

// Mark the visitor and bump the counter in one atomic step, then read all three counts.
const SCRIPT = `
local fresh
if tonumber(ARGV[1]) > 0 then
  fresh = redis.call('SET', KEYS[1], '1', 'NX', 'EX', ARGV[1])
else
  fresh = redis.call('SET', KEYS[1], '1', 'NX')
end
if fresh then redis.call('INCR', KEYS[2]) end
local v = redis.call('MGET', KEYS[3], KEYS[4], KEYS[5])
return { tonumber(v[1]) or 0, tonumber(v[2]) or 0, tonumber(v[3]) or 0, fresh and 1 or 0 }`

function store() {
  // Works with Upstash directly or through the Vercel marketplace integration.
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN
  if (!url || !token) return null
  return async (command: (string | number)[]) => {
    const res = await fetch(url, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(command),
    })
    if (!res.ok) throw new Error(`store ${res.status}`)
    return ((await res.json()) as { result: unknown }).result
  }
}

const json = (body: unknown, status = 200, cache = 'no-store') =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache },
  })

const toCounts = (v: unknown[]): Counts => ({
  visits: Number(v[0]) || 0,
  downloads: Number(v[1]) || 0,
  likes: Number(v[2]) || 0,
})

function visitorId(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || req.headers.get('x-real-ip') || ''
  const ua = req.headers.get('user-agent') ?? ''
  const salt = process.env.STATS_SALT ?? ''
  return createHash('sha256').update(`${salt}|${ip}|${ua}`).digest('hex').slice(0, 32)
}

/** Only this site's own pages may record events. */
function sameOrigin(req: Request) {
  const origin = req.headers.get('origin')
  if (!origin) return false
  try {
    const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host')
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export async function GET() {
  const run = store()
  if (!run) return json({ error: 'not configured' }, 503)
  try {
    const v = (await run(['MGET', KEYS.visits, KEYS.downloads, KEYS.likes])) as unknown[]
    return json(toCounts(v), 200, 'public, s-maxage=30, stale-while-revalidate=120')
  } catch {
    return json({ error: 'unavailable' }, 503)
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: 'forbidden' }, 403)
  const event = new URL(req.url).searchParams.get('event') as Event | null
  if (!event || !(event in EVENTS)) return json({ error: 'unknown event' }, 400)
  const run = store()
  if (!run) return json({ error: 'not configured' }, 503)

  const { counter, ttl } = EVENTS[event]
  const seen = `kahel:seen:${event}:${visitorId(req)}`
  try {
    const v = (await run(['EVAL', SCRIPT, 5, seen, counter, KEYS.visits, KEYS.downloads, KEYS.likes, ttl])) as unknown[]
    return json({ ...toCounts(v), counted: v[3] === 1 })
  } catch {
    return json({ error: 'unavailable' }, 503)
  }
}
