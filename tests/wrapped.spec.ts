import { test, expect, type Page } from '@playwright/test'
import data from '../src/components/AdventWrapped/wrapped-data.json' with { type: 'json' }
import { story } from '../src/components/AdventWrapped/story'

async function show(page: Page, id: typeof story[number]['id']) {
  await page.locator('main[data-scene]').waitFor()
  const index = story.findIndex(scene => scene.id === id)
  const fromEnd = index > story.length / 2
  await page.keyboard.press(fromEnd ? 'End' : 'Home')
  for (let i=0; i<(fromEnd ? story.length - 1 - index : index); i++) {
    await page.keyboard.press(fromEnd ? 'ArrowLeft' : 'ArrowRight')
  }
  await expect(page.locator(`[data-scene="${id}"]`)).toBeVisible()
}

async function open(page: Page, role = 'admin') {
  await page.goto(`?password=test-${role}&day=15#wrapped`)
  await page.getByText('К календарю').click()
}

test('итоги требуют полный альбом даже по прямой ссылке, просмотр не меняет прогресс', async ({page}) => {
  await open(page, 'user')
  const cover = page.locator('[data-scene=cover]')
  const entry = page.getByRole('button', {name:'✦ Итоги'})
  await expect(entry).toHaveCount(0)
  await expect(cover).toHaveCount(0)
  await page.evaluate(() => {
    for(let i=1;i<16;i++) localStorage.setItem('advent-preview-day-'+i,'won')
  })
  await page.goto('?day=14#wrapped')
  await expect(page.getByRole('button', {name:'Список дней'})).toBeVisible()
  await expect(cover).toHaveCount(0)
  await page.goto('?day=15')
  const progress = await page.evaluate(() => JSON.stringify(localStorage))
  await entry.click()
  await expect(cover).toBeVisible()
  await page.keyboard.press('Escape')
  await page.getByRole('button',{name:'Коллекция открыток'}).click()
  await page.getByRole('button',{name:/Advent Wrapped/}).click()
  await expect(cover).toBeVisible()
  await page.getByRole('button',{name:'Закрыть итоги'}).click()
  await expect(page).toHaveURL(/#collection$/)
  expect(await page.evaluate(() => JSON.stringify(localStorage))).toBe(progress)
})

test('иллюстрации и текст всех сцен помещаются, управление вручную при уменьшении движения', async ({page}) => {
  test.setTimeout(120000)
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await open(page)
  const frames = process.env.WRAPPED_SHOTS
  const sizes = frames ? [[390,844],[1440,900],[320,568],[844,390],[768,1024],[667,375],[1024,768]] : [[390,844],[1280,800]]
  const spills = []
  for (const [width,height] of sizes) {
    await page.setViewportSize({width,height})
    await page.keyboard.press('Home')
    for (const {id} of story) {
      const scene = page.locator(`[data-scene="${id}"]`)
      await expect(scene).toBeVisible()
      await expect(page.getByRole('button',{name:'Пауза'})).toHaveCount(0)
      if (id==='keepsake') await expect(scene.getByRole('link',{name:'Скачать PNG'})).toBeVisible()
      const result = await scene.evaluate(async (el) => {
        await Promise.all([...el.querySelectorAll('img')].map(img => img.decode()))
        const text = el.querySelector('h1')!.parentElement!.getBoundingClientRect()
        const bad = [...el.querySelectorAll('img, h1, p, button, time, a')].filter(child => {
          if (child.closest('dialog')) return false
          const box = child.getBoundingClientRect()
          return box.top < -1 || box.bottom>innerHeight+1 || box.left<0 || box.right>innerWidth ||
            (child.tagName==='IMG' && box.left<text.right && box.right>text.left && box.top<text.bottom && box.bottom>text.top)
        }).map(el => el.tagName + (el.getAttribute('alt') ?? ''))
        return { x: el.scrollWidth-el.clientWidth, y: el.scrollHeight-el.clientHeight, bad }
      })
      if (result.x>1 || result.y>1 || result.bad.length) spills.push({width,id,...result})
      if (frames && [390,1440,320,667].includes(width)) await page.screenshot({path:`research/screens/${width}-${id}.jpg`,quality:88})
      await page.keyboard.press('ArrowRight')
    }
  }
  expect(errors).toEqual([])
  expect(spills).toEqual([])
})

test('листание, альбом, сравнение эскизов, пауза, автопереход и повтор', async ({page}) => {
  await open(page)
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.getByRole('button',{name:'Включить звук'}).click()
  await page.getByRole('button',{name:'Выключить звук'}).click()
  await page.getByRole('button',{name:'Развернуть историю'}).click()
  await page.getByRole('button',{name:'Пауза'}).click()
  await page.mouse.move(301,371)
  await page.mouse.down()
  await page.mouse.move(60,370,{steps:5})
  await page.mouse.up()
  await page.getByRole('button',{name:'Котопад'}).click()
  await expect(page.getByText('№14 · Котопад')).toBeVisible()
  await page.getByRole('button',{name:'Назад'}).click()
  await expect(page.locator('[data-scene=idea]')).toBeVisible()
  await page.getByRole('button',{name:'Продолжить'}).click()
  await expect(page.locator('[data-scene=album]')).toBeVisible({timeout:15000})
  await page.keyboard.press('Space')
  for (let i=2;i<story.findIndex(s=>s.id==='pirates');i++) await page.keyboard.press('ArrowRight')
  const fills = page.locator('header [aria-hidden=true] > div > div')
  expect(await fills.evaluateAll(nodes => nodes.slice(0, 11).map(node => (node as HTMLElement).style.transform))).toEqual(Array(11).fill('scaleX(1)'))
  await page.getByText(/Сделать помилее/).click()
  await expect(page.getByText(/Вернуть бандитов/)).toBeVisible()
  await page.getByRole('button',{name:'Сначала'}).click()
  await expect(page.locator('[data-scene=cover]')).toBeVisible()
  expect(data.heat.reduce((a,b)=>a+b)).toBe(data.commits)
})

test('талон на публикацию показывает ожидание и ставит историю на паузу при раскрытии', async ({page}) => {
  await open(page)
  await page.emulateMedia({reducedMotion:'no-preference'})
  await page.locator('[data-scene=cover]').waitFor()
  await show(page, 'deploy')
  const scene = page.locator('[data-scene=deploy]')
  await expect(scene.locator('time')).toHaveText('1:07:31')
  await scene.getByText('Чем всё кончилось?').click()
  await expect(page.getByRole('button',{name:'Продолжить'})).toBeVisible()
  await expect(scene.getByText('Доставлено ♥')).toBeVisible()
  if (process.env.WRAPPED_SHOTS) await page.screenshot({path:'research/screens/delivered.png'})
  await scene.getByText('Вернуть талон').click()
  await expect(scene.locator('time')).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('[data-scene=awards]')).toBeVisible()
})

