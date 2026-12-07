import { Game } from '../../games'

const paths = {
  list: 'M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1',
  room: 'M2 11 12 3l10 8M5 9v12h14V9M10 21v-7h4v7',
  postcard: 'M2 5h20v14H2zM14 8h5v4h-5zM5 11h5M5 14h7',
  game: 'M8 7h8q4 0 5 5l1 4q0 5-4 2l-3-3H9l-3 3q-4 3-4-2l1-4q1-5 5-5zM6 11h4M8 9v4M16 11h.1M18 13h.1',
  [Game.Snake]: 'M3 18q2 3 6 2h4a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h5q1-4 5-3 4 1 2 4-2 3-7 0M18 7h.1M21 8l2 1',
  [Game.Memory]: 'M4 16 2 5l11-2 1 3M8 8h12v13H8zM11 14l3-3 3 3-3 3z',
}

export function CalendarIcon({ name }: { name: keyof typeof paths }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
