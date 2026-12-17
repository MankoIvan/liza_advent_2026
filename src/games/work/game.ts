import { shuffled } from '../shuffled'
import type { GameDifficulty } from '../types'

export const rules = {
  normal: { seconds: 40, target: 7, taskLimit: 2, pace: 4 / 3 },
  easy: { seconds: 5, target: 1, taskLimit: 1, pace: 1 },
}

export const shelves = [
  { left: true, upper: true, label: 'Слева сверху' },
  { left: false, upper: true, label: 'Справа сверху' },
  { left: true, upper: false, label: 'Слева снизу' },
  { left: false, upper: false, label: 'Справа снизу' },
]

type Color = 'red' | 'green' | 'purple'
type Item = { gift: true; variant: Color } | { gift: false; variant: 'jira' | 'confluence' }
export type Drop = Item & { lane: number; due: number; reaction: string }

export function schedule(mode: GameDifficulty): Drop[] {
  const drops: Drop[] = []
  const reactions = shuffled(['Блин!', 'Ой!', 'Упс!', 'Ай!', 'Эх!', 'Ой-ой!'])
  const colors = shuffled<Color>(['red', 'green', 'purple'])
  let nextColor = 0
  const { pace } = rules[mode]
  const first = mode === 'easy' ? 1700 : 2000
  // Leave time for the last item to land before the easy round ends.
  const interval = mode === 'easy' ? 850 : 1000
  for (let group = 0; group < (mode === 'easy' ? 1 : 7); group++) {
    const items = shuffled<Item>([
      { gift: true, variant: colors[nextColor++ % colors.length] },
      { gift: true, variant: colors[nextColor++ % colors.length] },
      { gift: false, variant: 'jira' },
      { gift: false, variant: 'confluence' },
    ])
    shuffled([0, 1, 2, 3]).forEach((lane, i) => {
      const due = Math.round((first + drops.length * interval) * pace)
      drops.push({ lane, ...items[i], due, reaction: reactions[drops.length % reactions.length] })
    })
  }
  return drops
}

export function travelTime(drop: Drop) {
  return drop.gift ? 1780 : 1990
}

// Coordinates are percentages of the square scene. The hands meet the item at t = 0.
export function position(drop: Drop, t: number) {
  const { left, upper } = shelves[drop.lane]
  const roll = 1 + Math.min(0, t + 400) / (travelTime(drop) - 400)

  // Keep the bottom corner of each rotating box or diamond on the shelf.
  const angle = 270 * roll
  const radians = angle * Math.PI / 180
  const sin = Math.abs(Math.sin(radians))
  const cos = Math.abs(Math.cos(radians))
  const radius = drop.variant === 'jira' ? 5 * Math.max(sin, cos) : 4.8 * (sin + cos)
  const shelfY = 25.3 + 7.15 * roll - radius / Math.cos(Math.PI / 10)
  const startY = (upper ? 0 : 22) + shelfY
  const gravity = 41 - shelfY
  const ground = Math.sqrt((87 - startY) / gravity)
  const fall = Math.min(ground, Math.max(0, 1 + t / 400))
  const x = 5 + 22 * roll + 6 * fall
  const y = startY + gravity * fall ** 2
  const rotation = (left ? 1 : -1) * (18 + angle + 72 * fall)
  return { left: (left ? x : 100 - x) + '%', top: y + '%', rotation, sinceLanding: t - (ground - 1) * 400 }
}
