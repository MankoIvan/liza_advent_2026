import type { GameId } from '../games/registry'

export type DayNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15

export type PostcardContent = {
  description: string
}

type DayConfig = {
  game: GameId
  window: { desktop: [number, number]; mobile: [number, number] }
  postcard: PostcardContent
}

const postcard = {
  description: 'Пусть в декабре у тебя будет побольше таких вечеров: можно укутаться в плед, открыть книгу и никуда не спешить.',
}

export const days = {
  1: {
    game: 'snake',
    window: { desktop: [19, 32], mobile: [19, 28] },
    postcard: { description: 'Лиза, с первой победой! Я так ждал, когда ты откроешь это окошко. Для первого дня я приберёг самый скромный подарок. Искать его не придётся. Просто протяни ладошки — вручу лично в руки ❤️' },
  },
  2: {
    game: 'work',
    window: { desktop: [76, 68], mobile: [75, 69] },
    postcard: { description: 'Твой подарок надёжно спрятан в медвежьей берлоге. Только тихонько, не разбуди медведя! 🐻' },
  },
  3: {
    game: 'memory',
    window: { desktop: [56, 52], mobile: [49, 54] },
    postcard: { description: 'Лиза, сегодня идем в кино, но в этот раз волшебной палочкой взмахнут прямо перед экраном…' },
  },
  4: {
    game: 'perfume',
    window: { desktop: [66, 22], mobile: [70, 21] },
    postcard: { description: 'А теперь загляни туда, где стоят твои любимые баночки. Кажется, в их компании появился маленький сюрприз ✨' },
  },
  5: {
    game: 'food',
    window: { desktop: [9, 52], mobile: [17, 49] },
    postcard: {
      description: 'Лиза, меня мы уже накормили, так что я и тебе собрал ланчбокс на работу. Не забудь взять его с собой ❤️',
    },
  },
  6: {
    game: 'dreams',
    window: { desktop: [36, 23], mobile: [41, 19] },
    postcard: { description: 'Лиза, пока ты считала овечек, я приготовил тебе тематический подарок. Он уже лежит на своём законном месте 🌙' },
  },
  7: { game: 'tree', window: { desktop: [23, 69], mobile: [22, 70] }, postcard },
  8: { game: 'chandelier', window: { desktop: [44, 78], mobile: [43, 81] }, postcard },
  9: { game: 'fifteen', window: { desktop: [86, 36], mobile: [86, 34] }, postcard },
  10: { game: 'photo', window: { desktop: [76, 47], mobile: [80, 49] }, postcard },
  11: {
    game: 'cities',
    window: { desktop: [90, 70], mobile: [86, 86] },
    postcard: { description: 'Давай выберем на карте место, где мы ещё не были, и придумаем, как проведём там первый день.' },
  },
  12: { game: 'melody', window: { desktop: [58, 82], mobile: [61, 89] }, postcard },
  13: { game: 'unavailable', window: { desktop: [11, 82], mobile: [14, 89] }, postcard },
  14: { game: 'unavailable', window: { desktop: [38, 50], mobile: [34, 39] }, postcard },
  15: { game: 'unavailable', window: { desktop: [51, 21], mobile: [60, 34] }, postcard },
} satisfies Record<DayNumber, DayConfig>

export const dayNumbers = Object.keys(days).map(Number) as DayNumber[]
