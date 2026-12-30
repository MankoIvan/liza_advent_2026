export type Ink = CanvasRenderingContext2D
export const { sin, cos, PI } = Math
export const unit = (t: number) => Math.min(1, Math.max(0, t))
export function ease(t: number, lo = 0, hi = 1) {
  const p = unit((t - lo) / (hi - lo))
  return p * p * (3 - 2 * p)
}
export const mix = (a: number, b: number, q: number) => a + (b - a) * q
export function hash(n: number) {
  const z = sin(n * 754.15 + 1.57) * 17477.65
  return z - Math.floor(z)
}
export function bloom(c: Ink, x: number, y: number, r: number, a: number, h = 1, color = '#ffb939') {
  if (a <= 0) return
  c.save()
  c.translate(x, y)
  c.scale(1, h)
  c.globalCompositeOperation = 'screen'
  c.globalAlpha *= unit(a)
  const fill = c.createRadialGradient(0, 0, 0, 0, 0, r)
  fill.addColorStop(0, '#fff2b1')
  fill.addColorStop(0.28, color + '9c')
  fill.addColorStop(1, color + '00')
  c.fillStyle = fill
  c.fillRect(-r, -r, r * 2, r * 2)
  c.restore()
}
export function sparkle(c: Ink, x: number, y: number, r: number) {
  c.save()
  c.translate(x, y)
  c.scale(r * 0.7, r)
  c.fillStyle = '#fffbda'
  for (let i = 0; i < 4; i++) {
    c.rotate(PI / 2)
    c.beginPath()
    c.moveTo(-0.18, 0)
    c.quadraticCurveTo(-0.04, -0.05, 0, -1)
    c.quadraticCurveTo(0.04, -0.05, 0.18, 0)
    c.fill()
  }
  c.restore()
}
export function steam(c: Ink, x: number, y: number, t: number, size: number) {
  c.save()
  c.translate(x, y)
  c.scale(size, size)
  c.globalCompositeOperation = 'screen'
  c.filter = 'blur(6px)'
  for (let j = 0; j < 2; j++) {
    const g = c.createLinearGradient(0, 0, 0, -260)
    g.addColorStop(0, '#fff4d500')
    g.addColorStop(0.24, '#fff4d561')
    g.addColorStop(0.66, '#fff4d530')
    g.addColorStop(1, '#fff4d500')
    c.strokeStyle = g
    c.lineWidth = j ? 12 : 19
    c.beginPath()
    for (let i = 0; i <= 260; i += 4)
      c.lineTo((j ? 18 : -18) + sin(i * 0.028 + t * 0.066 + j * 2) * (9 + i * 0.12) + i * 0.09, -i)
    c.stroke()
  }
  c.restore()
}
export function snow(c: Ink, t: number, aperture?: string) {
  c.save()
  if (aperture) c.clip(new Path2D(aperture))
  for (let i = 0; i < (aperture ? 150 : 300); i++) {
    const d = hash(i + 1) ** 3
    const x = ((hash(3 * i + 5) * 1200 + t * (0.24 + d * 1.8)) % 1200) - 50 + sin(t * 0.026 + i) * 14
    const y = ((hash(7 * i + 15) * 2050 + t * (1.3 + d * 6.6)) % 2050) - 65
    if (aperture && (i % 2 || x < 20 || x > 920)) continue
    if (d > 0.88 && !aperture) bloom(c, x, y, 19 * d, 0.86, 1, '#d7e8ff')
    else {
      c.globalAlpha = 0.71 - 0.17 * d
      c.fillStyle = '#e7f2ff'
      c.beginPath()
      c.arc(x, y, (1.4 + d * 4.6) * (aperture ? 0.72 : 1), 0, 2 * PI)
      c.fill()
    }
  }
  c.restore()
}
// Mask the firebox only. Hand-painted coals remain behind the grate.
export function flame(c: Ink, x: number, y: number, t: number, s: number) {
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  const pulse = 0.52 + 0.12 * cos(t * 0.62) + 0.15 * sin(t * 0.31) + 0.17 * sin(t * 0.145)
  bloom(c, 0, 0, 350, pulse * 0.48, 1.3, '#ff641c')
  c.globalCompositeOperation = 'screen'
  c.filter = 'blur(5px)'
  for (let i = -2; i <= 2; i++) {
    const h = 57 + 37 * sin(t * 0.24 + i) + 18 * sin(i * 7 - t * 0.45)
    const b = 13 * cos(t * 0.26 + i)
    c.save()
    c.translate(20 * i, 0)
    c.scale(0.7, h / 100)
    c.fillStyle = '#ffbe477d'
    c.beginPath()
    c.moveTo(0, 0)
    c.bezierCurveTo(-41, -29, 12 + b, -51, b - 4, -105)
    c.bezierCurveTo(32 + b, -68, 12, -50, 21, -36)
    c.quadraticCurveTo(32, 0, 0, 0)
    c.fill()
    c.restore()
  }
  c.restore()
}
