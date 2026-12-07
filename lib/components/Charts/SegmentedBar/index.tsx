import styles from './styles.module.css'

export type BarSegment = {
  /** how wide, relative to the others */
  value: number,
  color: string,
  /** names the segment (tooltip and screen readers) */
  label: string
}

export type SegmentedBarProps = {
  segments: BarSegment[],
  /** names the bar for screen readers */
  label: string,
  /** highlights this segment and dims the ones before it (-1 for none) */
  current?: number,
  /** makes each segment a button */
  onSegmentClick?: (index: number) => void,
  /** button label prefix, e.g. "Go to" or "Remove" */
  actionLabel?: string,
  /** CSS height (default 14px) */
  height?: string,
  className?: string
}

/** A sequence as one bar, each segment as wide as its share (e.g. a timer's steps). */
export function SegmentedBar({ segments, label, current = -1, onSegmentClick, actionLabel = 'Go to', height, className = '' }: SegmentedBarProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1
  return <ol className={`${styles.Bar} ${className}`} aria-label={label} style={height ? { height } : undefined}>
    {segments.map((segment, i) => {
      const name = `${actionLabel} ${i + 1}: ${segment.label}`
      const classes = `${styles.Segment} ${i === current ? styles.Current : ''} ${current >= 0 && i < current ? styles.Past : ''}`
      return <li key={i} className={classes} style={{ flexGrow: segment.value / total, backgroundColor: segment.color }}>
        {onSegmentClick
          ? <button type="button" title={name} aria-label={name} aria-current={i === current ? 'step' : undefined} onClick={() => onSegmentClick(i)} />
          : <span title={`${i + 1}: ${segment.label}`} />}
      </li>
    })}
  </ol>
}
