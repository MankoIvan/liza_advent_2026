const recordKey = 'advent-record-snake'

export function readSnakeRecord() {
  try {
    const value = Number(localStorage.getItem(recordKey))
    return Number.isSafeInteger(value) && value > 0 ? value : 0
  } catch {
    return 0
  }
}

export function saveSnakeRecord(score: number) {
  const best = Math.max(readSnakeRecord(), score)
  try {
    localStorage.setItem(recordKey, String(best))
  } catch {
    // Keep the record in memory for this visit.
  }
  return best
}
