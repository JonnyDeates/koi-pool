import { KeyboardEvent, ReactNode } from 'react'
import styles from './styles.module.css'

export type FolderTab = { key: string, label: ReactNode, href?: string }

export type FolderTabsProps = {
  tabs: FolderTab[],
  /** the open tab's key */
  current: string,
  /** switches tabs in place (a tablist); leave out for tabs that are links */
  onSelect?: (key: string) => void,
  /** draws a link tab yourself (e.g. a react-router Link) */
  renderLink?: (tab: FolderTab, className: string, content: ReactNode) => ReactNode,
  /** names the group for screen readers */
  label: string,
  className?: string
}

/**
 * Folder tabs: the open one in the card colour (--koi-surface), joined to the card below and
 * underlined; the others dimmed. Switching tabs (onSelect) is a tablist with arrow keys; link tabs
 * are navigation. Put it on a card's top edge, or use FolderCard.
 */
export function FolderTabs({ tabs, current, onSelect, renderLink, label, className = '' }: FolderTabsProps) {
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = ({ ArrowRight: 1, ArrowLeft: -1 } as Record<string, number>)[event.key]
    if (!step || !onSelect) return
    event.preventDefault()
    const next = (index + step + tabs.length) % tabs.length
    onSelect(tabs[next].key);
    (event.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus()
  }
  const tabClass = (open: boolean) => `${styles.Tab} ${open ? styles.Open : ''}`

  if (onSelect) {
    return <div className={`${styles.Tabs} ${className}`} role="tablist" aria-label={label}>
      {tabs.map((tab, i) => {
        const open = tab.key === current
        return <button key={tab.key} type="button" role="tab" aria-selected={open} tabIndex={open ? 0 : -1}
                       className={tabClass(open)} onClick={() => onSelect(tab.key)} onKeyDown={e => onKeyDown(e, i)}>
          {tab.label}
        </button>
      })}
    </div>
  }
  // Links are navigation; tabs that are only labels (e.g. a card's title) are a plain group
  const isNavigation = tabs.some(tab => tab.href && tab.key !== current)
  return <div className={`${styles.Tabs} ${className}`} role={isNavigation ? 'navigation' : undefined} aria-label={isNavigation ? label : undefined}>
    {tabs.map(tab => {
      const open = tab.key === current
      // a div, so a heading can be the label
      if (open || !tab.href) return <div key={tab.key} className={tabClass(open)} aria-current={open && isNavigation ? 'page' : undefined}>{tab.label}</div>
      return renderLink
        ? <span key={tab.key} className={styles.LinkWrap}>{renderLink(tab, tabClass(false), tab.label)}</span>
        : <a key={tab.key} className={tabClass(false)} href={tab.href}>{tab.label}</a>
    })}
  </div>
}

export type FolderCardProps = Omit<FolderTabsProps, 'className'> & {
  children: ReactNode,
  className?: string,
  /** class for the card body */
  bodyClassName?: string
}

/** A card with folder tabs on its top-left edge (the corner under the first tab is square). */
export function FolderCard({ children, className = '', bodyClassName = '', ...tabs }: FolderCardProps) {
  return <div className={`${styles.Card} ${className}`}>
    <FolderTabs {...tabs} className={styles.CardTabs} />
    <div className={`${styles.CardBody} ${bodyClassName}`}>{children}</div>
  </div>
}