test('фильм загружается по жесту, при ошибке остаётся доступен финал', async ({page}) => {
  let loaded = 0
  page.on('request', r => { if (r.url().includes('star.mp4')) loaded++ })
  await open(page)
  await page.locator('[data-scene=cover]').waitFor()
  await page.keyboard.press('End')
  const play = page.getByRole('button',{name:'Смотреть финал'})
  await expect(play).toBeVisible()
  expect(loaded).toBe(0)
  await play.click()
  const video = page.locator('video')
  await expect.poll(()=>video.evaluate(v=>v.muted && v.currentTime>0)).toBe(true)
  await page.keyboard.press('Escape')
  await expect(video).toBeHidden()
  await expect(page.locator('[data-scene=film]')).toBeVisible()
  await page.keyboard.press('ArrowLeft')
  await page.route('**/outro/star.mp4', r=>r.abort())
  await page.keyboard.press('End')
  await play.click()
  await page.getByRole('button',{name:'Вернуться к итогам'}).click()
  await expect(play).toBeVisible()
})

test('сервер разработки не раздаёт материалы исследования', async ({ request }) => {
  for (const file of ['research/metrics.json','wrapped/advent_chatgpt_reconstruction_2026.json']) {
    const response = await request.get(file, { headers: { Accept: 'application/json' } })
    expect([403, 404]).toContain(response.status())
  }
})

test('обе загадки раскрывают ответы, черновики замыкаются', async ({page}) => {
  await open(page)
  await show(page,'album')
  await page.getByRole('button',{name:'Вперёд'}).click()
  await expect(page.locator('[data-scene=heat]')).toBeVisible()
  await show(page,'guess-pages')
  await page.getByRole('button',{name:'42',exact:true}).click()
  await expect(page.getByText('А вот и ответ — 210!')).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('[data-count]')).toHaveText('210')
  await show(page,'guess-map')
  await page.getByRole('button',{name:String(data.squares),exact:true}).click()
  await expect(page.getByText(/Точно!/)).toBeVisible()
  await show(page,'drafts')
  const draft = page.getByRole('button',{name:/Листать/})
  await draft.click()
  await expect(page.getByText(/Найди отличия/)).toBeVisible()
  await draft.click()
  await expect(page.getByAltText('Первый Kinder Pingui')).toBeVisible()
  await draft.click()
  await expect(page.getByAltText(/Снегирь/)).toBeVisible()
})

