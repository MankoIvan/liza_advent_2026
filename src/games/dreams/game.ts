import type { GameDifficulty } from '../types'

export const targets = { normal: 200, easy: 20 }
export const width = 360
export const height = 504
const cameraThreshold = 172
const initialCrouch = .14

export const springHeight = 17

type Sheep = {
  kind: 'still' | 'moving' | 'spring'
  singleUse: boolean
  vanishedAt?: number
  x: number
  y: number
  level: number
  sprite: number
  flip: boolean
}
export type Steering = { direction: number; destination: number | null }

function sheep(x: number, y: number, level: number): Sheep {
  let kind: Sheep['kind'] = 'still'
  if (level >= 7 && (level - 7) % 4 === 0) kind = 'moving'
  if (level >= 14 && (level - 14) % 8 === 0) kind = 'spring'
  const singleUse = level >= 10 && (level - 10) % 16 === 0 ||
    level >= 19 && (level - 19) % 16 === 0
  return { kind, singleUse, x, y, level, sprite: Math.floor(Math.random() * 4), flip: Math.random() < .5 }
}

function fill(platforms: Sheep[], top: number, easy: boolean) {
  let last = platforms[platforms.length - 1]
  while (last.y < top) {
    const step = 72 + Math.random() * (easy ? 30 : 54)
    const right = last.x < 52 + step
    const left = last.x > width - 52 - step
    const sign = right ? 1 : left ? -1 : Math.random() < .5 ? -1 : 1
    const x = easy && last.level < 2 ? (last.level ? 155 : 205) : last.x + sign * step
    last = sheep(x, last.y + 78 + Math.random() * 22, last.level + 1)
    platforms.push(last)
  }
}

export function createRound(mode: GameDifficulty) {
  const easy = mode === 'easy'
  const platforms = [sheep(width / 2, 0, 0)]
  fill(platforms, height, easy)
  return {
    platforms, easy, size: easy ? 104 : 88, score: 0,
    elapsed: 0, boosted: false, landingLevel: 0, contactTime: initialCrouch,
    x: width / 2, y: 0, vy: 0, facing: 0, crouch: initialCrouch, camera: 0, fallen: false,
  }
}

export type Round = ReturnType<typeof createRound>

export function scoreAtLevel(level: number) {
  return level * 10
}

export function screenY(round: Round, y: number) {
  return height - 68 + round.camera - y
}

export function sheepX(p: Sheep, elapsed: number) {
  if (p.kind !== 'moving') return p.x
  const center = Math.max(88, Math.min(width - 88, p.x))
  return center + 36 * Math.sin(elapsed * 1.8 + p.level)
}

// Compress during contact, then spring past neutral and settle after takeoff.
export function compression(round: Round) {
  if (round.crouch > 0) return Math.sin(Math.PI * round.crouch / round.contactTime)
  const release = -round.crouch
  return release >= .24 ? 0 : -.45 * Math.sin(2 * Math.PI * release / .24) * (1 - release / .24)
}

function findLanding(round: Round, before: number) {
  for (const p of round.platforms) {
    if (p.vanishedAt !== undefined || p.y > before || p.y + springHeight < round.y) continue
    const distance = Math.abs(round.x - sheepX(p, round.elapsed))
    const top = p.y + springHeight
    if (p.kind === 'spring' && distance <= 19 && before >= top && round.y <= top) {
      return { platform: p, y: top, boosted: true }
    }
    if (round.y <= p.y && distance <= round.size / 2 + 4) {
      return { platform: p, y: p.y, boosted: false }
    }
  }
}

export function advance(round: Round, steering: Steering, dt: number) {
  const previousTime = round.elapsed
  round.elapsed += dt
  const grounded = round.crouch > 0
  round.crouch -= dt
  if (grounded) {
    const index = round.platforms.findIndex(p => p.level === round.landingLevel)
    const support = round.platforms[index]
    if (support?.kind === 'moving') {
      round.x += sheepX(support, round.elapsed) - sheepX(support, previousTime)
    }
    if (round.crouch <= 0) {
      if (support?.singleUse) {
        round.platforms[index] = { ...support, vanishedAt: round.elapsed }
      }
      // The spring adds 294 units above its 17-unit cap, enough for three gaps.
      round.vy = round.boosted ? 885 : 600
    }
    return
  }
  const speed = 295 * dt
  const dx = steering.destination === null ? steering.direction * speed
    : Math.max(-speed, Math.min(speed, steering.destination - round.x))
  round.facing = Math.sign(dx)
  round.x += dx
  if (round.x < 0) round.x += width
  else if (round.x >= width) round.x -= width

  const before = round.y
  round.y += round.vy * dt - 666 * dt * dt
  round.vy -= 1332 * dt
  if (round.vy < 0) {
    const landing = findLanding(round, before)
    if (landing) {
      round.boosted = landing.boosted
      round.y = landing.y
      round.vy = 0
      round.contactTime = .095
      round.crouch = round.contactTime
      round.landingLevel = landing.platform.level
      round.score = Math.max(round.score, scoreAtLevel(landing.platform.level))
    }
    round.fallen = screenY(round, round.y) > height + 60
  }
  if (round.y > round.camera + cameraThreshold) {
    round.camera = round.y - cameraThreshold
    while (screenY(round, round.platforms[0].y) > height) round.platforms.shift()
    fill(round.platforms, round.camera + height, round.easy)
  }
}
