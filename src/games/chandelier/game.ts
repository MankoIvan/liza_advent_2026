import type { GameDifficulty } from '../types'

export const size = 6
export const lamp = size * size - 1
// Биты выходов идут по часовой стрелке, начиная сверху.
export const ports = [1, 2, 4, 8]
const offsets = [-size, 1, size, -1]

function neighbours(cell: number) {
  return offsets.flatMap((offset, i) => {
    const next = cell + offset
    if (next < 0 || next > lamp || (offset === 1 && next % size === 0)
      || (offset === -1 && cell % size === 0)) return []
    return [{ next, out: ports[i], back: ports[(i + 2) % 4] }]
  })
}

const edges = Array.from({ length: lamp + 1 }, (_, cell) => neighbours(cell))

export function rotate(mask: number) {
  return ((mask << 1) & 15) | (mask >> 3)
}

export function powered(board: number[]) {
  const connected = new Set([0])
  for (const cell of connected) {
    for (const { next, out, back } of edges[cell]) {
      if ((board[cell] & out) && (board[next] & back)) connected.add(next)
    }
  }
  return connected
}

function pick<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)]
}

export function generate(difficulty: GameDifficulty) {
  const path = [0]
  const seen = new Set(path)
  while (path.at(-1) !== lamp) {
    const options = edges[path.at(-1)!].filter(edge => !seen.has(edge.next))
    if (!options.length) {
      path.pop()
      continue
    }
    const { next } = pick(options)
    path.push(next)
    seen.add(next)
  }

  const solution = Array<number>(lamp + 1).fill(0)
  for (let i = 1; i < path.length; i++) {
    const cell = path[i - 1]
    const { next, out, back } = edges[cell].find(edge => edge.next === path[i])!
    solution[cell] |= out
    solution[next] |= back
  }
  const board = solution.map(mask => mask || pick([3, 6, 9, 12, 5, 10, 5, 10, 7, 11, 13, 14, 15]))
  if (difficulty === 'easy') {
    const cell = pick(path.slice(1, -1))
    board[cell] = rotate(rotate(rotate(board[cell])))
  } else {
    for (const cell of path.slice(1, -1)) {
      for (let turns = Math.floor(Math.random() * 4); turns > 0; turns--) board[cell] = rotate(board[cell])
    }
    // Разрывы у обоих контактов исключают случайный выигрыш за ход.
    for (const end of [0, lamp]) {
      const { next, back } = edges[end].find(edge => board[end] === edge.out)!
      while (board[next] & back) board[next] = rotate(board[next])
    }
  }
  return { board, solution }
}
