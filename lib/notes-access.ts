import "server-only"

import { createHash, createHmac, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"

const cookieName = "notes-access"
const sessionSeconds = 12 * 60 * 60

function signature(expires: string, passphrase: string) {
  return createHmac("sha256", passphrase).update(`notes-access:${expires}`).digest("hex")
}

function equal(left: string, right: string) {
  const leftHash = createHash("sha256").update(left).digest()
  const rightHash = createHash("sha256").update(right).digest()
  return timingSafeEqual(leftHash, rightHash)
}

export async function hasNotesAccess() {
  const passphrase = process.env.NOTES_PASSPHRASE
  const token = (await cookies()).get(cookieName)?.value
  if (!passphrase || !token) return false

  const [expires, mac, ...extra] = token.split(".")
  if (extra.length || !expires || !mac || !/^\d+$/.test(expires)) return false
  if (Number(expires) <= Date.now()) return false
  return equal(mac, signature(expires, passphrase))
}

export async function unlockNotes(input: string) {
  const passphrase = process.env.NOTES_PASSPHRASE
  if (!passphrase || input.length > 1024 || !equal(input, passphrase)) return false

  const expires = String(Date.now() + sessionSeconds * 1000)
  ;(await cookies()).set(cookieName, `${expires}.${signature(expires, passphrase)}`, {
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/notes",
    maxAge: sessionSeconds,
  })
  return true
}
