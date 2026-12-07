import { useState } from 'react'
import { ChartTooltip, tooltipAt, TooltipState } from '../ChartTooltip'
import { formatNumber, percentOf } from '../format'
import chart from '../chart.module.css'
import styles from './styles.module.css'

export type DonutSlice = {
  key: string,
  label: string,
  value: number,
  /** any CSS colour, e.g. "var(--koi-categories-1)" */
  color: string,
  /** a second line under the label in the legend */
  note?: string,
  selected?: boolean,
  /** makes the slice and its legend entry buttons */
  onSelect?: () => void
}

export type DonutChartProps = {
  slices: DonutSlice[],
  /** the big text in the middle and its caption */
  centerValue?: string,
  centerLabel?: string,
  /** names the chart for screen readers */
  label: string,
  formatValue?: (value: number) => string,
  className?: string
}

const SIZE = 220
const RADIUS = 100
const THICKNESS = 34

/** An annular slice from angle a0 to a1 (radians, 0 = 12 o'clock, clockwise). */
const arcPath = (a0: number, a1: number): string => {
  const r1 = RADIUS, r0 = RADIUS - THICKNESS, c = SIZE / 2
  const point = (r: number, a: number) => `${c + r * Math.sin(a)},${c - r * Math.cos(a)}`
  if (a1 - a0 >= Math.PI * 2 - 1e-6) return `${arcPath(a0, a0 + Math.PI)} ${arcPath(a0 + Math.PI, a1 - 1e-6)}`
  const large = a1 - a0 > Math.PI ? 1 : 0
  return `M${point(r1, a0)}A${r1},${r1} 0 ${large} 1 ${point(r1, a1)}L${point(r0, a1)}A${r0},${r0} 0 ${large} 0 ${point(r0, a0)}Z`
}

/**
 * A donut for parts of a whole (keep it to a handful of slices). Slices sit on a 2px surface gap,
 * a total can sit in the middle, and the legend names every slice with its value and share.
 */
export function DonutChart({ slices, centerValue, centerLabel, label, formatValue = formatNumber, className = '' }: DonutChartProps) {
  const [tip, setTip] = useState<TooltipState>(null)
  const [host, setHost] = useState<HTMLDivElement | null>(null)
  const shown = slices.filter(s => s.value > 0)
  const total = shown.reduce((sum, s) => sum + s.value, 0)

  // Each slice starts where the ones before it ended
  const arcs = shown.map((slice, i) => {
    const before = shown.slice(0, i).reduce((sum, s) => sum + s.value, 0)
    const start = (before / total) * Math.PI * 2
    return { slice, d: arcPath(start, start + (slice.value / total) * Math.PI * 2) }
  })
  const show = (target: Element, slice: DonutSlice) => setTip(tooltipAt(host, target, slice.label, [
    { key: slice.color, value: formatValue(slice.value), label: `${percentOf(slice.value, total)}%` }
  ]))

  return <div className={`${styles.Donut} ${className}`} ref={setHost}>
    <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className={styles.Chart} role="group"
         aria-label={`${label}: ${shown.map(s => `${s.label} ${formatValue(s.value)}, ${percentOf(s.value, total)}%`).join('; ')}`}>
      {total === 0 && <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS - THICKNESS / 2} fill="none" stroke="var(--koi-stripe)" strokeWidth={THICKNESS} />}
      {arcs.map(({ slice, d }) => {
        const interactive = !!slice.onSelect
        return <path key={slice.key} d={d} fill={slice.color}
                     className={`${styles.Slice} ${slice.selected ? styles.Selected : ''} ${interactive ? styles.Interactive : ''}`}
                     role={interactive ? 'button' : undefined} tabIndex={interactive ? 0 : undefined}
                     aria-label={interactive ? `${slice.label}: ${formatValue(slice.value)}, ${percentOf(slice.value, total)}%` : undefined}
                     onClick={slice.onSelect}
                     onKeyDown={e => { if (interactive && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); slice.onSelect!() } }}
                     onPointerEnter={e => show(e.currentTarget, slice)} onPointerLeave={() => setTip(null)}
                     onFocus={e => show(e.currentTarget, slice)} onBlur={() => setTip(null)} />
      })}
      {centerValue && <text x={SIZE / 2} y={SIZE / 2 - (centerLabel ? 4 : -8)} textAnchor="middle" className={styles.CenterValue}>{centerValue}</text>}
      {centerLabel && <text x={SIZE / 2} y={SIZE / 2 + 18} textAnchor="middle" className={styles.CenterLabel}>{centerLabel}</text>}
    </svg>

    <ul className={styles.Legend}>
      {shown.map(slice => {
        const body = <>
          <span className={chart.Swatch} style={{ backgroundColor: slice.color }} />
          <span className={styles.LegendName}>{slice.label}{slice.note && <small>{slice.note}</small>}</span>
          <span className={styles.LegendNumber}>{formatValue(slice.value)}</span>
          <span className={`${styles.LegendNumber} ${styles.Muted}`}>{percentOf(slice.value, total)}%</span>
        </>
        return <li key={slice.key} className={slice.selected ? styles.Selected : ''}>
          {slice.onSelect
            ? <button type="button" className={styles.LegendItem} onClick={slice.onSelect}>{body}</button>
            : <div className={styles.LegendItem}>{body}</div>}
        </li>
      })}
    </ul>
    <ChartTooltip tip={tip} />
  </div>
}
