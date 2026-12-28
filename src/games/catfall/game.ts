export const names = [
  'Крошка',
  'Персик',
  'Уголёк',
  'Пятнышко',
  'Батон',
  'Булочка',
  'Пельмень',
  'Барон',
  'Его Величество',
]
export const radii = [14, 19, 24, 30, 37, 45, 55, 67, 82]
const points = [0, 2, 5, 10, 20, 40, 80, 160, 320]
export const width = 340,
  floor = 468,
  limit = 94,
  step = 1 / 120
const clamp = (x: number, r: number) => Math.max(r, Math.min(width - r, x))

export const mergeDelay = 0.28

export function cat(level: number, x: number, y: number) {
  return {
    level,
    x,
    y,
    r: radii[level],
    vx: 0,
    vy: 0,
    angle: 0,
    landed: false,
    squish: 0,
    spring: 0,
    axis: 0,
    merging: false,
  }
}
type Cat = ReturnType<typeof cat>

function compress(c: Cat, speed: number, axis: number) {
  if (speed < 85) return
  const impulse = Math.min(5.5, speed / 95)
  if (impulse <= c.spring) return
  c.axis = axis
  c.spring = impulse
}

export class Box {
  pairs: { a: Cat; b: Cat; remaining: number }[] = []
  cats: Cat[] = []
  effects: { x: number; y: number; age: number; text: string }[] = []
  current = 0
  next = 0
  aim = width / 2
  cooldown = 0
  danger = 0
  score = 0
  combo = 0
  highest = 0
  banner = 0
  goal: number
  constructor(easy: boolean) {
    this.goal = easy ? 4 : 6
  }

  move(x: number) {
    this.aim = clamp(x, radii[this.current])
  }
  drop() {
    if (this.cooldown > 0 || this.danger >= 3) return
    this.cats.push(cat(this.current, this.aim, 38))
    this.current = this.next
    // Merges unlock levels in order. Only the first four can enter the drop queue.
    this.next = Math.floor(Math.random() * Math.min(this.highest + 1, 4))
    this.move(this.aim)
    this.cooldown = 0.48
    this.combo = 0
  }

  merge(a: Cat, b: Cat) {
    const level = a.level + 1
    const c = cat(level, (a.x + b.x) / 2, (a.y + b.y) / 2)
    c.landed = true
    c.vy = -105
    c.angle = a.angle + Math.atan2(Math.sin(b.angle - a.angle), Math.cos(b.angle - a.angle)) / 2
    compress(c, 440, 0)
    this.cats = this.cats.filter((item) => item !== a && item !== b)
    this.cats.push(c)
    const reward = points[level] * ++this.combo
    this.score += reward
    if (level === this.goal && this.highest < level) this.banner = 1.8
    this.highest = Math.max(this.highest, level)
    this.effects.push({
      x: c.x,
      y: c.y,
      age: 0,
      text: this.combo > 1 ? '×' + this.combo + '  +' + reward : '+' + reward,
    })
  }

  tick() {
    this.cooldown -= step
    this.banner -= step
    this.effects = this.effects.filter((e) => (e.age += step) < 0.78)
    for (const c of this.cats) {
      // A damped spring compresses along the contact normal, independently of roll.
      c.spring -= (780 * c.squish + 18 * c.spring) * step
      c.squish += c.spring * step
      c.vy += 1060 * step
      c.vx *= 0.994
      c.x += c.vx * step
      c.y += c.vy * step
      if (Math.abs(c.vx) > 1) c.angle += (c.vx * step) / c.r
    }
    // A matched pair stays together until its own timer expires, even in a cascade.
    this.pairs = this.pairs.filter((pair) => {
      pair.remaining -= step
      if (pair.remaining > 0) return true
      this.merge(pair.a, pair.b)
      return false
    })
    for (let pass = 0; pass < 6; pass++) {
      for (const c of this.cats) {
        if (c.x < c.r || c.x > width - c.r) {
          c.x = clamp(c.x, c.r)
          if ((c.x === c.r && c.vx < 0) || (c.x === width - c.r && c.vx > 0)) {
            compress(c, Math.abs(c.vx), Math.PI / 2)
            c.vx *= -0.6
          }
        }
        if (c.y + c.r >= floor) {
          c.y = floor - c.r
          compress(c, c.vy, 0)
          c.vy = c.vy > 45 ? -c.vy * 0.46 : Math.min(0, c.vy)
          c.vx *= 0.93
          c.landed = true
        }
      }
      this.contacts()
      for (const { a, b, remaining } of this.pairs) {
        const dx = b.x - a.x,
          dy = b.y - a.y
        const d = Math.hypot(dx, dy)
        const target = (a.r + b.r) * (0.84 + (0.16 * remaining) / mergeDelay)
        if (d > target) {
          const pull = (d - target) / (2 * d)
          a.x += dx * pull
          a.y += dy * pull
          b.x -= dx * pull
          b.y -= dy * pull
        }
      }
    }
    this.danger = this.cats.some((c) => c.landed && c.y - c.r < limit) ? this.danger + step : 0
  }

  contacts() {
    for (let i = 0; i < this.cats.length; i++) {
      const a = this.cats[i]
      for (let j = i + 1; j < this.cats.length; j++) {
        const b = this.cats[j]
        const dx = b.x - a.x,
          dy = b.y - a.y,
          span = a.r + b.r
        if (dx * dx + dy * dy > span * span) continue
        if (a.level === b.level && a.level < radii.length - 1 && !a.merging && !b.merging) {
          a.merging = b.merging = true
          this.pairs.push({ a, b, remaining: mergeDelay })
          a.vx = b.vx = (a.vx + b.vx) / 2
          a.vy = b.vy = (a.vy + b.vy) / 2
          const axis = Math.atan2(-dx, dy)
          compress(a, 360, axis)
          compress(b, 360, axis)
        }
        if (a.merging && b.merging && this.pairs.some((pair) => pair.a === a && pair.b === b)) continue
        if (a.landed || b.landed) a.landed = b.landed = true
        const d = Math.hypot(dx, dy)
        const nx = d ? dx / d : 1,
          ny = d ? dy / d : 0
        const share = b.r ** 2 / (a.r ** 2 + b.r ** 2)
        const overlap = span - d
        a.x -= nx * overlap * share
        a.y -= ny * overlap * share
        b.x += nx * overlap * (1 - share)
        b.y += ny * overlap * (1 - share)
        const speed = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny
        if (speed <= 0) continue
        if (speed > 85) {
          const axis = Math.atan2(-dx, dy)
          compress(a, speed, axis)
          compress(b, speed, axis)
        }
        const impulse = speed * (speed > 55 ? 1.52 : 1)
        a.vx -= nx * impulse * share
        a.vy -= ny * impulse * share
        b.vx += nx * impulse * (1 - share)
        b.vy += ny * impulse * (1 - share)
      }
    }
  }
}
