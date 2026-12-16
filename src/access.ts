export type AccessRole = 'user' | 'admin'

declare const __ADVENT_PASSWORD_HASHES__: Readonly<Record<AccessRole, string>>

const sessionKey = 'advent-access'

function roleForHash(hash: string | null): AccessRole | null {
  if (hash === __ADVENT_PASSWORD_HASHES__.admin) return 'admin'
  if (hash === __ADVENT_PASSWORD_HASHES__.user) return 'user'
  return null
}

export async function verifyPassword(password: string) {
  const bytes = new TextEncoder().encode(password)
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
  const hash = Array.from(digest, (byte) => byte.toString(16).padStart(2, '0')).join('')
  return roleForHash(hash)
}

export function readAccess(): AccessRole | null {
  try {
    return roleForHash(sessionStorage.getItem(sessionKey))
  } catch {
    return null
  }
}

export function saveAccess(role: AccessRole | null) {
  try {
    if (role) sessionStorage.setItem(sessionKey, __ADVENT_PASSWORD_HASHES__[role])
    else sessionStorage.removeItem(sessionKey)
  } catch {
    // Access remains available until the page is reloaded.
  }
}

export function takePasswordFromUrl() {
  const url = new URL(window.location.href)
  const password = url.searchParams.get('password')
  if (password !== null || url.searchParams.has('adventBuild')) {
    url.searchParams.delete('adventBuild')
    url.searchParams.delete('password')
    window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash)
  }
  return password
}
