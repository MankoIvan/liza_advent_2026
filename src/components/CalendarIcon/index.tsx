import { games } from '../../games/registry'
import type { GameId } from '../../games/registry'

const paths = {
  coupons: 'M2 5h20v4a3 3 0 0 0 0 6v4H2v-4a3 3 0 0 0 0-6zM15 5v2m0 4v2m0 4v2M8 12h3M9.5 10.5v3',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1',
  room: 'M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7',
  collection: 'M2 15V4h16M6 8h16v13H6zM6 18l5-5 4 4 2-2 5 5M17.5 11.5h.1',
  postcard: 'M2 5h20v14H2zM14 8h5v4h-5zM5 11h5M5 14h7',
  game: 'M8 7h8q4 0 5 5l1 4q0 5-4 2l-3-3H9l-3 3q-4 3-4-2l1-4q1-5 5-5zM6 11h4M8 9v4M16 11h.1M18 13h.1',
}

function isGame(name: keyof typeof paths | GameId): name is GameId {
  return Object.hasOwn(games, name)
}

export function CalendarIcon({ name }: { name: keyof typeof paths | GameId }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={isGame(name) ? games[name].icon : paths[name]} />
    </svg>
  )
}
