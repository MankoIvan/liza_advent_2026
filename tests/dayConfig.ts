import assert from 'node:assert/strict'
import { windowPositions } from '../src/calendar.ts'
import { dayConfig } from '../src/dayConfig.ts'
import { gameTitles } from '../src/games.ts'

assert.equal(Object.keys(dayConfig).length, windowPositions.length)
for (let day = 1; day <= windowPositions.length; day++) {
  const config = dayConfig[day]
  assert.ok(config)
  assert.ok(gameTitles[config.game])
  assert.ok(config.postcard.title && config.postcard.description)
}
