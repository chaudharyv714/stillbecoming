"use server"

import { unlockNotes } from "@/lib/notes-access"

export type UnlockState = { error: boolean; unlocked: boolean }

export async function unlockNotesAction(_previous: UnlockState, formData: FormData): Promise<UnlockState> {
  const input = formData.get("passphrase")
  if (typeof input !== "string" || !(await unlockNotes(input))) {
    return { error: true, unlocked: false }
  }
  return { error: false, unlocked: true }
}
