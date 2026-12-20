export const targets = { normal: 150, easy: 10 }
export const dishes = [
  ['cutlets', 'Котлеты'], ['pasta', 'Паста'], ['burger', 'Бургер'],
  ['pie', 'Пирог'], ['pizza', 'Пицца'], ['salad', 'Салат'],
  ['borsch', 'Борщ'], ['cola', 'Кола'], ['candy', 'Конфеты'],
  ['fish', 'Рыба'], ['zucchini', 'Кабачки'], ['tom-yum', 'Том ям'],
] as const

export function isBadDish(kind: number) { return kind >= 9 }

export const catchY = 76
export const replyDuration = 850
// The floor starts at 97% and the dish extends 5% below its centre.
const landingY = 97 - 5

export type Drop = { id: number; kind: number; x: number; y: number }
export type Round = {
  x: number; direction: number; lastStep: number; sad: number
  misses: number; replyLeft: number; replyX: number
  time: number; nextDrop: number; drops: Drop[]; score: number; lives: number
}

export function newRound(lives: number): Round {
  return { x: 50, direction: 1, lastStep: -90, sad: 0, misses: 0, replyLeft: 0, replyX: 50, time: 0, nextDrop: 0, drops: [], score: 0, lives }
}

export function advance(round: Round, dt: number, requestedX: number, random = Math.random): Round {
  let replyLeft = Math.max(0, round.replyLeft - dt)
  if (round.lives === 0) return { ...round, replyLeft }

  const x = Math.max(9, Math.min(91, requestedX))
  const time = round.time + dt
  let { score, lives, nextDrop, misses, replyX } = round
  const fallSpeed = .033 * (1 + Math.min(round.score / 1000, .25))
  const drops: Drop[] = []
  for (const drop of round.drops) {
    const y = drop.y + dt * fallSpeed
    const bad = isBadDish(drop.kind)
    if (drop.y < catchY && y >= catchY && Math.abs(x - drop.x) <= 10) {
      if (bad) {
        lives--
        replyLeft = 0
      } else score += 10
      continue
    }
    if (!bad && y >= landingY) {
      lives -= .5
      misses++
      replyX = drop.x
      replyLeft = replyDuration
      continue
    }
    if (y < 110) drops.push({ ...drop, y })
  }
  if (lives > 0 && time >= nextDrop) {
    drops.push({ id: nextDrop, kind: Math.floor(random() * dishes.length), x: 9 + random() * 82, y: -5 })
    nextDrop += 1050
  }
  return { x, time, drops, nextDrop, score, misses, replyLeft, replyX, lives: Math.max(0, lives),
    sad: lives < round.lives ? 700 : Math.max(0, round.sad - dt),
    direction: x === round.x ? round.direction : Math.sign(x - round.x),
    lastStep: x === round.x ? round.lastStep : time }
}
