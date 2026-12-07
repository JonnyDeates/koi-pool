import { ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './styles.module.css'

export type SortDirection = 'asc' | 'desc'
export type SortButtonProps = {
  children: ReactNode,
  /** this is the column / option currently sorted by */
  active?: boolean,
  direction?: SortDirection
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>

/**
 * A sort button for table headers and sort toolbars: label plus arrow (↕ idle, ▲ / ▼ when active).
 * Clicking is up to you; the usual pattern is "pick to sort, pick again to flip".
 */
export function SortButton({ children, active = false, direction = 'asc', className = '', type = 'button', ...props }: SortButtonProps) {
  return <button {...props} type={type} className={`${styles.SortButton} ${active ? styles.Active : ''} ${className}`}>
    {children}
    <span className={styles.Arrow} aria-hidden>{active ? (direction === 'asc' ? '▲' : '▼') : '↕'}</span>
  </button>
}
