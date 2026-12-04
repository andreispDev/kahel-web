import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react'
import { Phone, Shot } from './components'

type Item = readonly [name: string, label: string]

/**
 * An endless, slow strip of screenshots. It pauses on hover or keyboard focus, has its own
 * pause button, and any screen opens full size so the small print is readable.
 */
export function Carousel({ items }: { items: readonly Item[] }) {
  const [paused, setPaused] = useState(false)
  const [open, setOpen] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)

  const show = (i: number) => {
    setOpen(i)
    dialog.current?.showModal()
  }
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length])

  useEffect(() => {
    const dlg = dialog.current
    if (!dlg) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    const closed = () => setOpen(null)
    dlg.addEventListener('keydown', key)
    dlg.addEventListener('close', closed)
    return () => {
      dlg.removeEventListener('keydown', key)
      dlg.removeEventListener('close', closed)
    }
  }, [step])

  // Two copies side by side; the track slides by exactly one copy, so the seam never shows.
  const copy = (dupe: boolean) =>
    items.map(([name, label], i) => (
      <li key={`${dupe ? 'b' : 'a'}-${name}`} aria-hidden={dupe || undefined}>
        <button type="button" className="slide" onClick={() => show(i)} tabIndex={dupe ? -1 : 0} aria-label={`View ${label} screen full size`}>
          <Phone>
            <Shot name={name} alt="" sizes="(max-width: 860px) 200px, 240px" />
          </Phone>
          <span className="slide__label">{label}</span>
        </button>
      </li>
    ))

  const cur = open === null ? null : items[open]

  return (
    <div className={`carousel ${paused ? 'is-paused' : ''}`}>
      <div className="carousel__viewport">
        <ul className="carousel__track">
          {copy(false)}
          {copy(true)}
        </ul>
      </div>
      <div className="carousel__controls wrap">
        <button type="button" className="round-btn" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>
        <p>Tap a screen to see it full size.</p>
      </div>

      <dialog ref={dialog} className="lightbox" aria-label={cur ? `${cur[1]} screen` : 'Screenshot'} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}>
        {cur && (
          <div className="lightbox__body">
            <button type="button" className="round-btn round-btn--icon lightbox__close" onClick={() => dialog.current?.close()} aria-label="Close">
              <X size={20} aria-hidden />
            </button>
            <button type="button" className="round-btn round-btn--icon" onClick={() => step(-1)} aria-label="Previous screen">
              <ChevronLeft size={22} aria-hidden />
            </button>
            <figure>
              <Phone>
                <img src={`/screens/${cur[0]}.webp`} alt={`Kahel ${cur[1].toLowerCase()} screen`} width={780} height={1688} />
              </Phone>
              <figcaption>
                {cur[1]} <span>{(open ?? 0) + 1} of {items.length}</span>
              </figcaption>
            </figure>
            <button type="button" className="round-btn round-btn--icon" onClick={() => step(1)} aria-label="Next screen">
              <ChevronRight size={22} aria-hidden />
            </button>
          </div>
        )}
      </dialog>
    </div>
  )
}
