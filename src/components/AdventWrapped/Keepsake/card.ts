import { calendarTitle, calendarYear, decemberDate, firstDate } from '../../../calendar/dates'
import { album, type Personal } from '../album'

const cream = '#fff2d6'
const wine = '#831e34'
const gold = '#edc57d'
const fir = '#0c4036'

export async function makeCard({ awards, winner }: Pick<Personal, 'awards' | 'winner'>) {
  const images = await Promise.all(album.map(async game => {
    const image = new Image()
    image.src = game.src
    await image.decode()
    return image
  }))
  const canvas = document.createElement('canvas')
  canvas.width = 1200
  canvas.height = 1800
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas unavailable')
  ctx.textAlign = 'center'
  const text = (value: string, x: number, y: number, font: string, color: string, maxWidth = 1000) => {
    ctx.fillStyle = color
    ctx.font = font
    ctx.fillText(value, x, y, maxWidth)
  }
  ctx.fillStyle = fir
  ctx.fillRect(0,0,1200,1800)
  ctx.strokeStyle = gold
  ctx.lineWidth = 3
  ctx.strokeRect(25,25,1150,1750)
  ctx.lineWidth = 1
  ctx.strokeRect(34,34,1132,1732)
  for (const x of [0,1200]) {
    ctx.save()
    ctx.translate(x,0)
    if (x) ctx.scale(-1,1)
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(50,50)
    ctx.quadraticCurveTo(100,135,210,157)
    for (let i=0;i<10;i++) {
      const t = i/10
      const u = 50 + 100*t + 60*t*t
      const v = 50 + 170*t - 63*t*t
      ctx.moveTo(u-5,v+36)
      ctx.lineTo(u,v)
      ctx.lineTo(u+45,v-4)
    }
    ctx.stroke()
    ctx.fillStyle = '#d65956'
    for (const [a,b] of [[122,75],[147,71],[138,95]]) {
      ctx.beginPath()
      ctx.arc(a,b,11,0,Math.PI*2)
      ctx.fill()
    }
    ctx.restore()
  }
  text('✦   ' + firstDate + '–' + decemberDate(album.length) + ' ДЕКАБРЯ  ·  ' + calendarYear + '   ✦',600,94,'600 29px system-ui',gold)
  text(calendarTitle,600,183,'italic 82px Georgia, serif',cream)

  album.forEach((game, i) => {
    const x = 68 + (i%3)*362
    const y = 235 + Math.floor(i/3)*263
    const award = awards.find(entry => entry.game.id === game.id)
    const favorite = game.id === winner?.id
    ctx.save()
    ctx.translate(x+170,y+122)
    ctx.rotate((i%3 - 1) * (i%2 ? -.018 : .018))
    ctx.fillStyle = favorite ? gold : cream
    ctx.fillRect(-170,-122,340,244)
    const image = images[i]
    const scale = Math.max(320/image.width, 151/image.height)
    const w = 320/scale
    const h = 151/scale
    ctx.drawImage(image,(image.width-w)/2,(image.height-h)/2,w,h,-160,-112,320,151)
    ctx.fillStyle = wine
    ctx.beginPath()
    ctx.arc(-136,-88,20,0,Math.PI*2)
    ctx.fill()
    text(String(decemberDate(game.day)),-136,-80,'bold 21px system-ui',cream)
    text(game.name,0,award ? 73 : 90,'bold 27px Georgia, serif',wine,310)
    if (award) text(award.result ?? award.title,0,105,'500 22px system-ui',fir,310)
    ctx.restore()
  })

  text(winner ? '✦   ЛЮБИМАЯ ИГРА   ✦' : '✦   ВСЕ 15 ОКОШЕК   ✦',600,1600,'600 26px system-ui',gold)
  text(winner?.name ?? 'Твой декабрь',600,1665,'bold 50px Georgia, serif',cream)
  text('С любовью, Ваня  ♥',600,1730,'italic 36px Georgia, serif',gold)
  return new Promise<File>((resolve,reject) => {
    canvas.toBlob(blob => {
      if (blob) resolve(new File([blob], 'december-for-liza-2026.png', {type: blob.type}))
      else reject(new Error('PNG unavailable'))
    }, 'image/png')
  })
}
