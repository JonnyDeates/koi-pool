import styles from './styles.module.css'

export type SwitchProps = {
  checked: boolean,
  onChange: (checked: boolean) => void,
  /** visible label next to the switch; or name it with labelledBy / ariaLabel */
  label?: string,
  ariaLabel?: string,
  labelledBy?: string,
  describedBy?: string,
  disabled?: boolean,
  /** show "On" / "Off" inside the track (default true) */
  showStateText?: boolean,
  className?: string
}

/** An accessible on/off switch (role="switch"). */
export function Switch({ checked, onChange, label, ariaLabel, labelledBy, describedBy, disabled, showStateText = true, className = '' }: SwitchProps) {
  const button = <button type="button" role="switch" aria-checked={checked} aria-label={label ? undefined : ariaLabel}
                         aria-labelledby={labelledBy} aria-describedby={describedBy} disabled={disabled}
                         className={`${styles.Switch} ${checked ? styles.On : ''} ${label ? '' : className}`}
                         onClick={() => onChange(!checked)}>
    <span className={styles.Knob} />
    {showStateText && <span className={styles.StateText}>{checked ? 'On' : 'Off'}</span>}
  </button>
  if (!label) return button
  return <label className={`${styles.Labelled} ${className}`}>
    <span>{label}</span>
    {button}
  </label>
}
