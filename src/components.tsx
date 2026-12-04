import { useEffect, useRef, type ReactNode } from 'react'

/** The Kahel orange. `tone="white"` is the reversed mark used on the tangerine hero. */
export function Logo({ size = 32, tone = 'orange' }: { size?: number; tone?: 'orange' | 'white' }) {
  const fruit = tone === 'white' ? '#FFFFFF' : '#FF6A1F'
  const face = tone === 'white' ? '#DD4F0D' : '#3A2419'
  const leaf = tone === 'white' ? '#FFFFFF' : '#2FA562'
  return (
    <svg width={size} height={size} viewBox="180 150 660 730" aria-hidden="true">
      <path d="M510 294 Q504 232 540 200" stroke={tone === 'white' ? '#fff' : '#7A4A2A'} strokeWidth="26" strokeLinecap="round" fill="none" />
      <path d="M540 240 Q600 160 748 186 Q700 284 540 240 Z" fill={leaf} />
      <circle cx="512" cy="575" r="285" fill={fruit} />
      <path d="M395 588 Q430 548 463 588" stroke={face} strokeWidth="24" strokeLinecap="round" fill="none" />
      <path d="M560 588 Q595 548 628 588" stroke={face} strokeWidth="24" strokeLinecap="round" fill="none" />
      <path d="M482 636 Q512 668 541 636" stroke={face} strokeWidth="22" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/**
 * Hand-drawn marker underline. The stroke draws itself once on load (`delay` staggers several),
 * and simply sits there when the visitor prefers reduced motion.
 */
export function Marked({ children, delay = 0, variant = 0 }: { children: ReactNode; delay?: number; variant?: 0 | 1 }) {
  const paths = [
    'M3 13 C 46 5, 104 4, 150 8 S 236 13, 297 6',
    'M2 9 C 60 14, 120 3, 182 8 S 262 15, 298 9',
  ]
  return (
    <span className="marked">
      {children}
      <svg className="marked__line" viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
        <path d={paths[variant]} pathLength={1} style={{ animationDelay: `${delay}ms` }} />
      </svg>
    </span>
  )
}

/** A phone body around a screenshot or the demo video. */
export function Phone({ children, tilt = 0, className = '' }: { children: ReactNode; tilt?: number; className?: string }) {
  return (
    <div className={`phone ${className}`} style={{ ['--tilt' as string]: `${tilt}deg` }}>
      <div className="phone__screen">{children}</div>
    </div>
  )
}

/** A screenshot in two sizes; the browser picks the small one on phones. */
export function Shot({ name, alt, sizes = '(max-width: 860px) 240px, 280px', eager = false }: { name: string; alt: string; sizes?: string; eager?: boolean }) {
  return (
    <img
      src={`/screens/${name}.webp`}
      srcSet={`/screens/${name}-420.webp 420w, /screens/${name}.webp 780w`}
      sizes={sizes}
      alt={alt}
      width={780}
      height={1688}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

/** The recording opens on a blank page for a split second; the app's splash starts here. */
export const VIDEO_START = 0.8

/**
 * The walkthrough video. MediaRecorder WebMs ship without a duration, which breaks seeking;
 * probing the end once makes the browser compute it so chapters and the scrubber work.
 * `rest` is where the paused video sits before anyone presses play.
 */
export function DemoVideo({
  controls = false,
  autoPlay = false,
  rest = VIDEO_START,
  onReady,
}: {
  controls?: boolean
  autoPlay?: boolean
  rest?: number
  onReady?: (v: HTMLVideoElement) => void
}) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    const settle = () => {
      v.currentTime = rest
      if (autoPlay) v.play().catch(() => {})
    }
    const fix = () => {
      if (v.duration === Infinity) {
        const back = () => {
          v.removeEventListener('timeupdate', back)
          settle()
        }
        v.addEventListener('timeupdate', back)
        v.currentTime = 1e101
      } else settle()
      onReady?.(v)
    }
    // Loop by hand so the blank lead-in never shows again.
    const again = () => {
      if (!autoPlay) return
      v.currentTime = VIDEO_START
      v.play().catch(() => {})
    }
    v.addEventListener('ended', again)
    if (v.readyState >= 1) fix()
    else v.addEventListener('loadedmetadata', fix, { once: true })
    return () => {
      v.removeEventListener('ended', again)
      v.removeEventListener('loadedmetadata', fix)
    }
  }, [autoPlay, rest, onReady])
  return (
    <video
      ref={ref}
      src="/media/kahel-demo.webm"
      poster="/media/kahel-demo-poster.webp"
      muted
      playsInline
      controls={controls}
      preload="metadata"
      aria-label="Kahel app walkthrough: home, notes, buy list, long-press menu, year plan and savings goals"
    />
  )
}
