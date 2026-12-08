import { ReactNode } from 'react'
import styles from './styles.module.css'

export type KoiFooterLink = { label: string, href: string }

export type KoiFooterProps = {
  links: KoiFooterLink[],
  /** the line under the links, e.g. "© 2026 Koi Coin" */
  copyright: ReactNode,
  /** draws a link (e.g. as a react-router Link); defaults to a plain <a> */
  renderLink?: (link: KoiFooterLink, className: string) => ReactNode,
  /** names the links for screen readers (default "Footer") */
  label?: string,
  className?: string
}

/**
 * A sine wave drawn twice across a 2400-wide box, so sliding it left by half (one repeat) loops
 * seamlessly. `period` must divide 1200.
 */
const wavePath = (amplitude: number, period: number, baseline: number, phase: number) => {
  const points: string[] = []
  for (let x = 0; x <= 2400; x += 20) {
    points.push(`${x} ${(baseline + amplitude * Math.sin(((x / period) * 2 + phase) * Math.PI)).toFixed(1)}`)
  }
  return `M0 120L${points.join('L')}L2400 120Z`
}

/** Back to front: each layer is taller or shorter, longer or choppier, and drifts at its own pace. */
const WAVES = [
  { d: wavePath(16, 600, 40, 0.2), className: styles.Wave1 },
  { d: wavePath(24, 1200, 52, 1.1), className: styles.Wave2 },
  { d: wavePath(12, 400, 64, 0.6), className: styles.Wave3 },
  { d: wavePath(9, 800, 80, 1.6), className: styles.Wave4 },
]

/**
 * The koi apps' footer: four layers of drifting waves (accent-tinted at the back, the page colour
 * in front, all from the --koi-* theme), then the links and a copyright line. The waves hold still
 * for prefers-reduced-motion.
 */
export function KoiFooter({ links, copyright, renderLink, label = 'Footer', className = '' }: KoiFooterProps) {
  return <footer className={`${styles.Footer} ${className}`}>
    <div className={styles.Waves} aria-hidden="true">
      {WAVES.map(({ d, className: wave }, i) =>
        <svg key={i} className={`${styles.Wave} ${wave}`} viewBox="0 0 2400 120" preserveAspectRatio="none">
          <path d={d} />
        </svg>)}
    </div>
    <div className={styles.Content}>
      {/* not <nav>: apps often style nav as their sidebar */}
      <div className={styles.Links} role="navigation" aria-label={label}>
        {links.map(link => <span key={link.href + link.label}>
          {renderLink ? renderLink(link, styles.Link) : <a className={styles.Link} href={link.href}>{link.label}</a>}
        </span>)}
      </div>
      <p className={styles.Copyright}>{copyright}</p>
    </div>
  </footer>
}
