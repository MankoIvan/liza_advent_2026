import { saveProgress } from '../calendar/storage'
import type { GameDifficulty } from './types'
import { song } from './melody/songs'

type RecordRules = {
  key: string
  compare: (a: number, b: number) => number
  separateModes?: boolean
  normalize?: (score: number, difficulty: GameDifficulty) => number | null
}

function createRecord({ key, compare, separateModes, normalize }: RecordRules) {
  const sessionBest = new Map<string, number>()

  function storageKey(difficulty: GameDifficulty) {
    return separateModes && difficulty === 'easy' ? key + '-admin' : key
  }

  function read(difficulty: GameDifficulty = 'normal'): number | null {
    const id = storageKey(difficulty)
    const previous = sessionBest.get(id) ?? null
    try {
      const raw = localStorage.getItem(id)
      if (raw === null || !/^\d+$/.test(raw)) return previous
      const value = Number(raw)
      if (!Number.isSafeInteger(value)) return previous
      const saved = normalize ? normalize(value, difficulty) : value
      if (saved !== null) {
        const best = previous === null ? saved : compare(previous, saved)
        sessionBest.set(id, best)
        return best
      }
    } catch { /* Storage is optional. */ }
    return previous
  }

  function save(score: number, difficulty: GameDifficulty = 'normal') {
    const previous = read(difficulty)
    const best = previous === null ? score : compare(score, previous)
    if (best !== previous) {
      const id = storageKey(difficulty)
      sessionBest.set(id, best)
      saveProgress(id, String(best))
    }
    return { best, improved: previous !== null && best !== previous }
  }
  return { read, save }
}

export const records = {
  snake: createRecord({ key: 'advent-record-snake', compare: Math.max }),
  food: createRecord({ key: 'advent-record-food', compare: Math.max }),
  chandelier: createRecord({ key: 'advent-record-chandelier', compare: Math.min, separateModes: true }),
  memory: createRecord({ key: 'advent-record-memory-tiles', compare: Math.min, separateModes: true }),
  fifteen: createRecord({ key: 'advent-record-fifteen', compare: Math.min, separateModes: true,
    normalize: moves => moves > 0 ? moves : null }),
  cities: createRecord({ key: 'advent-record-cities', compare: Math.max, separateModes: true,
    normalize: (score, mode) => score <= (mode === 'easy' ? 1 : 10) ? score : null }),
  perfume: createRecord({ key: 'advent-record-perfume', compare: Math.max, separateModes: true,
    normalize: (score, mode) => score <= (mode === 'easy' ? 2 : 10) ? score : null }),
  work: createRecord({ key: 'advent-record-work', compare: Math.max, separateModes: true }),
  dreams: createRecord({ key: 'advent-record-dreams', compare: Math.max, separateModes: true }),
  books: createRecord({ key: 'advent-record-books', compare: Math.max, separateModes: true }),
  catfall: createRecord({ key: 'advent-record-catfall', compare: Math.max, separateModes: true }),
  photo: createRecord({ key: 'advent-record-photo', compare: Math.max, separateModes: true }),
  melody: createRecord({ key: 'advent-record-melody', compare: Math.max, separateModes: true,
    normalize: score => score > 0 && score <= 38 ? Math.min(score, song.pitches.length) : null }),
}
