export const Game = {
  Snake: 'snake',
  Memory: 'memory',
} as const

export type Game = typeof Game[keyof typeof Game]

export const gameTitles: Record<Game, string> = {
  [Game.Snake]: 'Змейка',
  [Game.Memory]: 'Найди пару',
}
