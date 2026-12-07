import assert from 'node:assert/strict'
import { initialGame, updateGame, size } from '../src/components/SnakeGame/game.ts'
import type { Game } from '../src/components/SnakeGame/game.ts'

const start = updateGame(initialGame(), { type: 'start' })
const step = (overrides: Partial<Game>) => updateGame({ ...start, ...overrides }, { type: 'step', random: 0 })
assert.equal(step({ body: [size - 1] }).body[0], 0)
assert.equal(step({ body: [0], turn: 'up' }).body[0], size * (size - 1))
assert.equal(updateGame(start, { type: 'turn', direction: 'left' }).turn, 'right')
const food = start.body[0] + 1
const sweet = step({ chocolate: food })
assert.equal(sweet.score, 10)
assert.equal(sweet.body.length, start.body.length + 1)
assert.ok(!sweet.body.includes(sweet.chocolate) && sweet.chocolate !== sweet.soap)
const bitter = step({ soap: food })
assert.equal(bitter.score, -10)
assert.equal(bitter.body.length, sweet.body.length)
const milestone = step({ chocolate: food, score: 90 })
assert.equal(milestone.status, 'playing')
assert.equal(milestone.score, 100)
assert.notEqual(milestone.chocolate, food)
assert.equal(step({ ...milestone, chocolate: food + 1 }).score, 110)
assert.equal(step({ body: [1, 2, 3] }).status, 'lost')
assert.equal(step({ body: [1, 13, 14, 2] }).status, 'playing')
let ticking = start
for (const seconds of [4, 3, 2, 1]) {
  ticking = updateGame(ticking, { type: 'tickSoap', random: 0.3 })
  assert.equal(ticking.soapSeconds, seconds)
  assert.equal(ticking.soap, start.soap)
}
assert.equal(step({ soap: food, soapSeconds: 2 }).soapSeconds, 5)
const moved = updateGame(ticking, { type: 'tickSoap', random: 0.3 })
assert.equal(moved.soapSeconds, 5)
assert.ok(![...start.body, start.soap, start.chocolate].includes(moved.soap))
assert.equal(moved.chocolate, start.chocolate)
