import { useCallback, useRef, useState, type CSSProperties } from 'react'
import {
  CalendarRange,
  Check,
  CircleCheck,
  CloudOff,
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

/** Where the APK lives. Drop the file from your EAS build into /public as kahel.apk, or paste the EAS link here. */
const APK_URL = '/kahel.apk'

const features: { shot: string; alt: string; icon: LucideIcon; title: string; body: string; points: string[] }[] = [
  {
    shot: 'home',
    icon: Wallet,
    alt: 'Kahel home screen showing ₱16,111 left to spend in December, with the dog mascot giving a tip',
    title: 'See what’s left before you spend it',
    body: 'Your home screen opens on one number: what you can still spend this month. Log an expense in two taps and it updates on the spot.',
    points: ['Today’s spending and this month’s at a glance', 'A friendly pup with tips based on your numbers'],
  },
  {
    shot: 'yearplan-math',
    icon: CalendarRange,
    alt: 'Year report card listing deductions, savings and budget with ₱55,200 free money for the year',
    title: 'Plan the whole year once',
    body: 'Set up your usual month (pay, SSS, PhilHealth, Pag-IBIG, savings, bills) and Kahel copies it to all twelve. Change one month for the 13th month pay or a birthday, and the year adds itself up.',
    points: ['Take-home pay worked out for you', 'See your free money for every month'],
  },
  {
    shot: 'list-detail',
    icon: ShoppingBasket,
    alt: 'Grocery run buy list with a ₱2,500 budget, ₱1,432 remaining and items like chicken and coffee',
    title: 'Price your grocery list before you leave the house',
    body: 'Give a list a budget, add what you need with prices, and tick things off at the store. You’ll know if you’re over before you reach the counter.',
    points: ['Quantity × price, totalled as you go', 'Separate lists for groceries, gifts, school supplies'],
  },
  {
    shot: 'note-editor',
    icon: NotebookPen,
    alt: 'Payday plan note with checkboxes, two already ticked',
    title: 'Notes that work like a checklist',
    body: 'Write plain notes, or turn lines into checkboxes, bullets and numbered steps. Add a photo or a quick drawing when words aren’t enough.',
    points: ['Pin the notes you need most', 'Search everything you’ve written'],
  },
  {
    shot: 'longpress',
    icon: Hand,
    alt: 'Long-press menu on a grocery item with Edit, Mark as bought, Duplicate and Remove',
    title: 'Hold anything for more',
    body: 'Press and hold a note, list, item or expense to edit, duplicate, pin or delete it. Anything you delete asks first.',
    points: ['Same menu everywhere in the app', 'No hidden swipe gestures to learn'],
  },
]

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

const promises: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: UserRoundX, title: 'No account to make', body: 'Open the app and start. There’s no sign-up, no email, no password to forget.' },
  { icon: WifiOff, title: 'Works without signal', body: 'In the grocery aisle, on the MRT, in the province. Kahel never needs the internet.' },
  { icon: FolderDown, title: 'A backup you keep', body: 'Save everything to a file in Google Drive or Messenger, and bring it back on a new phone.' },
]

const fmt = (t: number) => {
  const s = Math.floor(t)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}
