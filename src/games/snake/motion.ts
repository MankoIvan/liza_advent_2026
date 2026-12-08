import { nextCell, size, vectors } from './game'
import type { Game } from './game'

function shortDelta(delta: number) {
  if (delta > 1) return delta - size
  if (delta < -1) return delta + size
  return delta
}

// Keep the corners of the body on the grid. Only its two ends slide.
export function pose(game: Game, fraction: number) {
  const { body, direction } = game
  const [dx, dy] = vectors[direction]
  const x = body[0] % size + .5
  const y = Math.floor(body[0] / size) + .5
  const headX = x + dx * fraction
  const headY = y + dy * fraction
  const destination = nextCell(body[0], direction)
  const grows = destination === game.chocolate || destination === game.soap
  let path = segment(x, y, dx * fraction, dy * fraction)
  for (let i = 1; i < body.length; i++) {
    const from = body[i - 1]
    const to = body[i]
    const length = i === body.length - 1 && !grows ? 1 - fraction : 1
    path += segment(from % size + .5, Math.floor(from / size) + .5,
      shortDelta(to % size - from % size) * length,
      shortDelta(Math.floor(to / size) - Math.floor(from / size)) * length)
  }
  return { path, headX, headY }
}

function segment(x: number, y: number, dx: number, dy: number) {
  const line = `l${dx} ${dy}`
  let path = `M${x} ${y}${line}`
  // Duplicate boundary segments so both clipped halves meet across the seam.
  if (x + dx < .5) path += `M${x + size} ${y}${line}`
  if (x + dx > size - .5) path += `M${x - size} ${y}${line}`
  if (y + dy < .5) path += `M${x} ${y + size}${line}`
  if (y + dy > size - .5) path += `M${x} ${y - size}${line}`
  return path
}
