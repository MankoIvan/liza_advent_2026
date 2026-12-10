import type { GameDifficulty } from '../types'

const recordKeys = { normal: 'advent-record-memory-tiles', easy: 'advent-record-memory-tiles-admin' }

const sessionBest: Record<GameDifficulty, number | null> = { normal: null, easy: null }

// Memory game scores are elapsed tenths of a second. Lower is better.
export function readMemoryRecord(difficulty: GameDifficulty): number | null {
  try {
    const saved = localStorage.getItem(recordKeys[difficulty])
    if (saved !== null && /^\d+$/.test(saved)) {
      const time = Number(saved)
      if (Number.isSafeInteger(time)) sessionBest[difficulty] = Math.min(sessionBest[difficulty] ?? Infinity, time)
    }
  } catch {
    // Storage is optional.
  }
  return sessionBest[difficulty]
}

export function saveMemoryRecord(difficulty: GameDifficulty, elapsed: number) {
  const previous = readMemoryRecord(difficulty) ?? Infinity
  if (elapsed >= previous) return { best: previous, isRecord: false }

  sessionBest[difficulty] = elapsed
  try {
    localStorage.setItem(recordKeys[difficulty], String(elapsed))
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
