import { SVGProps } from 'react'
import { KOI_ICONS, KoiIconName } from './icons'

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'name'> & {
  name: KoiIconName,
  /** width and height in px (default 24) */
  size?: number,
  /** accessible name; without one the icon is decorative (hidden from screen readers) */
  label?: string
}

/** One of the koi icons, drawn inline in `currentColor` so it takes the surrounding text colour. */
export function Icon({ name, size = 24, label, className = '', ...rest }: IconProps) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={2}
              strokeLinecap="round" strokeLinejoin="round" className={`KoiIcon ${className}`} focusable="false"
              role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}
              dangerouslySetInnerHTML={{ __html: KOI_ICONS[name] }} {...rest} />
}
