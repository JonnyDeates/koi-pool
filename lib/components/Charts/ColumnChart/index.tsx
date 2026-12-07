import { KeyboardEvent, useState } from 'react'
import { useElementWidth } from '../../../hooks/useElementWidth'
import { ChartTooltip, tooltipAt, TooltipState } from '../ChartTooltip'
import { formatNumber, niceTicks } from '../format'
import chart from '../chart.module.css'
import styles from './styles.module.css'

export type ColumnSeries = { key: string, label: string, color: string, values: number[] }
export type ColumnGroup = {
  key: string,
  /** the full name, used in the tooltip and for screen readers */
  label: string,
  /** the axis label (defaults to label) */
  shortLabel?: string,
  /** draw a dash instead of columns (e.g. no data for this group) */
  empty?: boolean
}

export type ColumnChartProps = {
  groups: ColumnGroup[],
  /** one or more series; each gets a column per group, side by side */
  series: ColumnSeries[],
  /** names the chart for screen readers */
  label: string,
  /** groups shown at full strength; the rest are dimmed (default: all) */
  highlighted?: (key: string) => boolean,
  /** makes each group a button */
  onSelect?: (key: string) => void,
  formatValue?: (value: number) => string,
  /** axis labels (defaults to formatValue) */
  formatAxis?: (value: number, max: number) => string,
  height?: number,
  className?: string
}

const LEFT = 52, RIGHT = 8, TOP = 10, AXIS_BAND = 28, GAP = 2

const columnPath = (x: number, y: number, w: number, h: number) => {
  if (h <= 0) return ''
  const r = Math.min(4, h, w / 2)
  return `M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z`
}

/**
 * Grouped columns over time or categories: rounded data ends on a square base, a legend for the
 * series, dimming for groups outside a highlight, a tooltip per group, and optional selection.
 */
export function ColumnChart({ groups, series, label, highlighted, onSelect, formatValue = formatNumber,
  formatAxis, height = 200, className = '' }: ColumnChartProps) {
  const [ref, width] = useElementWidth<HTMLDivElement>()
  const [tip, setTip] = useState<TooltipState>(null)
  const axis = formatAxis ?? ((value: number) => formatValue(value))

  const { top, ticks } = niceTicks(Math.max(0, ...series.flatMap(s => s.values)))
  const plotWidth = Math.max(width - LEFT - RIGHT, 0)
  const band = groups.length ? plotWidth / groups.length : 0
  const columnWidth = Math.min(16, Math.max((band - 10 - GAP * (series.length - 1)) / series.length, 3))
  const y = (value: number) => TOP + height - (value / top) * height
  const labelEvery = band < 34 ? 2 : 1

  const rowsFor = (i: number) => series.map(s => ({ key: s.color, value: formatValue(s.values[i] ?? 0), label: s.label }))
  const onKey = (event: KeyboardEvent, key: string) => {
    if (onSelect && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); onSelect(key) }
  }

  return <div className={`${styles.ColumnChart} ${className}`} ref={ref}>
    {series.length > 1 && <ul className={styles.Legend} aria-label="Legend">
      {series.map(s => <li key={s.key}><span className={chart.Swatch} style={{ backgroundColor: s.color }} />{s.label}</li>)}
    </ul>}
    {width > 0 && <svg width={width} height={TOP + height + AXIS_BAND} role="group" aria-label={label}>
      {ticks.map(tick => <g key={tick} aria-hidden="true">
        <line x1={LEFT} x2={width - RIGHT} y1={y(tick)} y2={y(tick)} stroke={tick === 0 ? 'var(--koi-border)' : 'var(--koi-stripe)'} strokeWidth={1} shapeRendering="crispEdges" />
        <text x={LEFT - 8} y={y(tick)} dy="0.32em" textAnchor="end" className={chart.Tick}>{axis(tick, top)}</text>
      </g>)}
      {groups.map((group, i) => {
        const x = LEFT + i * band
        const strong = highlighted ? highlighted(group.key) : true
        const pairWidth = columnWidth * series.length + GAP * (series.length - 1)
        const start = x + (band - pairWidth) / 2
        const interactive = !!onSelect
        return <g key={group.key} className={`${styles.Group} ${strong ? '' : styles.Dimmed} ${interactive ? styles.Interactive : ''}`}
                  tabIndex={0} role={interactive ? 'button' : 'img'} aria-pressed={interactive ? strong && !!highlighted : undefined}
                  aria-label={group.empty ? `${group.label}: no data` : `${group.label}: ${series.map(s => `${s.label} ${formatValue(s.values[i] ?? 0)}`).join(', ')}`}
                  onClick={interactive ? () => onSelect!(group.key) : undefined} onKeyDown={e => onKey(e, group.key)}
                  onPointerEnter={e => setTip(tooltipAt(ref.current, e.currentTarget.querySelector('rect')!, group.label, group.empty ? [{ value: 'No data', label: '' }] : rowsFor(i)))}
                  onPointerLeave={() => setTip(null)}
                  onFocus={e => setTip(tooltipAt(ref.current, e.currentTarget.querySelector('rect')!, group.label, group.empty ? [{ value: 'No data', label: '' }] : rowsFor(i)))}
                  onBlur={() => setTip(null)}>
          <rect x={x} y={TOP} width={band} height={height} fill="transparent" />
          {group.empty
            ? <text x={x + band / 2} y={y(0) - 8} textAnchor="middle" className={chart.Tick} aria-hidden="true">–</text>
            : series.map((s, k) => {
              const value = s.values[i] ?? 0
              return <path key={s.key} d={columnPath(start + k * (columnWidth + GAP), y(value), columnWidth, y(0) - y(value))} fill={s.color} />
            })}
          {i % labelEvery === (groups.length - 1) % labelEvery &&
            <text x={x + band / 2} y={TOP + height + 18} textAnchor="middle" className={`${chart.Tick} ${strong && highlighted ? chart.TickStrong : ''}`} aria-hidden="true">
              {group.shortLabel ?? group.label}
            </text>}
        </g>
      })}
    </svg>}
    <ChartTooltip tip={tip} />
  </div>
}
