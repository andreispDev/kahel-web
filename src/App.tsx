import { useCallback, useRef, useState, type CSSProperties } from 'react'
import {
  CalendarRange,
  Check,
  CircleCheck,
  Download,
  FolderDown,
  Hand,
  NotebookPen,
  Play,
  ShoppingBasket,
  UserRoundX,
  Wallet,
  WifiOff,
  type LucideIcon,
} from 'lucide-react'
import { DemoVideo, Logo, Marked, Phone, Shot, VIDEO_START } from './components'
import { useReveal } from './useReveal'
import { Carousel } from './Carousel'
import { SiteNav, StatsBar } from './Site'
import { useStats } from './useStats'

/**
 * Full link to the APK, set as VITE_APK_URL (in .env or Vercel). A GitHub release works well:
 * https://github.com/<you>/<repo>/releases/latest/download/kahel.apk
 * Left empty, the page shows "coming soon" instead of a link that would download the wrong thing.
 */
const APK_URL = (import.meta.env.VITE_APK_URL ?? '').trim()

const chapters = [
  { t: VIDEO_START, label: 'Opening the app' },
  { t: 4, label: 'Home and the pup’s tips' },
  { t: 10, label: 'A checklist note' },
  { t: 15, label: 'Grocery list with a budget' },
  { t: 18, label: 'The long-press menu' },
  { t: 25, label: 'Budget and the year plan' },
  { t: 34, label: 'Savings goals' },
]

const gallery = [
  ['home', 'Home'],
  ['budget', 'Monthly budget'],
  ['yearplan', 'Year plan'],
  ['yearplan-math', 'Year report'],
  ['notes', 'Notes'],
  ['note-editor', 'Checklist note'],
  ['lists', 'Buy lists'],
  ['list-detail', 'Grocery run'],
  ['longpress', 'Long-press menu'],
  ['goals', 'Savings goals'],
  ['tools', 'Little helpers'],
  ['settings', 'Pick your pup'],
] as const

const reasons: { icon: LucideIcon; tint: string; title: string; body: string }[] = [
  { icon: UserRoundX, tint: 'orange', title: 'No account to make', body: 'Open the app and start. There’s no sign-up, no email, no password to forget.' },
  { icon: WifiOff, tint: 'green', title: 'Works without signal', body: 'In the grocery aisle, on the MRT, in the province. Kahel never needs the internet.' },
  { icon: FolderDown, tint: 'peach', title: 'A backup you keep', body: 'Save everything to a file in Google Drive or Messenger, and bring it back on a new phone.' },
]

const groceries = [
  { name: 'Rice, 5 kg', price: '₱379', done: true },
  { name: 'Chicken', price: '₱689', done: true },
  { name: 'Coffee', price: '₱459', done: false },
  { name: 'Eggs, 1 tray', price: '₱240', done: false },
]

