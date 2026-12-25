import { shuffled } from '../shuffled'

export type Shelf = { pots: number[]; plants: number[] }
export type Piece = { kind: keyof Shelf; index: number }

// Номер предмета задаёт высоту. Шаг одинаков для горшков и стеблей.
export const sizes = [0, 1, 2, 3, 4, 5, 6]
export const colors = {
  pots: [0, 1, 2, 3, 0, 1, 2],
  plants: [1, 3, 0, 2, 1, 2, 0],
}

export const levels = [
  {
    example: { pots: sizes, plants: sizes },
    solved: ({ pots, plants }: Shelf) => pots.every((pot, i) =>
      pot === plants[i] && pot === (pots[0] === 0 ? i : 6 - i)),
  },
  {
    example: { pots: sizes, plants: sizes.toReversed() },
    solved: ({ pots, plants }: Shelf) => pots.every((pot, i) => pot + plants[i] === 6),
  },
  {
    example: { pots: [1, 0, 2, 3, 6, 4, 5], plants: [4, 6, 5, 1, 3, 2, 0] },
    solved: ({ pots, plants }: Shelf) => pots.every((pot, i) =>
      colors.pots[pot] === colors.plants[plants[i]] && colors.pots[pot] === colors.pots[pots[6 - i]]),
  },
]

export const easyShelf = { pots: sizes, plants: [0, 1, 2, 4, 3, 5, 6] }

export function startShelf() {
  const shelf = { pots: shuffled(sizes), plants: shuffled(sizes) }
  return levels.some(level => level.solved(shelf)) ? easyShelf : shelf
}

export function movePiece(shelf: Shelf, { kind, index }: Piece, target: number) {
  if (target === index || target < 0 || target >= sizes.length) return shelf

  function insert(items: number[]) {
    const result = items.slice()
    result.splice(index, 1)
    result.splice(target, 0, items[index])
    return result
  }

  return {
    plants: insert(shelf.plants),
    pots: kind === 'pots' ? insert(shelf.pots) : shelf.pots,
  }
}
