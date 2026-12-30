import { type Ink, bloom, cos, ease, hash, sin, sparkle, unit } from './light'

// One continuous flight broken across four camera angles. Points are in the
// native 941×1672 art space. Delayed samples of the same path form the wake.
function position(art: string, t: number) {
  const s = unit(t)
  if (art === '03') return [479, 1004 - 60 * ease(s, 0.42, 1), 104, -0.26]
  if (art === '04') {
    const flight = unit((s - 0.58) / 0.42)
    return [
      462 + 61 * sin(s * 5) + 710 * flight ** 2,
      959 - 343 * ease(s, 0, 0.68) - 374 * flight ** 1.55,
      210 + 202 * ease(s, 0, 0.69) - 90 * flight,
      -0.29 + sin(s * 7) * 0.23 + flight * 0.71,
    ]
  }
  if (art === 'piano')
    return [-109 + 1166 * s, 932 + 166 * sin(s * 4.25) - 320 * s, 211 + 45 * sin(s * 4.2), 0.36 - 0.61 * s]
  if (art === 'mantel')
    return [-120 + 1198 * s, 841 - 505 * s + 87 * sin(5 * s), 200 - 30 * s, -0.22 + 0.55 * sin(s * 4)]
  const q = 1 - (1 - unit(s / 0.645)) ** 2
  return [
    -128 + 789 * q + 75 * sin(q * Math.PI),
    1007 - 635 * q - 295 * sin(q * Math.PI),
    201 - 18 * q,
    0.35 * (1 - q) - 0.32 * sin(q * 5) * (1 - q),
  ]
}
export function flight(c: Ink, art: string, u: number, star: HTMLImageElement) {
  const [x, y, size, angle] = position(art, u)
  const reveal = art === '03' ? ease(u, 0.47, 0.9) * 0.81 : art === '04' ? 0.77 + 0.23 * ease(u, 0, 0.13) : 1
  c.save()
  if (art === '03' || art === '04') {
    c.clip(
      new Path2D(
        art === '03'
          ? 'M0 0H941V942L573 948L480 988L360 944H0Z'
          : 'M0 0H941V838L735 804L588 933L505 952L441 990L365 946L181 860H0Z',
      ),
    )
  }
  c.globalAlpha = reveal
  if (art !== '03') {
    const stop = art === '05' ? 1 - ease(u, 0.62, 0.94) : 1
    for (let i = 0; i < 42; i++) {
      const age = (i + 1) / 43
      const [px, py] = position(art, u - age * (art === '04' ? 0.2 : 0.31))
      const w = (1 - age) * stop * ease(u, 0, 0.13)
      const X = px + (hash(i * 15) - 0.5) * (42 + age * 75),
        Y = py + age * 68 + 32 * sin(i * 6.82 + age)
      if (w < 0.05) continue
      bloom(c, X, Y, 7 + hash(i) * 9, 0.76 * w)
      if (i % 6 === 1) sparkle(c, X, Y, w * (7 + 5 * cos(31 * u + i)))
    }
  }
  bloom(c, x, y, size * 1.12, 0.45 + 0.09 * sin(u * 8))
  c.translate(x, y)
  c.rotate(angle)
  // Tilt about its raised central ridge. The hanging loop settles behind the fir tip.
  const stop = art === '05' ? 1 - ease(u, 0.35, 0.68) : 1
  c.scale(((1 - stop * 0.14 * (1 + sin(u * 7.5))) * size) / 1254, size / 1254)
  if (art === '05') {
    const top = 238 * ease(u, 0.46, 0.64)
    c.drawImage(star, 0, top, 1254, 1254 - top, -621, top - 730, 1254, 1254 - top)
  } else c.drawImage(star, -621, -730)
  sparkle(c, 0, 0, 36 + 79 * ease(sin(14 * u), 0.3, 1))
  c.restore()
}
