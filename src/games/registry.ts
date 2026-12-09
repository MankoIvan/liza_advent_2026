import { lazy } from 'react'
import type { ComponentType } from 'react'
import type { GameProps } from './types'

export type Illustration = { src: string; alt: string }

const winterPostcard = {
  src: new URL('../assets/postcard.jpg', import.meta.url).href,
  alt: 'Еловая ветка, книга и золотая звезда у заснеженного окна',
}

type Entry = {
  title: string
  intro: string
  outro: string
  preview: Illustration
  postcard: Illustration
  icon: string
  layout: 'standard' | 'compact'
  Component: ComponentType<GameProps>
}

export const games = {
  snake: {
    title: 'Змейка',
    intro: 'Змейка клянётся, что съела всего один Kinder Pingui. Лиза, а хвост тогда почему уже за углом?',
    outro: 'Ура, Лиза! Ты набрала нужные очки и прошла «Змейку»!',
    preview: {
      src: new URL('./snake/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза пробует Kinder Pingui, а на соседней картинке морщится от мыла',
    },
    postcard: {
      src: new URL('./snake/assets/postcard.jpg', import.meta.url).href,
      alt: 'Улыбающаяся Лиза в окружении любимых сладостей Kinder',
    },
    icon: 'M3 18q2 3 6 2h4a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h5q1-4 5-3 4 1 2 4-2 3-7 0M18 7h.1M21 8l2 1',
    layout: 'compact',
    Component: lazy(() => import('./snake')),
  },
  memory: {
    title: 'Memory Tiles',
    intro: 'Лиза, у кота завёлся двойник. Я точно видел его под соседней плиткой… или через одну?',
    outro: 'Все пары на месте! Лиза, ты нашла каждую до последней. Поздравляю с победой!',
    preview: {
      src: new URL('./memory/illustrations/preview.jpg', import.meta.url).href,
      alt: 'Лиза разгадывает ребус с чихуахуа, котом и знаком вопроса',
    },
    postcard: {
      src: new URL('./memory/illustrations/postcard.jpg', import.meta.url).href,
      alt: 'Лиза удивляется разгадке ребуса — котёнку с ушами чихуахуа',
    },
    icon: 'M4 16 2 5l11-2 1 3M8 8h12v13H8zM11 14l3-3 3 3-3 3z',
    layout: 'compact',
    Component: lazy(() => import('./memory')),
  },
  unavailable: {
    title: 'Игра пока недоступна',
    intro: 'Игра для этого дня появится позже.',
    outro: 'Открытка для этого дня ещё готовится.',
    preview: winterPostcard,
    postcard: winterPostcard,
    icon: 'M12 5v8m0 4v1',
    layout: 'standard',
    Component: lazy(() => import('./unavailable')),
  },
} satisfies Record<string, Entry>

export type GameId = keyof typeof games
