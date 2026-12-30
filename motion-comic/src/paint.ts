import board from './board.json'
import { bloom, flame, sin, ease, mix, steam, snow, sparkle, type Ink } from './light'
import { flight } from './star'
const tree = [
  [722, 554],
  [668, 582],
  [618, 613],
  [813, 660],
  [803, 725],
  [881, 763],
  [518, 790],
  [733, 787],
  [616, 858],
  [553, 902],
  [500, 936],
  [808, 921],
  [920, 957],
  [494, 1090],
  [565, 1115],
  [358, 1187],
  [693, 1205],
  [781, 1265],
  [301, 1304],
  [911, 1311],
  [807, 1442],
  [235, 1473],
  [877, 1493],
  [727, 1477],
  [410, 1516],
  [576, 1567],
  [287, 1614],
  [183, 1625],
]
const lamps: Record<string, number[][]> = {
  '01': [
    [54, 21],
    [128, 61],
    [160, 110],
    [243, 153],
    [314, 197],
    [373, 247],
    [901, 221],
    [875, 306],
    [843, 486],
    [895, 474],
    [900, 633],
    [741, 652],
  ],
  '03': [
    [48, 52],
    [121, 101],
    [197, 144],
    [257, 171],
    [833, 453],
    [925, 267],
    [901, 327],
    [844, 591],
  ],
  '05': tree,
  '06': [
    [51, 301],
    [109, 286],
    [105, 350],
    [166, 423],
    [232, 465],
    [30, 511],
    [246, 525],
    [287, 573],
    [155, 108],
    [212, 163],
  ],
  '08': [
    [46, 607],
    [101, 635],
    [160, 643],
    [200, 614],
    [798, 425],
    [768, 470],
    [859, 463],
    [812, 507],
    [733, 521],
    [778, 546],
    [887, 546],
    [797, 581],
    [841, 593],
    [894, 623],
    [723, 632],
    [842, 662],
    [737, 704],
    [896, 737],
    [834, 737],
    [686, 683],
    [646, 731],
  ],
}
function light(c: Ink, key: string, u: number, f: number) {
  const power = ease(u, 0.54, 0.88)
  if (key === '05') {
    c.fillStyle = 'rgba(15,9,38,' + 0.55 * (1 - power) + ')'
    c.fillRect(0, 0, 941, 1672)
  }
  for (const [i, [x, y]] of (lamps[key] || []).entries()) {
    const a = 0.43 + 0.14 * sin(i * 94 + f * 0.115) + 0.11 * sin(f * 0.086 + i * 0.81)
    const on = key === '05' ? ease(u, 0.48 + y / 5100, 0.57 + y / 5100) : 1
    if (on < 1) {
      c.fillStyle = 'rgba(70,34,16,' + 0.86 * (1 - on) + ')'
      c.beginPath()
      c.arc(x, y, 15, 0, Math.PI * 2)
      c.fill()
    }
    bloom(c, x, y, 55, on * a * 0.83)
  }
  switch (key) {
    case 'eve':
      bloom(c, 320, 1051, 320, 0.27 + 0.08 * sin(f * 0.29))
      bloom(c, 590, 848, 190, 0.22 + 0.07 * sin(f * 0.22))
      break
    case '01':
    case '03':
      snow(c, f, 'M615 244V134Q656 -32 847 18Q900 35 880 341L703 464L687 388Z')
      flame(c, 60, 596, f, 1.35)
      if (key === '03') {
        bloom(c, 474, 937, 491, ease(u) * 0.6)
        bloom(c, 483, 544, 340, ease(u) * 0.23, 1.4)
      }
      break
    case 'crack':
      bloom(c, 637, 708, 490, 0.52 * ease(u), 0.4)
      break
    case 'eyes':
      bloom(c, 392, 954, 150, 0.49 * ease(u))
      sparkle(c, 392, 954, 16 * sin(u * Math.PI))
      break
    case '04':
      flame(c, 36, 555, f, 0.69)
      bloom(c, 456, 946, 411, 0.33 * (1 - u))
      break
    case 'piano':
      bloom(c, 30 + 924 * u, 1050 + 260 * u, 290, 0.5, 0.75)
      break
    case 'mantel':
      flame(c, 720, 1657, f, 1.26)
      bloom(c, 420, 924, 243, 0.66 * sin(Math.PI * u))
      sparkle(c, 795, 773, 22 * ease(u, 0.43, 0.65) * (1 - ease(u, 0.65, 0.82)))
      break
    case '05':
      bloom(c, 661, 368, 388, 0.49 * ease(u, 0.5, 0.61) * (1 - ease(u, 0.64, 1)))
      break
    case 'cocoa':
      steam(c, 369, 646, f, 1.68)
      bloom(c, 400, 679, 116, 0.43 * (1 - u))
      break
    case '06':
      steam(c, 674, 686, f, 0.67)
      break
    case 'reply':
      flame(c, 65, 194, f, 0.79)
      break
    case '07':
      bloom(c, 300, 648, 664, 0.1 * ease(u))
      break
    case '08':
      snow(c, f, 'M396 650V468Q459 344 618 435V682L567 709L467 657Z')
      flame(c, 109, 907, f, 1.28)
      bloom(c, 812, 346, 146, 0.37 + 0.09 * sin(f * 0.097))
      sparkle(c, 812, 346, 7 + 14 * ease(sin(u * 14), 0.3, 1))
      steam(c, 565, 987, f, 0.54)
  }
}
// Depth changes only on the unoccupied strip of rug between the actors
// and the foreground. Books, cards and plate then move on one rigid plane.
function floor(c: Ink, img: HTMLImageElement, p: number) {
  const amount = (1 - p) * 0.052
  if (amount < 0.0005) return
  c.save()
  for (let top = 1306; top <= 1348; top += 2) {
    const z = 1 + amount * ease(top, 1306, 1348)
    c.save()
    c.beginPath()
    c.rect(0, top, 941, top === 1348 ? 340 : 2.1)
    c.clip()
    c.translate(470, 1348)
    c.scale(z, z)
    c.translate(-470, -1348)
    c.drawImage(img, 0, 0, 941, 1672)
    c.restore()
  }
  c.restore()
}
export function paint(
  c: Ink,
  f: number,
  i: number,
  img: HTMLImageElement,
  star: HTMLImageElement | null,
  letters: HTMLImageElement | null,
) {
  const { art, a, b, start } = board[i]
  const u = (f - start) / ((board[i + 1]?.start ?? 960) - start - 1)
  const p =
    art === '08'
      ? 1 - (1 - u) ** 2.7
      : art === '07'
        ? ease(u)
        : ['piano', 'mantel', '02'].includes(art)
          ? u
          : mix(ease(u), u, 0.39)
  const [z, x, y] = a.map((v, k) => mix(v, b[k], p))
  c.save()
  c.setTransform(1, 0, 0, 1, 0, 0)
  c.fillStyle = '#1f131f'
  c.fillRect(0, 0, 1080, 1920)
  c.translate(540 + x, 960 + y)
  c.scale((z * 1080) / 941, (z * 1920) / 1672)
  c.translate(-470.5, -836)
  const focus = art === 'eve' ? 5 * (1 - ease(u, 0, 0.4)) : art === 'cocoa' ? 3 * (1 - ease(u, 0, 0.27)) : 0
  c.save()
  if (focus > 0.1) c.filter = 'blur(' + focus + 'px)'
  c.drawImage(img, 0, 0, 941, 1672)
  c.restore()
  if (art === '08') floor(c, img, p)
  light(c, art, u, f)
  if (star) flight(c, art, u, star)
  c.restore()
  if (art === 'eve') snow(c, f)
  if (letters) {
    c.save()
    c.globalAlpha = ease(u, 0.127, 0.406)
    c.shadowColor = '#250d1a'
    c.shadowBlur = 15
    c.shadowOffsetY = 3
    c.drawImage(letters, 184, 86, 733, 305)
    c.restore()
  }
}
