import { lazy } from 'react'
import type { ComponentType } from 'react'
import type { GameProps } from './types'

type Entry = {
  title: string
  icon: string
  layout: 'standard' | 'compact'
  Component: ComponentType<GameProps>
}

export const games = {
  snake: {
    title: 'Змейка',
    icon: 'M3 18q2 3 6 2h4a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h5q1-4 5-3 4 1 2 4-2 3-7 0M18 7h.1M21 8l2 1',
    layout: 'compact',
    Component: lazy(() => import('./snake')),
  },
  memory: {
    title: 'Найди пару',
    icon: 'M4 16 2 5l11-2 1 3M8 8h12v13H8zM11 14l3-3 3 3-3 3z',
    layout: 'standard',
    Component: lazy(() => import('./memory')),
  },
} satisfies Record<string, Entry>

export type GameId = keyof typeof games
