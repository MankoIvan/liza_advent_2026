import type { AccessRole } from '../../access'

const recordKeys = { user: 'advent-record-memory-tiles', admin: 'advent-record-memory-tiles-admin' }

const sessionBest: Record<AccessRole, number | null> = { user: null, admin: null }

// Memory game scores are elapsed tenths of a second. Lower is better.
export function readMemoryRecord(role: AccessRole): number | null {
  try {
    const saved = localStorage.getItem(recordKeys[role])
    if (saved !== null && /^\d+$/.test(saved)) {
      const time = Number(saved)
      if (Number.isSafeInteger(time)) sessionBest[role] = Math.min(sessionBest[role] ?? Infinity, time)
    }
  } catch {
    // Storage is optional.
  }
  return sessionBest[role]
}

export function saveMemoryRecord(role: AccessRole, elapsed: number) {
  const previous = readMemoryRecord(role) ?? Infinity
  if (elapsed >= previous) return { best: previous, isRecord: false }

  sessionBest[role] = elapsed
  try {
    localStorage.setItem(recordKeys[role], String(elapsed))
  } catch {
    // The new record is still available during this visit.
  }
  return { best: elapsed, isRecord: true }
}

export function formatMemoryTime(tenths: number, precision: 'seconds' | 'tenths' = 'seconds') {
  const minutes = Math.floor(tenths / 600)
  const seconds = String(Math.floor(tenths / 10) % 60).padStart(2, '0')
  const time = `${minutes}:${seconds}`
  return precision === 'tenths' ? `${time},${tenths % 10}` : time
}
