import { useCallback, useRef, useState } from 'react'
import { DemoVideo, Logo, Marked, Phone, Shot, VIDEO_START } from './components'

/** Where the APK lives. Drop the file from your EAS build into /public as kahel.apk, or paste the EAS link here. */
const APK_URL = '/kahel.apk'

const features = [
  {
    shot: 'home',
    alt: 'Kahel home screen showing ₱16,111 left to spend in December, with the dog mascot giving a tip',
    title: 'See what’s left before you spend it',
    body: 'Your home screen opens on one number: what you can still spend this month. Log an expense in two taps and it updates on the spot.',
    points: ['Today’s spending and this month’s at a glance', 'A friendly pup with tips based on your numbers'],
  },
  {
    shot: 'yearplan-math',
    alt: 'Year report card listing deductions, savings and budget with ₱55,200 free money for the year',
    title: 'Plan the whole year once',
    body: 'Set up your usual month (pay, SSS, PhilHealth, Pag-IBIG, savings, bills) and Kahel copies it to all twelve. Change one month for the 13th month pay or a birthday, and the year adds itself up.',
    points: ['Take-home pay worked out for you', 'See your free money for every month'],
  },
  {
    shot: 'list-detail',
    alt: 'Grocery run buy list with a ₱2,500 budget, ₱1,432 remaining and items like chicken and coffee',
    title: 'Price your grocery list before you leave the house',
    body: 'Give a list a budget, add what you need with prices, and tick things off at the store. You’ll know if you’re over before you reach the counter.',
    points: ['Quantity × price, totalled as you go', 'Separate lists for groceries, gifts, school supplies'],
  },
  {
    shot: 'note-editor',
    alt: 'Payday plan note with checkboxes, two already ticked',
    title: 'Notes that work like a checklist',
    body: 'Write plain notes, or turn lines into checkboxes, bullets and numbered steps. Add a photo or a quick drawing when words aren’t enough.',
    points: ['Pin the notes you need most', 'Search everything you’ve written'],
  },
  {
    shot: 'longpress',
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

const fmt = (t: number) => { const s = Math.floor(t); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` }

export default function App() {
  const video = useRef<HTMLVideoElement | null>(null)
  const [active, setActive] = useState<number | null>(null)
  const onReady = useCallback((v: HTMLVideoElement) => {
    video.current = v
    v.addEventListener('timeupdate', () => {
      let i = 0
      chapters.forEach((c, k) => { if (v.currentTime >= c.t) i = k })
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

      <header className="hero">
        <nav className="nav wrap" aria-label="Main">
          <a className="brand" href="#top" aria-label="Kahel home">
            <Logo size={34} tone="white" />
            <span>Kahel</span>
          </a>
          <div className="nav__links">
            <a href="#features">What it does</a>
            <a href="#demo">Demo</a>
            <a href="#pricing">Pricing</a>
            <a className="nav__cta" href="#download">Get the app</a>
          </div>
        </nav>

        <div className="hero__body wrap" id="top">
          <div className="hero__copy">
            <h1>
              Budget, notes and buy lists that work <Marked delay={350}>in two taps</Marked> and{' '}
              <Marked delay={950} variant={1}>without signal</Marked>.
            </h1>
            <p className="hero__lede">
              Kahel is a free Android app for your payday plan, grocery runs and everyday notes. Everything stays on your
              phone. No account, no internet needed.
            </p>
            <div className="hero__actions">
              <a className="btn btn--dark" href="#download">Download for Android</a>
              <a className="btn btn--ghost" href="#demo">Watch the 37-second demo</a>
            </div>
          </div>
          <div className="hero__phone">
            <Phone tilt={-3}>
              <DemoVideo autoPlay />
            </Phone>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="features wrap" id="features" aria-labelledby="features-title">
          <h2 id="features-title" className="section-title">
            Made for the way you already handle money
          </h2>
          <p className="section-lede">
            Kahel puts the three things you check every payday in one place: how much is left, what you need to buy,
            and the notes you keep forgetting.
          </p>
          {features.map((f, i) => (
            <article className={`feature ${i % 2 ? 'feature--flip' : ''}`} key={f.shot}>
              <Phone tilt={i % 2 ? 2 : -2} className="feature__phone">
                <Shot name={f.shot} alt={f.alt} />
              </Phone>
              <div className="feature__text">
                <h3>{f.title}</h3>
                <p>{f.body}</p>
                <ul>
                  {f.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <section className="demo" id="demo" aria-labelledby="demo-title">
          <div className="wrap demo__grid">
            <div className="demo__copy">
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
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <Phone className="demo__phone">
              <DemoVideo controls rest={4.5} onReady={onReady} />
            </Phone>
          </div>
        </section>

        <section className="gallery" aria-labelledby="gallery-title">
          <div className="wrap">
            <h2 id="gallery-title" className="section-title">Every screen, as it looks today</h2>
            <p className="section-lede">Scroll sideways to see them all.</p>
          </div>
          <div className="gallery__strip" tabIndex={0} aria-label="App screenshots">
            {gallery.map(([name, label]) => (
              <figure key={name}>
                <Phone>
                  <Shot name={name} alt={`Kahel ${label.toLowerCase()} screen`} />
                </Phone>
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="private wrap" aria-labelledby="private-title">
          <h2 id="private-title" className="section-title">Your money stays on your phone</h2>
          <dl className="private__list">
            <div>
              <dt>No account to make</dt>
              <dd>Open the app and start. There’s no sign-up, no email, no password to forget.</dd>
            </div>
            <div>
              <dt>Works without signal</dt>
              <dd>In the grocery aisle, on the MRT, in the province. Kahel never needs the internet.</dd>
            </div>
            <div>
              <dt>A backup you keep</dt>
              <dd>Save everything to a file in Google Drive or Messenger, and bring it back on a new phone.</dd>
            </div>
          </dl>
        </section>

        <section className="pricing" id="pricing" aria-labelledby="pricing-title">
          <div className="wrap">
            <h2 id="pricing-title" className="section-title">Pricing is on its way</h2>
            <p className="section-lede">
              Kahel is free while it’s in preview. Here’s the shape we’re considering. Prices and features aren’t final,
              and anything you’ve already saved stays yours either way.
            </p>
            <div className="plans">
              <div className="plan">
                <h3>Free</h3>
                <p className="plan__price">₱0</p>
                <ul>
                  <li>Budget, year plan and buy lists</li>
                  <li>Notes with checklists and drawings</li>
                  <li>Backup to a file</li>
                </ul>
              </div>
              <div className="plan plan--plus">
                <p className="plan__soon">Example only</p>
                <h3>Plus</h3>
                <p className="plan__price plan__price--blur" aria-label="Price to be announced">₱—/mo</p>
                <ul>
                  <li>Everything in Free</li>
                  <li>Sync between two phones</li>
                  <li>Dark mode and more pups</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="download wrap" id="download" aria-labelledby="download-title">
          <Logo size={72} />
          <h2 id="download-title" className="section-title">Try Kahel on your phone</h2>
          <p className="section-lede">
            Download the APK, open it, and allow your browser to install apps if Android asks. It takes about a minute.
          </p>
          <a className="btn btn--orange" href={APK_URL} download>Download kahel.apk</a>
          <p className="download__note">Android 7 or newer. iPhone version later.</p>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer__row">
          <span className="brand brand--dark">
            <Logo size={26} />
            <span>Kahel</span>
          </span>
          <p>Made for payday planners in the Philippines. Kahel means orange.</p>
        </div>
      </footer>
    </>
  )
}
