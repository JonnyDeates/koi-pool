import { ButtonHTMLAttributes } from 'react'
import styles from './styles.module.css'

export type ChipProps = {
  /** shows the chip as chosen (and sets aria-pressed) */
  selected?: boolean
} & ButtonHTMLAttributes<HTMLButtonElement>

/** A small pill button, for quick picks and filters. */
export function Chip({ selected, className = '', type = 'button', ...props }: ChipProps) {
  return <button {...props} type={type} aria-pressed={selected}
                 className={`${styles.Chip} ${selected ? styles.Selected : ''} ${className}`} />
}
