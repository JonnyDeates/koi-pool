import { ReactNode, useEffect, useId, useRef } from 'react'
import styles from './styles.module.css'

export type DialogProps = {
  open: boolean,
  /** Escape, the ✕ and clicking outside call this */
  onClose: () => void,
  title: ReactNode,
  /** keep the title for screen readers only (e.g. when tabs act as the heading) */
  hideTitle?: boolean,
  /** extra header content, e.g. <Tabs> */
  header?: ReactNode,
  children: ReactNode,
  /** buttons along the bottom */
  footer?: ReactNode,
  /** max width (CSS), default 760px */
  width?: string,
  /** label for the close button (default "Close") */
  closeLabel?: string,
  className?: string
}

/**
 * An accessible modal dialog: a header (title, optional extra content such as tabs, close button),
 * a body that is the only thing that scrolls, and an optional footer. Escape or clicking outside
 * closes it; focus moves into it on open and back where it was on close.
 */
export function Dialog({ open, onClose, title, hideTitle, header, children, footer, width, closeLabel = 'Close', className = '' }: DialogProps) {
  const titleId = useId()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    ref.current?.focus()
    return () => previous?.focus?.()
  }, [open])

  if (!open) return null
  return <>
    <div className={styles.Backdrop} onClick={onClose} />
    <div className={`${styles.Dialog} ${className}`} role="dialog" aria-modal="true" aria-labelledby={titleId} tabIndex={-1} ref={ref}
         style={width ? { width: `min(${width}, calc(100vw - 32px))` } : undefined}
         onKeyDown={e => { if (e.key === 'Escape') { e.stopPropagation(); onClose() } }}>
      <header className={styles.Header}>
        <h2 id={titleId} className={hideTitle ? styles.HiddenTitle : styles.Title}>{title}</h2>
        {header && <div className={styles.HeaderContent}>{header}</div>}
        <button type="button" className={styles.Close} onClick={onClose} aria-label={closeLabel}>✕</button>
      </header>
      <div className={styles.Body} tabIndex={0}>{children}</div>
      {footer && <footer className={styles.Footer}>{footer}</footer>}
    </div>
  </>
}
