export const rules = {
  normal: { seconds: 30, target: 10 },
  easy: { seconds: 5, target: 1 },
}

// Centre, baseline and size in percent of the square street illustration.
export const spots = [
  [14, 21, 14], [30, 26, 13], [50, 33, 12], [73, 34, 13],
  [7.5, 56, 14], [35, 53, 13], [52, 57, 12], [77, 57, 14],
  [21.5, 66, 14], [43, 74, 16], [63, 72, 15], [92, 70, 15],
  [28, 93, 18], [51, 96, 19], [73, 92, 18], [91, 98, 16],
]

export type Cat = { spot: number; sprite: number }

function pick<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)]
}

export function addCat(cats: Cat[], previous?: Cat) {
  const spot = pick(spots.map((_, i) => i).filter(i =>
    i !== previous?.spot && cats.every(cat => cat.spot !== i)))
  const sprite = pick(Array.from({ length: 10 }, (_, i) => i).filter(i =>
    i !== previous?.sprite && cats.every(cat => cat.sprite !== i)))
  return [...cats, { spot, sprite }]
}

export function initialCats() {
  let cats: Cat[] = []
  while (cats.length < 3) cats = addCat(cats)
  return cats
}

export function spawnDelay() {
  return 1000 + Math.floor(Math.random() * 1000)
}

export function photographCat(cats: Cat[], cat: Cat) {
  const remaining = cats.filter(item => item !== cat)
  return remaining.length < 3 ? addCat(remaining, cat) : remaining
}
