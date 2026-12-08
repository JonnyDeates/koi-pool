import styles from './styles.module.css'

export type PasswordToggleProps = {
  /** whether the password is currently shown as text */
  shown: boolean,
  onToggle: () => void,
  className?: string
}

/**
 * Shows or hides a password: an eye in the text colour, slashed while the password is hidden; when
 * it's shown the slash draws away and the pupil opens. A real button named Show / Hide password.
 */
export function PasswordToggle({ shown, onToggle, className = '' }: PasswordToggleProps) {
  const label = shown ? 'Hide password' : 'Show password'
  return <button type="button" className={`${styles.Toggle} ${shown ? styles.Shown : ''} ${className}`}
                 aria-label={label} aria-pressed={shown} title={label} onClick={onToggle}>
    <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth={2}
         strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle className={styles.Pupil} cx="12" cy="12" r="3" />
      <path className={styles.Slash} d="M4 4l16 16" pathLength={1} />
    </svg>
  </button>
}