const fmt = (t: number) => {
  const s = Math.floor(t)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

function BentoHead({ icon: Icon, title, body }: { icon: LucideIcon; title: string; body: string }) {
  return (
    <div className="bento__head">
      <span className="bento__icon" aria-hidden="true">
        <Icon size={20} strokeWidth={2.2} />
      </span>
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  )
}

export default function App() {
  useReveal()
  const { stats, failed, liked, like, downloaded } = useStats()
  const video = useRef<HTMLVideoElement | null>(null)
  const [active, setActive] = useState<number | null>(null)
  const onReady = useCallback((v: HTMLVideoElement) => {
    video.current = v
    v.addEventListener('timeupdate', () => {
      let i = 0
      chapters.forEach((c, k) => {
        if (v.currentTime >= c.t) i = k
      })
      setActive(i)
    })
  }, [])
  const jump = (t: number) => {
    const v = video.current
    if (!v) return
    v.currentTime = t
    v.play().catch(() => {})
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteNav />

      <header className="hero" id="top">
        <div className="hero__glow" aria-hidden="true" />

        <div className="hero__intro wrap">
          <p className="wordmark rise" aria-hidden="true">kahel</p>
          <h1 className="rise" style={delay(120)}>
            <span className="hero__light">Budget, notes and buy lists that work</span>{' '}
            <span className="hero__bold">
              <Marked delay={800}>in two taps</Marked> and <Marked delay={1400} variant={1}>without signal</Marked>
            </span>
          </h1>
          <div className="hero__actions rise" style={delay(240)}>
            <a className="pill pill--light" href="#download">
              <Download size={18} aria-hidden /> Download for Android
            </a>
            <a className="pill pill--dark" href="#demo">
              <Play size={16} aria-hidden /> Watch the demo
            </a>
          </div>
          <p className="hero__note rise" style={delay(320)}>
            Free while in preview. No account, no internet needed. Android 7 or newer.
          </p>
        </div>

        <div className="hero__stage wrap">
          {/* Live-looking app pieces either side of the phone. Decorative: the video shows the real thing. */}
          <div className="float float--left" aria-hidden="true">
            <div className="mini mini--money">
              <div className="mini__top">
                <span className="mini__tag">December</span>
                <Wallet size={18} />
              </div>
              <p className="mini__label">Left to spend</p>
              <p className="mini__big">₱16,111</p>
              <div className="mini__bar"><span style={{ width: '64%' }} /></div>
              <div className="mini__split">
                <span>Income <b>₱25,000</b></span>
                <span>Spent <b>₱8,889</b></span>
              </div>
            </div>
            <div className="mini mini--tip">
              <span className="mini__pup"><Logo size={22} tone="white" /></span>
              <p>You still have ₱16,111 to spend this month. Nice pacing!</p>
            </div>
          </div>

          <div className="hero__phone">
            <Phone>
              <DemoVideo autoPlay />
            </Phone>
          </div>

          <div className="float float--right" aria-hidden="true">
            <span className="mini mini--badge"><WifiOff size={14} /> Saved offline</span>
            <div className="mini mini--list">
              <div className="mini__top">
                <b>Grocery run</b>
                <span className="mini__tag mini__tag--green">₱1,432 left</span>
              </div>
              <ul>
                {groceries.map((g) => (
                  <li key={g.name} className={g.done ? 'is-done' : ''}>
                    <span className="mini__check">{g.done && <Check size={12} strokeWidth={3.5} />}</span>
                    <span className="mini__item">{g.name}</span>
                    <span>{g.price}</span>
                  </li>
                ))}
              </ul>
              <div className="mini__bar"><span style={{ width: '43%' }} /></div>
            </div>
          </div>
        </div>
      </header>

      <main id="main">
        <div className="panel">
          <StatsBar stats={stats} failed={failed} liked={liked} onLike={like} />

          <section className="features wrap" id="features" aria-labelledby="features-title">
            <div className="bento">
              <div className="bento__intro" data-reveal>
                <h2 id="features-title" className="section-title">
                  Check your money.
                  <br />
                  Plan the year.
                  <br />
                  Shop on budget.
                </h2>
                <p className="section-lede">
                  Kahel puts the three things you check every payday in one place: how much is left, what you need to
                  buy, and the notes you keep forgetting.
                </p>
              </div>

              <article className="bento__card bento__card--home" data-reveal style={delay(80)}>
                <BentoHead
                  icon={Wallet}
                  title="See what’s left before you spend it"
                  body="Home opens on one number: what you can still spend this month. Log an expense in two taps."
                />
                <div className="bento__shot bento__shot--bottom">
                  <Shot name="home" alt="Kahel home screen showing ₱16,111 left to spend in December" sizes="(max-width: 860px) 70vw, 300px" />
                </div>
              </article>

              <article className="bento__card bento__card--list" data-reveal style={delay(140)}>
                <BentoHead
                  icon={ShoppingBasket}
                  title="Price your grocery list first"
                  body="Give a list a budget, add prices, tick things off at the store."
                />
                <div className="bento__ui" aria-hidden="true">
                  <div className="mini__top">
                    <b>Grocery run</b>
                    <span className="mini__tag">₱2,500 budget</span>
                  </div>
                  <ul className="bento__rows">
                    {groceries.slice(0, 3).map((g) => (
                      <li key={g.name} className={g.done ? 'is-done' : ''}>
                        <span className="mini__check">{g.done && <Check size={12} strokeWidth={3.5} />}</span>
                        <span className="mini__item">{g.name}</span>
                        <span>{g.price}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="bento__total">
                    <span>Remaining</span>
                    <b>₱1,432</b>
                  </div>
                </div>
              </article>

              <article className="bento__card bento__card--hold" data-reveal style={delay(200)}>
                <BentoHead
                  icon={Hand}
                  title="Hold anything for more"
                  body="Press and hold a note, list, item or expense to edit, duplicate, pin or delete it."
                />
                <div className="bento__actions" aria-hidden="true">
                  <span>Edit</span>
                  <span className="is-on"><CircleCheck size={15} /> Mark as bought</span>
                  <span>Duplicate</span>
                  <span className="is-danger">Remove</span>
                </div>
              </article>

              <article className="bento__card bento__card--year" data-reveal style={delay(120)}>
                <BentoHead
                  icon={CalendarRange}
                  title="Plan the whole year once"
                  body="Set your usual month (pay, SSS, PhilHealth, Pag-IBIG, bills) and Kahel copies it to all twelve. Change one month for the 13th month pay and the year adds itself up."
                />
                <div className="bento__pair">
                  <div className="bento__shot">
                    <Shot name="yearplan" alt="Year plan with twelve month tiles and money left in each" sizes="(max-width: 860px) 42vw, 200px" />
                  </div>
                  <div className="bento__shot bento__shot--low">
                    <Shot name="yearplan-math" alt="Year report with deductions, savings and ₱55,200 free money" sizes="(max-width: 860px) 42vw, 200px" />
                  </div>
                </div>
              </article>

              <article className="bento__card bento__card--notes" data-reveal style={delay(180)}>
                <BentoHead
                  icon={NotebookPen}
                  title="Notes that work like a checklist"
                  body="Checkboxes, bullets and steps, plus a photo or quick drawing when words aren’t enough."
                />
                <div className="bento__shot bento__shot--side">
                  <Shot name="note-editor" alt="Payday plan note with checkboxes, two already ticked" sizes="(max-width: 860px) 60vw, 240px" />
                </div>
              </article>
            </div>
          </section>

          <section className="reasons wrap" aria-labelledby="reasons-title">
            <div className="reasons__intro" data-reveal>
              <h2 id="reasons-title" className="section-title">Your money stays on your phone</h2>
              <p className="section-lede">Kahel was built for people who budget on the go, often without data.</p>
            </div>
            <dl className="reasons__list">
              {reasons.map((r, i) => {
                const Icon = r.icon
                return (
                  <div key={r.title} data-reveal style={delay(i * 110)}>
                    <span className={`reasons__icon reasons__icon--${r.tint}`} aria-hidden="true">
                      <Icon size={20} strokeWidth={2.2} />
                    </span>
                    <dt>{r.title}</dt>
                    <dd>{r.body}</dd>
                  </div>
                )
              })}
            </dl>
          </section>
        </div>

        <section className="demo" id="demo" aria-labelledby="demo-title">
          <div className="wrap demo__grid">
            <div className="demo__copy" data-reveal>
              <h2 id="demo-title" className="section-title">See it working</h2>
              <p className="section-lede">
                A real run through the app with sample data: a payday checklist, a grocery list with a budget, and a
                year plan. Pick a moment to jump to it.
              </p>
              <ol className="chapters">
                {chapters.map((c, i) => (
                  <li key={c.t}>
                    <button type="button" onClick={() => jump(c.t)} aria-current={active === i ? 'step' : undefined}>
                      <span className="chapters__time">{fmt(c.t)}</span>
                      <span>{c.label}</span>
                      <Play className="chapters__play" size={15} aria-hidden />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className="demo__visual" data-reveal style={delay(150)}>
              <span className="demo__glow" aria-hidden="true" />
              <Phone className="demo__phone">
                <DemoVideo controls rest={4.5} onReady={onReady} />
              </Phone>
            </div>
          </div>
        </section>

        <section className="gallery" aria-labelledby="gallery-title">
          <div className="wrap gallery__head" data-reveal>
            <h2 id="gallery-title" className="section-title">Every screen, as it looks today</h2>
            <p className="section-lede">Twelve screens from the current build. Hover to pause, or tap one to look closer.</p>
          </div>
          <Carousel items={gallery} />
        </section>

        <section className="pricing wrap" id="pricing" aria-labelledby="pricing-title">
          <div data-reveal>
            <h2 id="pricing-title" className="section-title">Pricing is on its way</h2>
            <p className="section-lede">
              Kahel is free while it’s in preview. Here’s the shape we’re considering. Prices and features aren’t final,
              and anything you’ve already saved stays yours either way.
            </p>
          </div>
          <div className="plans">
            <div className="plan" data-reveal>
              <h3>Free</h3>
              <p className="plan__price">₱0</p>
              <ul>
                <li><Check size={18} strokeWidth={3} aria-hidden /> Budget, year plan and buy lists</li>
                <li><Check size={18} strokeWidth={3} aria-hidden /> Notes with checklists and drawings</li>
                <li><Check size={18} strokeWidth={3} aria-hidden /> Backup to a file</li>
              </ul>
            </div>
            <div className="plan plan--plus" data-reveal style={delay(120)}>
              <p className="plan__soon">Example only</p>
              <h3>Plus</h3>
              <p className="plan__price plan__price--blur" aria-label="Price to be announced">₱—/mo</p>
              <ul>
                <li><Check size={18} strokeWidth={3} aria-hidden /> Everything in Free</li>
                <li><Check size={18} strokeWidth={3} aria-hidden /> Sync between two phones</li>
                <li><Check size={18} strokeWidth={3} aria-hidden /> Dark mode and more pups</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="download" id="download" aria-labelledby="download-title">
          <div className="download__card wrap" data-reveal>
            <span className="download__logo"><Logo size={60} tone="white" /></span>
            <h2 id="download-title" className="section-title">Try Kahel on your phone</h2>
            <p className="section-lede">
              Download the APK, open it, and allow your browser to install apps if Android asks. It takes about a
              minute.
            </p>
            {APK_URL ? (
              <a className="pill pill--dark pill--big" href={APK_URL} onClick={downloaded}>
                <Download size={19} aria-hidden /> Download kahel.apk
              </a>
            ) : (
              <span className="pill pill--dark pill--big pill--off" aria-disabled="true">
                <Download size={19} aria-hidden /> Android download coming soon
              </span>
            )}
            <p className="download__note">
              {APK_URL ? 'Android 7 or newer. iPhone version later.' : 'The first test build is almost ready. Check back soon.'}
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__row">
          <span className="brand">
            <Logo size={26} />
            <span>Kahel</span>
          </span>
          <p>
            Made by <strong>Andrei Portugal</strong> for payday planners in the Philippines.
          </p>
          <p className="footer__small">Kahel means orange.</p>
        </div>
      </footer>
    </>
  )
}
