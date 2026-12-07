import { KeyboardEvent, ReactNode } from 'react'
import { arrowStep, focusSibling } from '../../../utils/focus'
import styles from './styles.module.css'

export type SegmentedOption<T extends string> = { value: T, label: ReactNode, ariaLabel?: string }
export type SegmentedControlProps<T extends string> = {
  options: SegmentedOption<T>[],
  value: T,
  onChange: (value: T) => void,
  /** names the group for screen readers */
  label: string,
  /** "pill" (default): one track with a raised selected option; "small": compact */
  size?: 'normal' | 'small',
  className?: string
}

/** One choice out of a few, as a row of segments (a radio group with arrow-key support). */
export function SegmentedControl<T extends string>({ options, value, onChange, label, size = 'normal', className = '' }: SegmentedControlProps<T>) {
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = arrowStep(event.key, true)
    if (!step) return
    event.preventDefault()
    const next = (index + step + options.length) % options.length
    onChange(options[next].value)
    focusSibling(event.currentTarget, next)
  }
  return <div role="radiogroup" aria-label={label}
              className={`${styles.SegmentedControl} ${size === 'small' ? styles.Small : ''} ${className}`}
              style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
    {options.map((option, index) => {
      const selected = option.value === value
      return <button key={option.value} type="button" role="radio" aria-checked={selected} aria-label={option.ariaLabel}
                     tabIndex={selected ? 0 : -1} className={`${styles.Segment} ${selected ? styles.Selected : ''}`}
                     onClick={() => onChange(option.value)} onKeyDown={e => onKeyDown(e, index)}>
        {option.label}
      </button>
    })}
  </div>
}
