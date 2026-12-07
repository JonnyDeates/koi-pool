import { useEffect, useRef } from 'react'
import { KoiFish } from '../KoiFish'
import styles from './styles.module.css'

export type KoiPondProps = {
  /** one entry per fish: its colours ([body, pattern, spots?]) */
  fish: string[][],
  /** widths in px, by fish (default: biggest first, 96 → 60) */
  widths?: number[],
  /** how far from the window edge fish start turning back, in px (default 90) */
  margin?: number,
  className?: string
}

const DEFAULT_WIDTHS = [96, 88, 76, 68, 60, 56, 52, 48]

type Fish = { x: number, y: number, heading: number, turn: number, speed: number, baseSpeed: number, width: number }
const angleTo = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from))

/**
 * Koi swimming slowly around the whole window, behind the page (a fixed layer with no z-index:
 * put it before your content, and give the content a position). Each fish wanders, cruises at its
 * own speed and curves back near the edges. Positions are written straight to the DOM each frame,
 * so React doesn't re-render; the browser pauses the loop in background tabs. Decorative: hidden
 * from screen readers and never catches clicks. Skip rendering it for prefers-reduced-motion
 * (see usePrefersReducedMotion).
 */
export function KoiPond({ fish: colors, widths = DEFAULT_WIDTHS, margin = 90, className = '' }: KoiPondProps) {
  const fishRefs = useRef<(HTMLDivElement | null)[]>([])
  const sizeOf = (i: number) => widths[i] ?? widths[widths.length - 1] ?? 64
  const count = colors.length

  useEffect(() => {
    const w = () => window.innerWidth, h = () => window.innerHeight
    const fish: Fish[] = Array.from({ length: count }, (_, i) => {
      const baseSpeed = 22 + Math.random() * 20
      return {
        x: margin + Math.random() * Math.max(w() - 2 * margin, 1),
        y: margin + Math.random() * Math.max(h() - 2 * margin, 1),
        heading: Math.random() * Math.PI * 2, turn: 0, speed: baseSpeed, baseSpeed, width: sizeOf(i)
      }
    })

    let last = performance.now()
    let frame = requestAnimationFrame(function step(now) {
      const dt = Math.min((now - last) / 1000, 0.1) // seconds; capped so a paused tab doesn't jump
      last = now
      fish.forEach((f, i) => {
        // Wander: the turn rate drifts randomly and eases back towards straight
        f.turn += (Math.random() - 0.5) * 1.6 * dt
        f.turn *= 1 - 0.6 * dt
        f.turn = Math.max(-0.7, Math.min(0.7, f.turn))
        f.heading += f.turn * dt
        // Near an edge, curve back towards the middle (harder the closer it gets)
        const edge = Math.min(f.x, f.y, w() - f.x, h() - f.y)
        if (edge < margin) {
          const toCentre = Math.atan2(h() / 2 - f.y, w() / 2 - f.x)
          f.heading += angleTo(f.heading, toCentre) * (1 - Math.max(edge, 0) / margin) * 2.2 * dt
        }
        // Speed breathes a little around the fish's cruising speed
        f.speed += ((f.baseSpeed * (0.8 + Math.random() * 0.4)) - f.speed) * 0.5 * dt
        f.x = Math.max(-f.width, Math.min(w() + f.width, f.x + Math.cos(f.heading) * f.speed * dt))
        f.y = Math.max(-f.width, Math.min(h() + f.width, f.y + Math.sin(f.heading) * f.speed * dt))
        const el = fishRefs.current[i]
        if (el) el.style.transform =
          `translate(${(f.x - f.width / 2).toFixed(1)}px, ${(f.y - (f.width * 28) / 128).toFixed(1)}px) rotate(${f.heading.toFixed(3)}rad)`
      })
      frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [count, margin])

  return <div className={`${styles.Pond} ${className}`} aria-hidden>
    {colors.map((fishColors, i) => <div key={i} className={styles.Fish} ref={el => { fishRefs.current[i] = el }}>
      <div className={styles.Sway} style={{ animationDelay: `${-i * 0.37}s` }}>
        <KoiFish colors={fishColors} width={sizeOf(i)} />
      </div>
    </div>)}
  </div>
}
