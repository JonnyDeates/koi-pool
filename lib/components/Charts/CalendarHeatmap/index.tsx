import { useState } from 'react'
import { useElementWidth } from '../../../hooks/useElementWidth'
import { ChartTooltip, tooltipAt, TooltipState } from '../ChartTooltip'
import { formatNumber } from '../format'
import { Chip } from '../../Controls/Chip'
import styles from './styles.module.css'

export type HeatmapDay = {
  /** YYYY-MM-DD */
  date: string,
  value: number,
  /** extra tooltip line, e.g. "3 purchases" */
  detail?: string
}

export type CalendarHeatmapProps = {
  /** consecutive days, oldest first */
  days: HeatmapDay[],
  /** names the chart for screen readers */
  label: string,
  selected?: string | null,
  onSelect?: (date: string) => void,
  formatValue?: (value: number) => string,
  /** how many top days to list as buttons under the chart (0 to hide; default 5) */
  topDays?: number,
  topDaysLabel?: string,
  locale?: string,
  className?: string
}

const ROW_LABELS = ['Mon', '', 'Wed', '', 'Fri', '', 'Sun']
const LEFT = 34, TOP = 18, GAP = 3
const STEPS = [28, 46, 64, 82, 100]
/** Sequential ramp: the accent mixed into the card colour, light to strong. */
const stepColor = (step: number) => `color-mix(in oklab, var(--koi-accent) ${STEPS[step]}%, var(--koi-surface))`

/** Five buckets from the non-zero days' quintiles, so a few huge days don't wash out the rest. */
const bucketsFor = (values: number[]) => {
  const sorted = values.filter(v => v > 0).sort((a, b) => a - b)
  if (!sorted.length) return () => -1
  const cut = (q: number) => sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))]
  const edges = [0.2, 0.4, 0.6, 0.8].map(cut)
  return (value: number) => (value <= 0 ? -1 : edges.filter(edge => value > edge).length)
}

const parse = (iso: string) => new Date(`${iso}T12:00:00`)

/**
 * Values per day as a calendar: weeks run left to right, Monday to Sunday top to bottom, and a day
 * gets stronger the bigger its value. The top days are also listed as buttons, which is the
 * keyboard and screen reader way in.
 */
export function CalendarHeatmap({ days, label, selected = null, onSelect, formatValue = formatNumber, topDays = 5,
  topDaysLabel = 'Biggest days:', locale, className = '' }: CalendarHeatmapProps) {
  const [ref, width] = useElementWidth<HTMLDivElement>()
  const [tip, setTip] = useState<TooltipState>(null)
  if (days.length === 0) return null

  const first = parse(days[0].date)
  const offset = (first.getDay() + 6) % 7
  const weeks = Math.ceil((days.length + offset) / 7)
  const cell = Math.max(8, Math.min(36, Math.floor((width - LEFT) / weeks) - GAP))
  const bucket = bucketsFor(days.map(d => d.value))
  const top = [...days].filter(d => d.value > 0).sort((a, b) => b.value - a.value).slice(0, topDays)
  const short = (iso: string) => parse(iso).toLocaleDateString(locale, { month: 'short', day: 'numeric' })
  const long = (iso: string) => parse(iso).toLocaleDateString(locale, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })

  return <div className={`${styles.Calendar} ${className}`} ref={ref}>
    {width > 0 && <svg width={Math.min(width, LEFT + weeks * (cell + GAP))} height={TOP + 7 * (cell + GAP)} role="img" aria-label={label}>
      {ROW_LABELS.map((text, row) => text &&
        <text key={row} x={0} y={TOP + row * (cell + GAP) + cell / 2} dy="0.32em" className={styles.Tick}>{text}</text>)}
      {days.map((d, i) => {
        const col = Math.floor((i + offset) / 7), row = (i + offset) % 7
        const date = parse(d.date)
        const step = bucket(d.value)
        const x = LEFT + col * (cell + GAP)
        return <g key={d.date}>
          {(i === 0 || date.getDate() === 1) && <text x={x} y={11} className={styles.Tick}>{date.toLocaleDateString(locale, { month: 'short' })}</text>}
          <rect x={x} y={TOP + row * (cell + GAP)} width={cell} height={cell} rx={Math.min(4, cell / 4)}
                className={`${styles.Day} ${d.date === selected ? styles.Selected : ''} ${onSelect ? styles.Interactive : ''}`}
                fill={step < 0 ? 'var(--koi-stripe)' : stepColor(step)}
                onClick={onSelect ? () => onSelect(d.date) : undefined}
                onPointerEnter={e => setTip(tooltipAt(ref.current, e.currentTarget, long(d.date),
                  [{ value: formatValue(d.value), label: d.detail ?? '' }]))}
                onPointerLeave={() => setTip(null)} />
        </g>
      })}
    </svg>}

    <div className={styles.Footer}>
      <div className={styles.Scale} aria-hidden="true">
        <span>Less</span>
        <i style={{ backgroundColor: 'var(--koi-stripe)' }} />
        {STEPS.map((_, step) => <i key={step} style={{ backgroundColor: stepColor(step) }} />)}
        <span>More</span>
      </div>
      {top.length > 0 && <p className={styles.TopDays}>
        <span className={styles.Muted}>{topDaysLabel}</span>
        {top.map(d => onSelect
          ? <Chip key={d.date} selected={d.date === selected} onClick={() => onSelect(d.date)}>{short(d.date)} · {formatValue(d.value)}</Chip>
          : <span key={d.date} className={styles.TopDay}>{short(d.date)} · {formatValue(d.value)}</span>)}
      </p>}
    </div>
    <ChartTooltip tip={tip} />
  </div>
}
