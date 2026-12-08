import { test } from '@playwright/test'
import assert from 'node:assert/strict'
import { initialGame, updateGame, itemPoints, size } from '../src/games/snake/game.ts'
import { pose } from '../src/games/snake/motion'
import type { Game } from '../src/games/snake/game.ts'

test('snake', () => {
  const start = updateGame(initialGame(), { type: 'start' })
  const step = (overrides: Partial<Game>) => updateGame({ ...start, ...overrides }, { type: 'step', random: 0 })
  assert.equal(step({ body: [size - 1] }).body[0], 0)
  assert.equal(step({ body: [0], direction: 'up' }).body[0], size * (size - 1))
  assert.equal(updateGame(start, { type: 'turn', direction: 'left' }), start)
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
})

test('два поворота выполняются по очереди, лишние и обратные команды отбрасываются', () => {
  const start = updateGame(initialGame(), { type: 'start' })
  const up = updateGame(start, { type: 'turn', direction: 'up' })
  assert.equal(updateGame(up, { type: 'turn', direction: 'down' }), up)
  assert.equal(updateGame(up, { type: 'turn', direction: 'up' }), up)
  const left = updateGame(up, { type: 'turn', direction: 'left' })
  assert.equal(updateGame(left, { type: 'turn', direction: 'down' }), left)
  const corner = updateGame(left, { type: 'step', random: 0 })
  assert.equal(corner.direction, 'up')
  const after = updateGame(corner, { type: 'step', random: 0 })
  assert.equal(after.body[0], corner.body[0] - size)
  assert.equal(after.direction, 'left')
  const paused = updateGame(left, { type: 'pause' })
  assert.deepEqual(paused.turns, [])
  assert.equal(updateGame(paused, { type: 'step', random: 0 }), paused)
  assert.equal(updateGame(paused, { type: 'tickSoap', random: 0 }), paused)
  assert.deepEqual(updateGame(paused, { type: 'resume' }).body, left.body)
})

test('столкновение завершает попытку, а заполнение поля завершает партию отдельным финалом', () => {
  const start = updateGame(initialGame(), { type: 'start' })
  const hit = updateGame({ ...start, body: [1, 2, 3] }, { type: 'step', random: 0 })
  assert.equal(hit.status, 'lost')
  const body = Array.from({ length: size * size }, (_, i) => size * size - 1 - i).filter(cell => cell !== size - 1 && cell !== 0)
  const full = updateGame({ ...start, body, direction: 'down', chocolate: size - 1, soap: 0 }, { type: 'step', random: 0 })
  assert.equal(full.status, 'full')
  assert.equal(full.score, itemPoints)
})

test('при переходе через край обе половины движения остаются у границы', () => {
  const game = { ...initialGame(), body: [11, 10, 9] }
  const halfway = pose(game, .5)
  assert.equal(halfway.headX, 12)
  assert.ok(halfway.path.includes('M-0.5 0.5l0.5 0'))
  assert.ok(halfway.path.endsWith('l-0.5 0'))
  assert.ok(pose({ ...game, chocolate: 0 }, .5).path.endsWith('l-1 0'))
})
