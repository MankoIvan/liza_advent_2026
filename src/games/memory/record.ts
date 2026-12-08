const recordKey = 'advent-record-memory'

let sessionBest: number | null = null

// Memory game scores are elapsed tenths of a second. Lower is better.
export function readMemoryRecord(): number | null {
  try {
    const saved = localStorage.getItem(recordKey)
    if (saved !== null && /^\d+$/.test(saved)) {
      const time = Number(saved)
      if (Number.isSafeInteger(time)) sessionBest = Math.min(sessionBest ?? Infinity, time)
    }
  } catch {
    // Storage is optional.
  }
  return sessionBest
}

export function saveMemoryRecord(elapsed: number) {
  const previous = readMemoryRecord() ?? Infinity
  if (elapsed >= previous) return { best: previous, isRecord: false }

  sessionBest = elapsed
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
