import { Game } from './games'

export type PostcardContent = {
  title: string
  description: string
  hint?: string
}

type DayConfig = {
  game: Game
  postcard: PostcardContent
}

const postcard = {
  title: 'Лиза, с первым снегом!',
  description: 'Пусть в декабре у тебя будет побольше таких вечеров: можно укутаться в плед, открыть книгу и никуда не спешить.',
}

const memory = { game: Game.Memory, postcard }

export const dayConfig: Readonly<Partial<Record<number, DayConfig>>> = {
  1: {
    game: Game.Snake,
    postcard: { ...postcard, hint: 'Загляни на книжную полку — за любимой книгой.' },
  },
  2: {
    ...memory,
    postcard: { ...postcard, hint: 'Посмотри под пледом на кресле.' },
  },
  3: memory,
  4: memory,
  5: memory,
  6: memory,
  7: memory,
  8: memory,
  9: memory,
  10: memory,
  11: memory,
  12: memory,
  13: memory,
  14: memory,
  15: memory,
}
