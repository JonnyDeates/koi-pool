import { ReactNode } from 'react'
import styles from './styles.module.css'
import hidden from '../../../utils/visuallyHidden.module.css'

export type PaginationProps = {
  page: number,
  pageCount: number,
  onPageChange: (page: number) => void,
  /** names the pager for screen readers, e.g. "Transactions pages" */
  label: string,
  pageSize?: number,
  pageSizes?: number[],
  onPageSizeChange?: (size: number) => void,
  /** shown at the start, e.g. "1–25 of 559" */
  summary?: ReactNode,
  className?: string
}

/** First / previous / page box / next / last, with an optional rows-per-page picker and summary. */
export function Pagination({ page, pageCount, onPageChange, label, pageSize, pageSizes, onPageSizeChange, summary, className = '' }: PaginationProps) {
  const pages = Math.max(1, pageCount)
  const go = (next: number) => onPageChange(Math.min(Math.max(1, next), pages))
  return <div className={`${styles.Pagination} ${className}`}>
    {summary !== undefined && <p className={styles.Summary} aria-live="polite">{summary}</p>}
    {pageSizes && onPageSizeChange && pageSize !== undefined && <label className={styles.PageSize}>Rows
      <select value={pageSize} onChange={e => onPageSizeChange(Number(e.target.value))}>
        {pageSizes.map(size => <option key={size} value={size}>{size}</option>)}
      </select>
    </label>}
    {/* A div with role="navigation", not <nav>: apps often style <nav> as their main menu */}
    <div className={styles.Pager} role="navigation" aria-label={label}>
      <button type="button" onClick={() => go(1)} disabled={page <= 1} aria-label="First page">«</button>
      <button type="button" onClick={() => go(page - 1)} disabled={page <= 1} aria-label="Previous page">‹</button>
      <label className={styles.PageNumber}>
        <span className={hidden.VisuallyHidden}>Page</span>
        <input type="number" min={1} max={pages} value={page}
               onChange={e => { const n = Number(e.target.value); if (Number.isInteger(n) && n >= 1 && n <= pages) onPageChange(n) }} />
        <span>of {pages}</span>
      </label>
      <button type="button" onClick={() => go(page + 1)} disabled={page >= pages} aria-label="Next page">›</button>
      <button type="button" onClick={() => go(pages)} disabled={page >= pages} aria-label="Last page">»</button>
    </div>
  </div>
}
