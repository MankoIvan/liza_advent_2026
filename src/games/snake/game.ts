export const itemPoints = 10
export const stepMs = 285
export const size = 12
export const targets = { normal: 100, easy: 10 } as const
export const soapLifetime = 5
export type Direction = 'up' | 'down' | 'left' | 'right'
type Status = 'ready' | 'playing' | 'paused' | 'lost' | 'full' | 'finished'
export type Game = {
  body: number[]
  direction: Direction
  turns: Direction[]
  chocolate: number
  soap: number
  soapSeconds: number
  score: number
  status: Status
}

const opposite = { up: 'down', down: 'up', left: 'right', right: 'left' }
const cells = Array.from({ length: size ** 2 }, (_, i) => i)

function freeCell(occupied: number[], random: number) {
  const free = cells.filter(cell => !occupied.includes(cell))
  return free[Math.floor(free.length * random)] ?? -1
}

export const vectors = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] } as const

export function nextCell(cell: number, direction: Direction) {
  const [dx, dy] = vectors[direction]
  return ((Math.floor(cell / size) + dy + size) % size) * size + (cell % size + dx + size) % size
}

export function initialGame(): Game {
  return { body: [76, 75, 74], direction: 'right', turns: [], chocolate: 79, soap: 44, soapSeconds: soapLifetime, score: 0, status: 'ready' }
}

export type Action = { type: 'start' | 'pause' | 'resume' | 'finish' } | { type: 'turn'; direction: Direction }
  | { type: 'step' | 'tickSoap'; random: number }

export function updateGame(state: Game, action: Action): Game {
  if (action.type === 'start') return { ...initialGame(), status: 'playing' }
  if (action.type === 'finish' && state.status === 'paused') return { ...state, status: 'finished' }
  if (action.type === 'resume' && state.status === 'paused') return { ...state, status: 'playing' }
  if (state.status !== 'playing') return state
  if (action.type === 'pause') return { ...state, turns: [], status: 'paused' }
  const { body, chocolate, soap, direction, turns } = state
  if (action.type === 'turn') {
    const last = turns.at(-1) ?? direction
    if (turns.length === 2 || last === action.direction || opposite[last] === action.direction) return state
    return { ...state, turns: [...turns, action.direction] }
  }
  if (action.type === 'tickSoap') {
    if (state.soapSeconds > 1) return { ...state, soapSeconds: state.soapSeconds - 1 }
    const next = freeCell([...body, chocolate, soap], action.random)
    return { ...state, soap: next < 0 ? soap : next, soapSeconds: soapLifetime }
  }

  if (action.type !== 'step') return state
  const head = nextCell(body[0], direction)
  const grows = head === chocolate || head === soap
  const rest = grows ? body : body.slice(0, -1)
  if (rest.includes(head)) return { ...state, status: 'lost' }
  const next = { ...state, direction: turns[0] ?? direction, turns: turns.slice(1), body: [head, ...rest] }
  if (!grows) return next

  const sweet = head === chocolate
  next.score += sweet ? itemPoints : -itemPoints
  const replacement = freeCell([...next.body, sweet ? soap : chocolate], action.random)
  if (replacement < 0) return { ...next, status: 'full', chocolate: sweet ? -1 : chocolate, soap: sweet ? soap : -1 }
  return sweet ? { ...next, chocolate: replacement } : { ...next, soap: replacement, soapSeconds: soapLifetime }
}
