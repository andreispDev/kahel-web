import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'

export type Stats = { visits: number; downloads: number; likes: number }

const LIKED = 'kahel:liked'
const VISITED = 'kahel:visited'

/** POSTs carry no body and no personal data: the event name is the whole message. */
const send = (event: 'visit' | 'download' | 'like') =>
  fetch(`/api/stats?event=${event}`, { method: 'POST', keepalive: true }).then((r) => (r.ok ? (r.json() as Promise<Stats>) : null))

// Remembered likes come from localStorage; the server render always assumes "not liked yet".
const onStorage = (cb: () => void) => {
  window.addEventListener('storage', cb)
  return () => window.removeEventListener('storage', cb)
}
const storedLike = () => {
  try {
    return localStorage.getItem(LIKED) === '1'
  } catch {
    return false
  }
}

const read = () => fetch('/api/stats').then((r) => (r.ok ? (r.json() as Promise<Stats>) : null))

/**
 * Loads the public counters, records this visit once per browser session, and offers
 * `like` and `downloaded`. If the API isn't there (no store configured), `stats` stays null.
 */
export function useStats() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [failed, setFailed] = useState(false)
  const remembered = useSyncExternalStore(onStorage, storedLike, () => false)
  const [likedNow, setLikedNow] = useState(false)
  const liked = remembered || likedNow

  useEffect(() => {
    let alive = true
    let first = false
    try {
      first = sessionStorage.getItem(VISITED) !== '1'
      if (first) sessionStorage.setItem(VISITED, '1')
    } catch {
      /* storage blocked: still show the numbers */
    }
    ;(first ? send('visit') : read())
      .then((s) => {
        if (!alive) return
        if (s) setStats(s)
        else setFailed(true)
      })
      .catch(() => alive && setFailed(true))
    return () => {
      alive = false
    }
  }, [])

  const like = useCallback(() => {
    if (liked) return
    setLikedNow(true)
    setStats((s) => (s ? { ...s, likes: s.likes + 1 } : s))
    try {
      localStorage.setItem(LIKED, '1')
    } catch {
      /* ignore */
    }
    send('like')
      .then((s) => s && setStats(s))
      .catch(() => {})
  }, [liked])

  const downloaded = useCallback(() => {
    send('download')
      .then((s) => s && setStats(s))
      .catch(() => {})
  }, [])

  return { stats, failed, liked, like, downloaded }
}