const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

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

      <header className="hero">
        {/* Slow, soft shapes behind everything; purely decorative. */}
        <div className="hero__blobs" aria-hidden="true">
          <span className="blob blob--a" />
          <span className="blob blob--b" />
          <span className="blob blob--c" />
        </div>


        <div className="hero__body wrap" id="top">
          <div className="hero__copy">
            <h1 className="rise" style={delay(0)}>
              Budget, notes and buy lists that work <Marked delay={650}>in two taps</Marked> and{' '}
              <Marked delay={1250} variant={1}>without signal</Marked>.
            </h1>
            <p className="hero__lede rise" style={delay(120)}>
              Kahel is a free Android app for your payday plan, grocery runs and everyday notes. Everything stays on your
              phone. No account, no internet needed.
            </p>
            <div className="hero__actions rise" style={delay(220)}>
              <a className="btn btn--dark" href="#download">
                <Download size={19} aria-hidden /> Download for Android
              </a>
              <a className="btn btn--ghost" href="#demo">
                <Play size={17} aria-hidden /> Watch the demo
              </a>
            </div>
            <ul className="hero__facts rise" style={delay(320)}>
              <li><Check size={16} aria-hidden /> Free while in preview</li>
              <li><Check size={16} aria-hidden /> No sign-up</li>
              <li><Check size={16} aria-hidden /> Works offline</li>
            </ul>
          </div>

          <div className="stage rise" style={delay(200)}>
            <div className="stage__halo" aria-hidden="true" />
            <div className="stage__ring" aria-hidden="true" />
            <div className="stage__float">
              <Phone tilt={-4} className="stage__phone">
                <DemoVideo autoPlay />
              </Phone>
            </div>
            <div className="chip chip--money" aria-hidden="true">
              <span className="chip__icon"><Wallet size={18} /></span>
              <span><b>₱16,111</b> left this month</span>
            </div>
            <div className="chip chip--offline" aria-hidden="true">
              <span className="chip__icon chip__icon--dark"><CloudOff size={18} /></span>
              <span>No signal? <b>Still works</b></span>
            </div>
            <div className="chip chip--list" aria-hidden="true">
              <span className="chip__icon chip__icon--green"><CircleCheck size={18} /></span>
              <span>Chicken <b>bought</b></span>
            </div>
          </div>
        </div>

        <svg className="hero__wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 50 C 240 95, 480 95, 720 55 S 1200 5, 1440 45 L1440 90 L0 90 Z" />
        </svg>
      </header>

      <main id="main">
        <StatsBar stats={stats} failed={failed} liked={liked} onLike={like} />

        <section className="features wrap" id="features" aria-labelledby="features-title">
          <div data-reveal>
            <h2 id="features-title" className="section-title">Made for the way you already handle money</h2>
            <p className="section-lede">
              Kahel puts the three things you check every payday in one place: how much is left, what you need to buy,
              and the notes you keep forgetting.
            </p>
          </div>
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <article className={`feature ${i % 2 ? 'feature--flip' : ''}`} key={f.shot}>
                <div className="feature__visual" data-reveal>
                  <span className="feature__blob" aria-hidden="true" />
                  <Phone tilt={i % 2 ? 3 : -3} className="feature__phone">
                    <Shot name={f.shot} alt={f.alt} sizes="(max-width: 860px) 66vw, 280px" />
                  </Phone>
                </div>
                <div className="feature__text" data-reveal style={delay(120)}>
                  <span className="feature__icon" aria-hidden="true"><Icon size={24} strokeWidth={2.2} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                  <ul>
                    {f.points.map((p) => (
                      <li key={p}><Check size={18} strokeWidth={3} aria-hidden /> {p}</li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </section>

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
          <div className="wrap" data-reveal>
            <h2 id="gallery-title" className="section-title">Every screen, as it looks today</h2>
            <p className="section-lede">Twelve screens from the current build. Hover to pause, or tap one to look closer.</p>
          </div>
          <Carousel items={gallery} />
        </section>

        <section className="private wrap" aria-labelledby="private-title">
          <h2 id="private-title" className="section-title" data-reveal>Your money stays on your phone</h2>
          <dl className="private__list">
            {promises.map((p, i) => {
              const Icon = p.icon
              return (
                <div key={p.title} data-reveal style={delay(i * 110)}>
                  <span className="private__icon" aria-hidden="true"><Icon size={26} strokeWidth={2} /></span>
                  <dt>{p.title}</dt>
                  <dd>{p.body}</dd>
                </div>
              )
            })}
          </dl>
        </section>

        <section className="pricing" id="pricing" aria-labelledby="pricing-title">
          <div className="wrap">
            <div data-reveal>
              <h2 id="pricing-title" className="section-title">Pricing is on its way</h2>
              <p className="section-lede">
                Kahel is free while it’s in preview. Here’s the shape we’re considering. Prices and features aren’t
                final, and anything you’ve already saved stays yours either way.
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
          </div>
        </section>

        <section className="download" id="download" aria-labelledby="download-title">
          <div className="download__card wrap" data-reveal>
            <span className="download__blob download__blob--a" aria-hidden="true" />
            <span className="download__blob download__blob--b" aria-hidden="true" />
            <span className="download__logo"><Logo size={64} tone="white" /></span>
            <h2 id="download-title" className="section-title">Try Kahel on your phone</h2>
            <p className="section-lede">
              Download the APK, open it, and allow your browser to install apps if Android asks. It takes about a
              minute.
            </p>
            <a className="btn btn--dark" href={APK_URL} download onClick={downloaded}>
              <Download size={19} aria-hidden /> Download kahel.apk
            </a>
            <p className="download__note">Android 7 or newer. iPhone version later.</p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__row">
          <span className="brand brand--dark">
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
