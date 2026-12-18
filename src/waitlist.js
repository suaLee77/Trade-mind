export const STORAGE_KEY = 'trademind_waitlist'
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function readWaitlist() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return []

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed)) return []

    return [...new Set(parsed.filter((email) => typeof email === 'string'))]
  } catch {
    return []
  }
}

export function registerEmail(email) {
  const storedEmails = readWaitlist()
  if (storedEmails.includes(email)) return storedEmails

  const nextEmails = [...storedEmails, email]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextEmails))
  return nextEmails
}
