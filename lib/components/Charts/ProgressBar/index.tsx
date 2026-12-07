import styles from './styles.module.css'

export type ProgressBarProps = {
  value: number,
  max: number,
  /** names the bar for screen readers */
  label: string,
  /** "over" turns the fill to the warning colour (e.g. spent more than planned) */
  tone?: 'normal' | 'good' | 'over',
  className?: string
}

/** A thin, rounded progress bar. Values over max fill it (use tone="over" to flag that). */
export function ProgressBar({ value, max, label, tone = 'normal', className = '' }: ProgressBarProps) {
  const percent = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0
  return <div className={`${styles.Bar} ${styles[tone] ?? ''} ${className}`} role="progressbar" aria-label={label}
              aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}>
    <div style={{ width: `${percent}%` }} />
  </div>
}
