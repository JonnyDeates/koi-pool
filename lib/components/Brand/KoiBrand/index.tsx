import { ReactNode } from 'react'
import { KOI_LOGOS, KoiLogoName } from '../logos'
import styles from './styles.module.css'

export type KoiBrandProps = {
  /** one of the koi logos, or any image URL */
  logo: KoiLogoName | string,
  /** the app's name, shown beside the logo in the title font */
  name: string,
  /** makes the brand a link (e.g. home); see renderLink for router links */
  href?: string,
  /** draws the link yourself (e.g. a react-router Link) */
  renderLink?: (content: ReactNode, className: string) => ReactNode,
  /** heading level for the name (default none: a span) */
  as?: 'h1' | 'h2' | 'span',
  /** "large" for a page title, "small" for a nav bar (default "normal") */
  size?: 'small' | 'normal' | 'large',
  className?: string
}

/**
 * The koi apps' brand: the logo on a round tile, then the name in the title font
 * (--koi-font-title, Super Sunday where the app loads it).
 */
export function KoiBrand({ logo, name, href, renderLink, as: Name = 'span', size = 'normal', className = '' }: KoiBrandProps) {
  const src = logo in KOI_LOGOS ? KOI_LOGOS[logo as KoiLogoName] : logo
  const content = <>
    <span className={styles.Tile}><img src={src} alt="" /></span>
    <Name className={styles.Name}>{name}</Name>
  </>
  const classes = `${styles.Brand} ${styles[size] ?? ''} ${className}`
  if (renderLink) return <>{renderLink(content, classes)}</>
  return href ? <a className={classes} href={href}>{content}</a> : <div className={classes}>{content}</div>
}
