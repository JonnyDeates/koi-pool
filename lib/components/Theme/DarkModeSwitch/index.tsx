import styles from './styles.module.css'

export type DarkModeSwitchProps = {
  dark: boolean,
  onChange: (dark: boolean) => void,
  /** accessible name (default "Dark mode") */
  label?: string,
  className?: string
}

/**
 * A day / night switch: a sun on a sky in light mode, a moon among stars in dark mode. Tinted from
 * the theme's accent (--koi-accent). It's a real switch for assistive tech (role switch + name).
 */
export function DarkModeSwitch({ dark, onChange, label = 'Dark mode', className = '' }: DarkModeSwitchProps) {
  return <button type="button" role="switch" aria-checked={dark} aria-label={label} title={label}
                 className={`${styles.DarkModeSwitch} ${dark ? styles.Dark : ''} ${className}`}
                 onClick={() => onChange(!dark)}>
    <span className={styles.Stars} aria-hidden="true" />
    <span className={styles.Knob} aria-hidden="true" />
  </button>
}
