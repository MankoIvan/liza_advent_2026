import { useState } from 'react'
import { dayNumbers } from './days'

function key(day: number) {
  return `advent-preview-day-${day}`
}

function readLocalWins() {
  const wins = new Set<number>()
  try {
    for (const day of dayNumbers) {
      if (localStorage.getItem(key(day)) === 'won') wins.add(day)
    }
  } catch {
    // Storage is optional.
  }
  return wins
}

function saveLocalWin(day: number) {
  try {
    localStorage.setItem(key(day), 'won')
  } catch {
    // React keeps the win for this visit.
  }
}

export function useProgress() {
  const [wonDays, setWonDays] = useState(readLocalWins)

  function markWon(day: number) {
    saveLocalWin(day)
    setWonDays(previous => previous.has(day) ? previous : new Set(previous).add(day))
  }
  return { wonDays, markWon }
}
