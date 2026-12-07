export const size = 12
export const target = 100
export const soapLifetime = 5
export type Direction = 'up' | 'down' | 'left' | 'right'
type Status = 'ready' | 'playing' | 'lost'
export type Game = {
  body: number[]
  direction: Direction
  turn: Direction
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

export function initialGame(): Game {
  return { body: [76, 75, 74], direction: 'right', turn: 'right', chocolate: 79, soap: 44, soapSeconds: soapLifetime, score: 0, status: 'ready' }
}

type Action = { type: 'start' } | { type: 'turn'; direction: Direction }
  | { type: 'step' | 'tickSoap'; random: number }

export function updateGame(state: Game, action: Action): Game {
  if (action.type === 'start') return { ...initialGame(), status: 'playing' }
  if (state.status !== 'playing') return state
  const { body, chocolate, soap, turn } = state
  if (action.type === 'turn') {
    return opposite[state.direction] === action.direction ? state : { ...state, turn: action.direction }
  }
  if (action.type === 'tickSoap') {
    if (state.soapSeconds > 1) return { ...state, soapSeconds: state.soapSeconds - 1 }
    const next = freeCell([...body, chocolate, soap], action.random)
    return { ...state, soap: next < 0 ? soap : next, soapSeconds: soapLifetime }
  }

  const x = body[0] % size
  const y = Math.floor(body[0] / size)
  const dx = Number(turn === 'right') - Number(turn === 'left')
  const dy = Number(turn === 'down') - Number(turn === 'up')
  const head = ((y + dy + size) % size) * size + (x + dx + size) % size
  const grows = head === chocolate || head === soap
  const rest = grows ? body : body.slice(0, -1)
  if (rest.includes(head)) return { ...state, status: 'lost' }
  const next = { ...state, direction: turn, body: [head, ...rest] }
  if (!grows) return next

  const sweet = head === chocolate
  next.score += sweet ? 10 : -10
  const replacement = freeCell([...next.body, sweet ? soap : chocolate], action.random)
  if (replacement < 0) return { ...next, status: 'lost' }
  return sweet ? { ...next, chocolate: replacement } : { ...next, soap: replacement, soapSeconds: soapLifetime }
}