test('награды, выбор игры и сохранение личной открытки сохраняют победы и рекорды', async ({page}) => {
  await page.addInitScript(() => {
    for(let i=1;i<=15;i++) localStorage.setItem('advent-preview-day-'+i,'won')
    const sample = {work:11,'memory-tiles':731,'memory-tiles-admin':51,perfume:9,food:260,dreams:430,
      fifteen:115,cities:10,books:31,photo:17,chandelier:162,melody:18,catfall:2600}
    for(const [id,value] of Object.entries(sample)) localStorage.setItem('advent-record-'+id,String(value))
  })
  await open(page,'user')
  const progress = () => page.evaluate(() => JSON.stringify(Object.entries(localStorage).filter(([k])=>!k.startsWith('advent-wrapped'))))
  const before = await progress()
  await page.setViewportSize({width:320,height:568})
  await show(page,'awards')
  await expect(page.getByText('Очки · 100')).toBeVisible()
  const next = page.getByRole('button',{name:'Следующая награда'})
  for(let i=0;i<15;i++) {
    await expect(page.getByText(`${i+1} / 15`,{exact:true})).toBeVisible()
    if(i===2) await expect(page.getByText('Время · 1:13,1')).toBeVisible()
    if (i===11 || i===14) {
      const award = page.locator('.awards [aria-live]')
      await expect(award.locator('strong')).toHaveText(i===11 ? 'Фея подоконника' : 'Главная по гирляндам')
      await expect(award.locator('span')).toHaveText(i===11 ? 'Зелёный уголок' : 'Наряди ёлку')
      await expect(award).not.toContainText(/\d/)
      if (process.env.WRAPPED_SHOTS) await page.screenshot({path:`research/screens/medal-${i+1}.png`})
    }
    if(i===13 && process.env.WRAPPED_SHOTS) await page.screenshot({path:'research/screens/medal.png'})
    expect(await page.locator('main').evaluate(el=>el.scrollHeight-el.clientHeight)).toBeLessThanOrEqual(1)
    await next.click()
  }
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('article button')).toHaveCount(15)
  await page.getByRole('button',{name:'Котопад'}).click()
  await expect(page.getByRole('img',{name:'Золотой кубок'})).toBeVisible()
  if (process.env.WRAPPED_SHOTS) await page.screenshot({path:'research/screens/winner.png'})
  await page.keyboard.press('ArrowRight')
  const card = page.getByRole('link',{name:'Скачать PNG'})
  const readPng = () => card.evaluate(async link => {
    const bytes = await (await fetch(link.href)).arrayBuffer()
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)))
  })
  const first = await readPng()
  await page.keyboard.press('ArrowLeft')
  await page.getByText('Выбрать другую').click()
  await page.getByRole('button',{name:'Неинтересный пересказ'}).click()
  await page.keyboard.press('ArrowRight')
  expect(await readPng()).not.toEqual(first)
  await page.getByRole('button',{name:'Увеличить открытку'}).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  const downloaded = page.waitForEvent('download')
  await card.click()
  const file = await downloaded
  expect(file.suggestedFilename()).toBe('december-for-liza-2026.png')
  const png = await file.createReadStream()
  const chunks = []
  for await (const chunk of png) chunks.push(chunk)
  const bytes = Buffer.concat(chunks)
  expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1200,1800])
  if (process.env.WRAPPED_SHOTS) await file.saveAs('research/screens/example-card.png')
  expect(await progress()).toBe(before)
  await page.reload()
  await page.locator('[data-scene=cover]').waitFor()
  await show(page,'favorite')
  await expect(page.locator('.trophy strong')).toHaveText('Неинтересный пересказ')
})

test('открытка без рекордов и голосования восстанавливается после ошибки и доступна без системного меню', async ({page}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator,'canShare',{value: undefined})
    const original = HTMLCanvasElement.prototype.toBlob
    HTMLCanvasElement.prototype.toBlob = function (callback) {
      HTMLCanvasElement.prototype.toBlob = original
      callback(null)
    }
  })
  await open(page)
  await show(page,'keepsake')
  await expect(page.getByText('Не удалось собрать открытку.')).toBeVisible()
  await page.getByText('Попробовать ещё раз').click()
  await expect(page.getByRole('link',{name:'Скачать PNG'})).toBeVisible()
  await expect(page.getByRole('button',{name:'Поделиться'})).toHaveCount(0)
  await show(page,'awards')
  await expect(page.getByText('1 / 15',{exact:true})).toBeVisible()
  await expect(page.locator('.awards [aria-live]')).not.toContainText(/\d/)
  await page.getByRole('button',{name:'Предыдущая награда'}).click()
  await expect(page.getByText('Главная по гирляндам')).toBeVisible()
  expect(await page.evaluate(()=>localStorage.getItem('advent-wrapped-favorite-admin'))).toBeNull()
})
