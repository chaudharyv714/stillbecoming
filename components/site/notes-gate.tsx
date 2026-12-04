"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useActionState, useEffect, useRef } from "react"
import { unlockNotesAction } from "@/app/notes/actions"

export function NotesGate() {
  const dialog = useRef<HTMLDialogElement>(null)
  const router = useRouter()
  const [state, action, pending] = useActionState(unlockNotesAction, { error: false, unlocked: false })

  useEffect(() => {
    dialog.current?.showModal()
    return () => dialog.current?.close()
  }, [])

  useEffect(() => {
    if (state.unlocked) router.refresh()
  }, [router, state.unlocked])

  return (
    <main id="content" className="notes-locked-page">
      <dialog ref={dialog} className={`notes-gate${state.error ? " is-invalid" : ""}`} aria-labelledby="notes-gate-title" onCancel={(event) => event.preventDefault()}>
        <p className="eyebrow">Notes to Self</p>
        <h1 id="notes-gate-title">Passphrase?</h1>
        <form action={action}>
          <label htmlFor="notes-passphrase" className="sr-only">Passphrase</label>
          <input id="notes-passphrase" name="passphrase" type="password" autoComplete="current-password" required autoFocus aria-invalid={state.error} aria-describedby={state.error ? "notes-gate-error" : undefined} />
          {state.error && <p id="notes-gate-error" role="alert">Incorrect passphrase. Please try again.</p>}
          <button type="submit" disabled={pending}>{pending ? "Checking…" : "Unlock"} <span aria-hidden="true">↗</span></button>
        </form>
        <Link href="/">Back to home</Link>
      </dialog>
    </main>
  )
}
