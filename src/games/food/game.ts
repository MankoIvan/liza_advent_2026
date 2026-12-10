export const targets = { normal: 150, easy: 10 }
export const dishes = [
  ['cutlets', 'Котлеты'], ['pasta', 'Паста'], ['burger', 'Бургер'],
  ['pie', 'Пирог'], ['pizza', 'Пицца'], ['salad', 'Салат'],
  ['borsch', 'Борщ'], ['cola', 'Кола'], ['candy', 'Конфеты'],
  ['fish', 'Рыба'], ['zucchini', 'Кабачки'], ['tom-yum', 'Том ям'],
] as const

export function isBadDish(kind: number) { return kind >= 9 }

export type Drop = { id: number; kind: number; x: number; y: number }
export type Round = {
  x: number; direction: number; walking: number; sad: number
  time: number; nextDrop: number; drops: Drop[]; score: number; lives: number
}

export function newRound(lives: number): Round {
  return { x: 50, direction: 1, walking: 0, sad: 0, time: 0, nextDrop: 0, drops: [], score: 0, lives }
}

export function advance(round: Round, dt: number, requestedX: number, random = Math.random): Round {
  const x = Math.max(9, Math.min(91, requestedX))
  const time = round.time + dt
  let { score, lives, nextDrop } = round
  let sad = Math.max(0, round.sad - dt)
  const drops: Drop[] = []
  for (const drop of round.drops) {
    const y = drop.y + dt * .033
    if (drop.y < 76 && y >= 76 && Math.abs(x - drop.x) <= 10) {
      if (isBadDish(drop.kind)) { lives--; sad = 700 }
      else score += 10
    } else if (y < 110) drops.push({ ...drop, y })
  }
  if (time >= nextDrop) {
    drops.push({ id: nextDrop, kind: Math.floor(random() * dishes.length), x: 9 + random() * 82, y: -5 })
    nextDrop += 1050
  }
  return { x, time, drops, nextDrop, score, lives, sad,
    direction: x === round.x ? round.direction : Math.sign(x - round.x),
    walking: x === round.x ? Math.max(0, round.walking - dt) : 90 }
}
