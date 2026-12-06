type DayConfig = {
  gameTitle: string
  hint?: {
    text: string
  }
}

// shortcut: all days use the demo game until the final games are assigned.
const gameTitle = 'Найди пару'

export const dayConfig: Readonly<Partial<Record<number, DayConfig>>> = {
  1: {
    gameTitle,
    hint: { text: 'Загляни на книжную полку — за любимой книгой.' },
  },
  2: {
    gameTitle,
    hint: { text: 'Посмотри под пледом на кресле.' },
  },
  3: { gameTitle },
  4: { gameTitle },
  5: { gameTitle },
  6: { gameTitle },
  7: { gameTitle },
  8: { gameTitle },
  9: { gameTitle },
  10: { gameTitle },
  11: { gameTitle },
  12: { gameTitle },
  13: { gameTitle },
  14: { gameTitle },
  15: { gameTitle },
}
