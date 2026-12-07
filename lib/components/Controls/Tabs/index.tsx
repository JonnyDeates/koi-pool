import { KeyboardEvent, ReactNode } from 'react'
import { arrowStep } from '../../../utils/focus'
import styles from './styles.module.css'

export type TabItem<T extends string> = { id: T, label: ReactNode }
export type TabsProps<T extends string> = {
  tabs: TabItem<T>[],
  value: T,
  onChange: (id: T) => void,
  /** names the tab list for screen readers */
  label: string,
  /** prefix for the tab and panel ids; use tabId / tabPanelId to label your panel */
  idPrefix: string,
  className?: string
}

export const tabId = (idPrefix: string, id: string) => `${idPrefix}-tab-${id}`
export const tabPanelId = (idPrefix: string) => `${idPrefix}-panel`

/**
 * Underlined tabs (a tablist). Render the selected panel yourself with
 * `<div role="tabpanel" id={tabPanelId(prefix)} aria-labelledby={tabId(prefix, value)}>`.
 */
export function Tabs<T extends string>({ tabs, value, onChange, label, idPrefix, className = '' }: TabsProps<T>) {
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = arrowStep(event.key)
    if (!step) return
    event.preventDefault()
    const next = tabs[(index + step + tabs.length) % tabs.length]
    onChange(next.id)
    document.getElementById(tabId(idPrefix, next.id))?.focus()
  }
  return <div role="tablist" aria-label={label} className={`${styles.Tabs} ${className}`}>
    {tabs.map((tab, index) => {
      const selected = tab.id === value
      return <button key={tab.id} type="button" role="tab" id={tabId(idPrefix, tab.id)} aria-controls={tabPanelId(idPrefix)}
                     aria-selected={selected} tabIndex={selected ? 0 : -1}
                     className={`${styles.Tab} ${selected ? styles.Selected : ''}`}
                     onClick={() => onChange(tab.id)} onKeyDown={e => onKeyDown(e, index)}>
        {tab.label}
      </button>
    })}
  </div>
}
