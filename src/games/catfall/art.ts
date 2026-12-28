import { Box, floor, limit, radii, width } from './game'
import portraits from './assets/profiles.jpg'

// Body centres and radii on the 1670 × 941 dossier sheet, excluding ears and crown.
const frames = [
  [420, 166, 102],
  [968, 167, 103],
  [1521, 167, 103],
  [418, 461, 104],
  [967, 462, 104],
  [1521, 464, 105],
  [415, 777, 107],
  [967, 777, 109],
  [1520, 777, 105],
] as const

function sprite(sheet: HTMLImageElement, [cx, cy, radius]: (typeof frames)[number]) {
  const face = document.createElement('canvas')
  const size = 272
  face.width = face.height = size
  const ctx = face.getContext('2d')!
  ctx.drawImage(sheet, cx - size / 2, cy - size / 2, size, size, 0, 0, size, size)

  // Clear only the paper connected to the outside of the ink outline.
  // Light areas inside the outline (especially white fur) must remain opaque.
  const pixels = ctx.getImageData(0, 0, size, size)
  const data = pixels.data
  const queue: number[] = []
  function visit(i: number) {
    if (!data[i + 3] || data[i + 1] < 130) return
    data[i + 3] = 0
    queue.push(i)
  }
  visit(0)
  for (const i of queue) {
    visit(i - 4)
    visit(i + 4)
    visit(i - size * 4)
    visit(i + size * 4)
  }
  ctx.putImageData(pixels, 0, 0)
  return { face, scale: size / (2 * radius) }
}

async function loadSprites() {
  const sheet = new Image()
  sheet.src = portraits
  await sheet.decode()
  const faces = frames.map((frame) => sprite(sheet, frame))
  return { faces, icons: faces.map(({ face }) => face.toDataURL('image/webp', 0.9)) }
}

export const sprites = loadSprites()

export function paint(
  p: CanvasRenderingContext2D,
  b: Box,
  reduced: boolean,
  faces: ReturnType<typeof sprite>[],
) {
  p.setTransform(p.canvas.width / width, 0, 0, p.canvas.height / floor, 0, 0)
  p.clearRect(0, 0, width, floor)
  p.setLineDash([6, 6])
  p.strokeStyle = b.danger ? '#cb3034' : '#bc564b99'
  p.lineWidth = b.danger ? 3 : 1.6
  p.beginPath()
  p.moveTo(0, limit)
  p.lineTo(width, limit)
  p.stroke()
  p.setLineDash([])
  function draw(n: number, x: number, y: number, angle = 0, squish = 0, axis = 0) {
    p.save()
    p.translate(x, y)
    const r = radii[n] * faces[n].scale
    if (!reduced) {
      p.rotate(axis)
      p.scale(1 + squish, 1 / (1 + squish))
      p.rotate(angle - axis)
    }
    p.drawImage(faces[n].face, -r, -r, r * 2, r * 2)
    p.restore()
  }
  if (b.cooldown <= 0) {
    p.strokeStyle = '#744b3870'
    p.lineWidth = 2
    p.setLineDash([2, 6])
    p.beginPath()
    p.moveTo(b.aim, 38)
    p.lineTo(b.aim, floor)
    p.stroke()
    p.setLineDash([])
    draw(b.current, b.aim, 38)
  }
  for (const c of b.cats) draw(c.level, c.x, c.y, c.angle, c.squish, c.axis)
  p.textAlign = 'center'
  for (const e of b.effects) {
    p.globalAlpha = Math.min(1, (0.78 - e.age) * 4)
    const y = e.y - 32 - (reduced ? 0 : e.age * 99),
      x = Math.max(42, Math.min(298, e.x))
    p.font = 'bold 20px system-ui'
    p.lineWidth = 5
    p.strokeStyle = '#fff7e3'
    p.strokeText(e.text, x, y)
    p.fillStyle = '#aa392e'
    p.fillText(e.text, x, y)
    p.globalAlpha = 1
  }
  if (b.danger || b.banner > 0) {
    p.fillStyle = b.danger ? '#a73735' : '#18554a'
    p.beginPath()
    p.roundRect(56, 58, 228, 32, 16)
    p.fill()
    p.fillStyle = 'white'
    p.font = 'bold 15px system-ui'
    p.fillText(b.danger ? 'Тесновато!  ' + Math.ceil(3 - b.danger) : 'Цель достигнута!  ♥', 170, 80)
  }
}
