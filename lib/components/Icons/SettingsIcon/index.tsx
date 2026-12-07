import { SVGAttributes } from 'react'

/** The gear's outline in a 24×24 box: eight even teeth (drawn as 2px round strokes). */
export const GEAR_PATH = 'M10.22 4.82L10.42 2.53L13.58 2.53L13.78 4.82L15.82 5.66L17.58 4.19L19.81 6.42L18.34 8.18L19.18 10.22L21.47 10.42L21.47 13.58L19.18 13.78L18.34 15.82L19.81 17.58L17.58 19.81L15.82 18.34L13.78 19.18L13.58 21.47L10.42 21.47L10.22 19.18L8.18 18.34L6.42 19.81L4.19 17.58L5.66 15.82L4.82 13.78L2.53 13.58L2.53 10.42L4.82 10.22L5.66 8.18L4.19 6.42L6.42 4.19L8.18 5.66Z'
/** The gear as inner SVG markup (for icon sets that store markup strings) */
export const GEAR_ICON_MARKUP = `<path d="${GEAR_PATH}"/><circle cx="12" cy="12" r="3.2"/>`

export type SettingsIconProps = {
  /** width and height in px (default 32) */
  size?: number,
  /** accessible name; without one the icon is decorative (hidden from screen readers) */
  title?: string
} & Omit<SVGAttributes<SVGSVGElement>, 'width' | 'height'>

/**
 * A settings gear with eight even teeth, drawn as a 2px line in the current text colour, so it
 * follows the theme and dark mode. Name the button it's in (or pass a title).
 */
export function SettingsIcon({ size = 32, title, ...svgProps }: SettingsIconProps) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
              strokeLinecap="round" strokeLinejoin="round" focusable="false"
              {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true })} {...svgProps}>
    <path d={GEAR_PATH} />
    <circle cx="12" cy="12" r="3.2" />
  </svg>
}
