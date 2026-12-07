import styles from './styles.module.css'

export type TooltipRow = { key?: string, value: string, label: string }
export type TooltipState = { x: number, y: number, title: string, rows: TooltipRow[] } | null

/** One tooltip per chart: the value leads, the label follows; a series can show its colour key. */
export function ChartTooltip({ tip }: { tip: TooltipState }) {
  if (!tip) return null
  return <div className={styles.Tooltip} role="presentation" style={{ left: tip.x, top: tip.y }}>
    <div className={styles.Title}>{tip.title}</div>
    {tip.rows.map((row, i) => <div key={i} className={styles.Row}>
      {row.key && <span className={styles.Key} style={{ backgroundColor: row.key }} />}
      <b>{row.value}</b><span>{row.label}</span>
    </div>)}
  </div>
}

/** Positions a tooltip above an element, relative to the chart's container (which must be position: relative). */
export const tooltipAt = (host: HTMLElement | null, target: Element, title: string, rows: TooltipRow[]): TooltipState => {
  if (!host) return null
  const hostBox = host.getBoundingClientRect()
  const box = target.getBoundingClientRect()
  return { x: box.left - hostBox.left + box.width / 2, y: box.top - hostBox.top - 8, title, rows }
}
