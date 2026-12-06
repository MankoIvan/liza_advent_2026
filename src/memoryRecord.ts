const recordKey = 'advent-record-memory'

// Memory game scores are elapsed tenths of a second. Lower is better.
export function readMemoryRecord(): number | null {
  try {
    const saved = localStorage.getItem(recordKey)
    if (saved === null || !/^\d+$/.test(saved)) return null
    const time = Number(saved)
    return Number.isSafeInteger(time) ? time : null
  } catch {
    return null
  }
}

export function saveMemoryRecord(elapsed: number, sessionBest: number | null) {
  const previous = Math.min(readMemoryRecord() ?? Infinity, sessionBest ?? Infinity)
  if (elapsed >= previous) return { best: previous, isRecord: false }

  try {
    localStorage.setItem(recordKey, String(elapsed))
  } catch {
    // The new record is still available during this visit.
  }
  return { best: elapsed, isRecord: true }
}

export function formatMemoryTime(tenths: number) {
  const minutes = Math.floor(tenths / 600)
  const seconds = String(Math.floor(tenths / 10) % 60).padStart(2, '0')
  return `${minutes}:${seconds},${tenths % 10}`
}
