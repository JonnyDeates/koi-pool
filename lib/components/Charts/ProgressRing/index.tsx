import { ReactNode } from 'react'
import styles from './styles.module.css'

export type ProgressRingProps = {
  /** how far along, 0 … max */
  value: number,
  max?: number,
  /** what sits in the middle, e.g. a time and a caption */
  children?: ReactNode,
  /** CSS size of the ring (default min(260px, 66vw)) */
  size?: string,
  /** ring colour (default the accent) */
  color?: string,
  /** names the progress for screen readers, e.g. "Time left" */
  label?: string,
  className?: string
}

/** A ring that fills (or empties) with progress, with anything you like in the middle. */
export function ProgressRing({ value, max = 1, children, size, color = 'var(--koi-accent)', label, className = '' }: ProgressRingProps) {
  const radius = 92
  const circumference = 2 * Math.PI * radius
  const fraction = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0
  return <div className={`${styles.Ring} ${className}`} style={size ? { width: size } : undefined}
              role={label ? 'progressbar' : undefined} aria-label={label}
              aria-valuemin={label ? 0 : undefined} aria-valuemax={label ? max : undefined} aria-valuenow={label ? value : undefined}>
    <svg viewBox="0 0 200 200" aria-hidden>
      <circle className={styles.Track} cx="100" cy="100" r={radius} />
      <circle className={styles.Progress} cx="100" cy="100" r={radius} stroke={color}
              strokeDasharray={circumference} strokeDashoffset={circumference * (1 - fraction)} />
    </svg>
    {children !== undefined && <div className={styles.Center}>{children}</div>}
  </div>
}
