const recordKey = 'advent-record-snake'

let sessionBest = 0

const subscribers = new Set<() => void>()

export function subscribeRecord(callback: () => void) {
  subscribers.add(callback)
  return () => { subscribers.delete(callback) }
}

export function readSnakeRecord() {
  try {
    const value = Number(localStorage.getItem(recordKey))
    if (Number.isSafeInteger(value)) sessionBest = Math.max(sessionBest, value)
  } catch {
    // Storage is optional.
  }
  return sessionBest
}

export function saveSnakeRecord(score: number) {
  sessionBest = Math.max(readSnakeRecord(), score)
  try {
    localStorage.setItem(recordKey, String(sessionBest))
  } catch {
    // Keep the record in memory for this visit.
  }
  for (const notify of subscribers) notify()
}
