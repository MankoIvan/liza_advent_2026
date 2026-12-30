import { test, expect, type Page } from '@playwright/test'
import data from '../src/components/AdventWrapped/wrapped-data.json' with { type: 'json' }
import { story } from '../src/components/AdventWrapped/story'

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
      const result = await scene.evaluate(async (el) => {
        await Promise.all([...el.querySelectorAll('img')].map(img => img.decode()))
        const text = el.querySelector('h1')!.parentElement!.getBoundingClientRect()
        const bad = [...el.querySelectorAll('img, h1, p, button, time')].filter(child => {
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
