import { useEffect, useState } from 'react'
import { Download, Eye, Heart, type LucideIcon } from 'lucide-react'
import { Logo } from './components'
import type { Stats } from './useStats'

/** Stays on top while you scroll: see-through over the orange hero, frosted white everywhere else. */
export function SiteNav() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    let raf = 0
    const check = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setSolid(window.scrollY > 24))
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => {
      window.removeEventListener('scroll', check)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div className={`site-nav ${solid ? 'is-solid' : ''}`}>
      <nav className="nav wrap" aria-label="Main">
        <a className="brand" href="#top" aria-label="Kahel home">
          <span className="brand__mark">
            <Logo size={34} tone="white" />
            <Logo size={34} />
          </span>
          <span>Kahel</span>
        </a>
        <div className="nav__links">
          <a href="#features">What it does</a>
          <a href="#demo">Demo</a>
          <a href="#pricing">Pricing</a>
          <a className="nav__cta" href="#download">Get the app</a>
        </div>
      </nav>
    </div>
  )
}

const format = (n: number) =>
  new Intl.NumberFormat('en', n >= 10000 ? { notation: 'compact', maximumFractionDigits: 1 } : {}).format(n)

const items: { key: keyof Stats; label: string; icon: LucideIcon }[] = [
  { key: 'visits', label: 'Visits', icon: Eye },
  { key: 'downloads', label: 'Downloads', icon: Download },
  { key: 'likes', label: 'Likes', icon: Heart },
]

/** Live counters from /api/stats. Hidden entirely if the counter service isn't set up. */
export function StatsBar({ stats, failed, liked, onLike }: { stats: Stats | null; failed: boolean; liked: boolean; onLike: () => void }) {
  if (failed) return null
  return (
    <section className="stats wrap" aria-label="Kahel in numbers" aria-busy={!stats}>
      <dl className="stats__list">
        {items.map(({ key, label, icon: Icon }) => (
          <div key={key} className="stats__item">
            <dt>
              <Icon size={18} aria-hidden />
              {label}
            </dt>
            <dd aria-live={key === 'likes' ? 'polite' : undefined}>{stats ? format(stats[key]) : '–'}</dd>
          </div>
        ))}
      </dl>
      <button type="button" className={`like ${liked ? 'is-liked' : ''}`} onClick={onLike} aria-pressed={liked}>
        <Heart size={20} aria-hidden fill={liked ? 'currentColor' : 'none'} />
        {liked ? 'You like Kahel' : 'Like Kahel'}
      </button>
    </section>
  )
}
