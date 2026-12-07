import { InputHTMLAttributes } from 'react'
import styles from './styles.module.css'
import hidden from '../../../utils/visuallyHidden.module.css'

export type SearchInputProps = {
  value: string,
  onChange: (value: string) => void,
  /** accessible name, e.g. "Search goals" */
  label: string,
  className?: string
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'type'>

/** A search box with a magnifying-glass icon. */
export function SearchInput({ value, onChange, label, className = '', placeholder, ...props }: SearchInputProps) {
  return <label className={`${styles.SearchInput} ${className}`}>
    <span className={hidden.VisuallyHidden}>{label}</span>
    <input {...props} type="search" value={value} placeholder={placeholder ?? label} onChange={e => onChange(e.target.value)} />
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <circle cx="10.5" cy="10.5" r="6" /><path d="M15 15l5 5" />
    </svg>
  </label>
}
