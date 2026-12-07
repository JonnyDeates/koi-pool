import { KeyboardEvent, ReactNode } from 'react'
import styles from './styles.module.css'

export type InlineEditProps = {
  value: string,
  onChange: (value: string) => void,
  onSave: () => void,
  /** accessible name of the field, e.g. "Goal name" */
  label: string,
  placeholder?: string,
  autoFocus?: boolean,
  maxLength?: number,
  /** content of the save button (default ✓) */
  saveContent?: ReactNode,
  className?: string
}

const Check = () => <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.4"
                         strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>

/** A text field with a save button for renaming in place. Fills its row; Enter saves too. */
export function InlineEdit({ value, onChange, onSave, label, placeholder, autoFocus, maxLength = 200, saveContent, className = '' }: InlineEditProps) {
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      onSave()
    }
  }
  return <div className={`${styles.InlineEdit} ${className}`}>
    <input type="text" value={value} aria-label={label} placeholder={placeholder ?? label} autoFocus={autoFocus} maxLength={maxLength}
           onChange={e => onChange(e.target.value)} onKeyDown={onKeyDown} />
    <button type="button" onClick={onSave} aria-label={`Save ${label.toLowerCase()}`} title="Save">{saveContent ?? <Check />}</button>
  </div>
}
