import { CSSProperties, KeyboardEvent, useEffect } from 'react'
import { KoiTheme, THEMES } from '../../../theme/names'
import { THEME_SPECS } from '../../../theme/themes'
import { paletteFor } from '../../../theme/generate'
import { KoiFish } from '../../Koi/KoiFish'
import styles from './styles.module.css'

const HARMONY_LABELS: Record<string, string> = {
  monochromatic: 'Monochromatic', analogous: 'Analogous', complementary: 'Complementary',
  'split-complementary': 'Split-complementary', triadic: 'Triadic', tetradic: 'Tetradic'
}

export type ThemePickerProps = {
  value: KoiTheme,
  onChange: (theme: KoiTheme) => void,
  /** draw the cards in their dark palettes */
  dark?: boolean,
  /** called with a theme while one is hovered / focused, and null after, to preview it live */
  onPreview?: (theme: KoiTheme | null) => void,
  /** names the group for screen readers (default "Theme") */
  label?: string,
  className?: string
}

/**
 * The koi themes as cards, each drawn in its own palette with its koi, a few of its colours and its
 * colour-wheel harmony. A radio group: click or arrow keys choose; hover or focus can preview.
 * The grid is 6 / 4 / 3 / 2 across by the width it has, so all 24 themes always end on a full row.
 */
export function ThemePicker({ value, onChange, dark = false, onPreview, label = 'Theme', className = '' }: ThemePickerProps) {
  useEffect(() => () => onPreview?.(null), [onPreview]) // never leave a preview behind

  const choose = (theme: KoiTheme) => {
    onPreview?.(null)
    if (theme !== value) onChange(theme)
  }
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[event.key]
    if (!step) return
    event.preventDefault()
    const next = (index + step + THEMES.length) % THEMES.length
    choose(THEMES[next]);
    (event.currentTarget.parentElement?.children[next] as HTMLElement | undefined)?.focus()
  }

  return <div className={`${styles.Picker} ${className}`}>
    <div className={styles.Grid} role="radiogroup" aria-label={label} onMouseLeave={() => onPreview?.(null)}>
    {THEMES.map((theme, index) => {
      const spec = THEME_SPECS[theme]
      const p = paletteFor(theme, dark)
      const selected = theme === value
      return <button key={theme} type="button" role="radio" aria-checked={selected} tabIndex={selected ? 0 : -1}
                     className={`${styles.Card} ${selected ? styles.Selected : ''}`} title={spec.blurb}
                     style={{ '--card-page': p.page, '--card-text': p.text, '--card-muted': p.textMuted, '--card-accent': p.accent } as CSSProperties}
                     onClick={() => choose(theme)} onKeyDown={e => onKeyDown(e, index)}
                     onMouseEnter={() => onPreview?.(theme)} onFocus={() => onPreview?.(theme)} onBlur={() => onPreview?.(null)}>
        <span className={styles.Header}>
          <span className={styles.Name}>{theme}</span>
          {selected && <span className={styles.Check} aria-hidden="true">✓</span>}
        </span>
        <span className={styles.Blurb}>{spec.blurb}</span>
        <span className={styles.Swatches}>
          <KoiFish colors={spec.koiColors} width={52} />
          <span className={styles.Roles} aria-hidden="true">
            {[p.accent, p.needs, p.wants, p.savings].map((c, i) => <span key={i} style={{ backgroundColor: c }} />)}
          </span>
        </span>
        <span className={styles.Harmony}>{HARMONY_LABELS[spec.harmony]}</span>
      </button>
    })}
    </div>
  </div>
}
