import { useRef, useState } from 'react'
import { dayNumbers, days } from '../../calendar/days'
import { games } from '../../games/registry'
import { records } from '../../games/records'
import { targets } from '../../games/snake/game'
import { formatGameTime } from '../../games/time'
import type { AccessRole } from '../../access'

const files = import.meta.glob<string>('./art/*.jpg', { eager: true, import: 'default' })
export const picture = (name: string) => files[`./art/${name}.jpg`]
export const album = dayNumbers.map(day => {
  const id = days[day].game
  return { day, id, name: games[id].title, src: picture(id === 'work' ? 'desk' : id + '-mini') }
})
export type Game = typeof album[number]

const honors = {
  snake: ['Гроза холодильника', 'Очки'],
  food: ['Шеф-повар', 'Очки'],
  chandelier: ['Да будет свет!', 'Время'],
  memory: ['Фотопамять', 'Время'],
  fifteen: ['Мастер перестановок', 'Ходы'],
  cities: ['Штурман', 'Верные ответы'],
  perfume: ['Золотой нос', 'Верные ответы'],
  work: ['Подарочный магнат', 'Подарки'],
  dreams: ['Выше облаков', 'Очки'],
  books: ['Книжный сыщик', 'Угадано книг'],
  catfall: ['Укротительница котов', 'Очки'],
  photo: ['Кошачий папарацци', 'Снимки'],
  melody: ['За абсолютный слух', 'Ноты подряд'],
  plants: ['Фея подоконника', null],
  tree: ['Главная по гирляндам', null],
} satisfies Record<Exclude<Game['id'], 'unavailable'>, [string, string | null]>

function readAwards(won: ReadonlySet<number>) {
  return album.flatMap(game => {
    const { id, day } = game
    if (id === 'unavailable') return []
    const [title, label] = honors[id]
    const score = id === 'plants' || id === 'tree' ? null : records[id].read('normal')
    const legacy = id === 'snake' && won.has(day) && !score
    const best = legacy ? targets.normal : score
    let result = null
    if (best !== null && label) {
      const value = id === 'memory' || id === 'chandelier' ? formatGameTime(best, 'tenths') : String(best)
      result = `${label} · ${value}`
    }
    return [{ game, title, result, legacy }]
  })
}

function readWinner(key: string) {
  try {
    const id = localStorage.getItem(key)
    return album.find(game => game.id === id)
  } catch {
    return undefined
  }
}

export function useAlbum(won: ReadonlySet<number>, role: AccessRole) {
  const key = 'advent-wrapped-favorite-' + role
  const [awards] = useState(() => readAwards(won))
  const [winner, select] = useState(() => readWinner(key))
  const cardFile = useRef<Promise<File> | null>(null)
  function vote(game: Game) {
    if (game !== winner) cardFile.current = null
    select(game)
    try { localStorage.setItem(key, game.id) } catch { /* The choice still appears on this card. */ }
  }
  return { awards, winner, vote, cardFile }
}

export type Personal = ReturnType<typeof useAlbum>
