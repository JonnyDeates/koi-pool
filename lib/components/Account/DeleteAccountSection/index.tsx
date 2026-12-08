import { FormEvent, ReactNode, useState } from 'react'
import { Dialog } from '../../Modals/Dialog'
import styles from './styles.module.css'

export type DeleteAccountSectionProps = {
  /** the signed-in email; typing it confirms the deletion */
  email: string,
  /** deletes the account (then e.g. log out); may be async */
  onDelete: () => void | Promise<void>,
  /** what gets removed, e.g. "your goals and their tasks" */
  description?: ReactNode,
  className?: string
}

/**
 * The Delete account section: a heading, what it removes, and a red button that opens a dialog
 * asking for the account's email before deleting.
 */
export function DeleteAccountSection({ email, onDelete, description, className = '' }: DeleteAccountSectionProps) {
  const [open, setOpen] = useState(false)
  const [typed, setTyped] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const close = () => { setOpen(false); setTyped(''); setError('') }
  const confirm = async (event: FormEvent) => {
    event.preventDefault()
    if (!typed) return setError('Please enter your email.')
    if (typed.trim().toLowerCase() !== email.trim().toLowerCase()) return setError("That email doesn't match your account.")
    setBusy(true)
    try { await onDelete() } finally { setBusy(false) }
  }

  return <section className={`${styles.Section} ${className}`} aria-labelledby="delete-account-title">
    <h2 id="delete-account-title" className={styles.Title}>Delete account</h2>
    <p className={styles.Hint}>
      Permanently removes your account and everything in it{description ? <>: {description}</> : ''}. This can't be undone.
    </p>
    <button type="button" className={styles.Danger} onClick={() => setOpen(true)}>Delete account…</button>
    <Dialog open={open} onClose={close} title="Delete your account?" width="420px"
            footer={<>
              <button type="button" className={styles.Secondary} onClick={close}>Cancel</button>
              <button type="submit" form="delete-account-form" className={styles.Danger} disabled={busy}>Delete my account</button>
            </>}>
      <form id="delete-account-form" className={styles.Form} onSubmit={confirm}>
        <p>To confirm, type your email: <b>{email}</b></p>
        <label className={styles.Field}>
          <span>Email</span>
          <input type="email" value={typed} autoComplete="off" onChange={e => { setTyped(e.target.value); setError('') }} />
        </label>
        {error && <p className={styles.Error} role="alert">{error}</p>}
      </form>
    </Dialog>
  </section>
}
