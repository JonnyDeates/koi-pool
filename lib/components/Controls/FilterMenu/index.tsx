import { useEffect, useRef, useState } from 'react'
import styles from './styles.module.css'

export type FilterOption = { key: string, label: string, checked: boolean }

export type FilterMenuProps = {
  options: FilterOption[],
  onToggle: (key: string) => void,
  /** what differs from the defaults, shown on the button (e.g. ["Hiding completed"]) */
  summary?: string[],
  /** the button's text (default "Filters") */
  label?: string,
  className?: string
}

/**
 * A "Filters ▾" button that opens a popover of checkboxes. When something differs from the
 * defaults, the button names it and gets an accent underline. Closes on an outside click or Escape.
 */
export function FilterMenu({ options, onToggle, summary = [], label = 'Filters', className = '' }: FilterMenuProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => { if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false) }
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => { document.removeEventListener('pointerdown', onPointerDown); document.removeEventListener('keydown', onKeyDown) }
  }, [open])

  return <div className={`${styles.Menu} ${className}`} ref={ref}>
    <button type="button" className={`${styles.Button} ${summary.length ? styles.Filtered : ''}`}
            aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(o => !o)}>
      {label}{summary.length ? `: ${summary.join(', ')}` : ''} <span aria-hidden>▾</span>
    </button>
    {open && <div className={styles.Popover} role="group" aria-label={label}>
      {options.map(option => <label key={option.key} className={styles.Option}>
        <input type="checkbox" checked={option.checked} onChange={() => onToggle(option.key)} />
        {option.label}
      </label>)}
    </div>}
  </div>
}
