// Each tile stores its cell. The last tile represents the empty space.
export const solved = Array.from({ length: 16 }, (_, index) => index)
export const blank = 15

export function adjacent(a: number, b: number) {
  return Math.abs(a % 4 - b % 4) + Math.abs(Math.floor(a / 4) - Math.floor(b / 4)) === 1
}

export function slide(positions: number[], tile: number) {
  if (!adjacent(positions[tile], positions[blank])) return positions
  const next = [...positions]
  next[tile] = positions[blank]
  next[blank] = positions[tile]
  return next
}

export function shuffle() {
  let positions = solved
  let previous = -1
  for (let step = 0; step < 36; step++) {
    const options = solved.filter(tile => tile !== previous && adjacent(positions[tile], positions[blank]))
    previous = options[Math.floor(Math.random() * options.length)]
    positions = slide(positions, previous)
  }
  return positions.every((cell, tile) => cell === tile) ? slide(positions, 14) : positions
}
