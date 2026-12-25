import { test, expect } from '@playwright/test'
import type { Page } from '@playwright/test'
import { decemberDate } from '../src/calendar/dates'
import { dayNumbers, days } from '../src/calendar/days'
import { games } from '../src/games/registry'

async function enter(page: Page, role: 'admin' | 'user', hash: string, day = 3) {
  await page.goto(`?password=test-${role}&day=${day}${hash}`)
  await page.getByRole('button', { name: 'К календарю' }).click()
}

test('выход из списка сбрасывает сессию и позволяет войти с другим паролем', async ({ page }) => {
  await enter(page, 'admin', '#list')
  await expect(page.getByRole('button', { name: 'Открытка, день 15' })).toBeEnabled()
  await page.evaluate(() => localStorage.setItem('advent-preview-day-1', 'won'))

  await page.getByRole('button', { name: 'Выйти', exact: true }).click()
  const password = page.getByLabel('Пароль')
  await expect(password).toHaveAttribute('inputmode', 'numeric')
  await expect(password).toBeVisible()
  await expect(password).toHaveValue('')
  await page.reload()
  await password.fill('test-user')
  await page.getByRole('button', { name: 'Открыть конверт' }).click()

  await expect(page.getByRole('heading', { name: 'Дни календаря' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Открытка, день 15' })).toBeDisabled()
  await expect(page.getByRole('button', { name: 'Открытка, день 1', exact: true })).toBeEnabled()
})

test('каталог открывает нужную игру, админ смотрит открытку и возвращается в список', async ({ page }) => {
  await enter(page, 'admin', '#list')
  await page.getByRole('button', { name: 'Играть, день 1', exact: true }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await expect(page.getByRole('heading', { name: 'Змейка' })).toBeVisible()
  await page.getByRole('button', { name: 'Открыть открытку' }).click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('button', { name: 'Закрыть' }).click()
  await expect(page).toHaveURL(/#game-1$/)
  await page.getByRole('button', { name: 'К списку дней' }).click()
  await expect(page).toHaveURL(/#list$/)
  expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-1'))).toBeNull()
  await page.getByRole('button', { name: 'Играть, день 2', exact: true }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await expect(page.getByRole('heading', { name: games.work.title })).toBeVisible()
})

test('администратор видит иконки игр до победы в обоих видах календаря', async ({ page }) => {
  await enter(page, 'admin', '')
  const room = page.getByRole('region', { name: 'Адвент-календарь в гостиной' })
  for (const day of dayNumbers) {
    const game = days[day].game
    if (game === 'unavailable') continue
    const window = room.getByRole('button', { name: `${decemberDate(day)} декабря` })
    await expect(window.locator('svg path')).toHaveAttribute('d', games[game].icon)
  }
  await page.getByRole('button', { name: 'Список дней' }).click()
  for (const day of dayNumbers) {
    const game = days[day].game
    const action = game === 'unavailable' ? 'Игра пока недоступна' : 'Играть'
    const play = page.getByRole('button', { name: `${action}, день ${day}`, exact: true })
    if (game === 'unavailable') {
      await expect(play).toBeDisabled()
      await expect(play.locator('svg path')).toHaveAttribute('d', /^M8 7h8q4 0 5 5/)
    } else {
      await expect(play.locator('svg path')).toHaveAttribute('d', games[game].icon)
    }
  }
})

test('Лиза видит иконки пройденных игр в списке и гостиной', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('advent-preview-day-1', 'won')
    localStorage.setItem('advent-preview-day-3', 'won')
  })
  await enter(page, 'user', '#list')
  const row = (day: number) => page.getByRole('listitem').filter({ has: page.getByText(`День ${day}`, { exact: true }) })
  for (const day of [1, 3]) {
    await expect(row(day)).toHaveCSS('background-color', 'rgb(50, 67, 51)')
  }
  await expect(row(3)).toHaveAttribute('aria-current', 'date')
  await expect(row(2)).toHaveCSS('background-color', 'rgba(16, 14, 12, 0.66)')
  await expect(page.getByText(/^(Не )?пройден$/i)).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'Играть ещё в «Змейка», день 1', exact: true }).locator('svg path')).toHaveAttribute('d', games.snake.icon)
  await expect(page.getByRole('button', { name: 'Играть, день 2', exact: true }).locator('svg path')).toHaveAttribute('d', /^M8 7h8q4 0 5 5/)
  await expect(page.getByRole('button', { name: 'Игра пока недоступна, день 15', exact: true }).locator('svg path')).toHaveAttribute('d', /^M8 7h8q4 0 5 5/)
  await page.getByRole('button', { name: 'В гостиную' }).click()
  const day = page.getByRole('button', { name: '17 декабря, игра пройдена' })
  await expect(day.locator('svg path')).toHaveAttribute('d', games.snake.icon)
  await expect(page.getByRole('button', { name: '18 декабря, играть' }).locator('svg')).toHaveCount(0)
  await day.locator('svg').click()
  await expect(page).toHaveURL(/#day-1$/)
})

test('до победы в превью доступны игра и заблокированная открытка', async ({ page }) => {
  await enter(page, 'user', '#day-1')
  const preview = page.getByRole('dialog')
  const postcard = page.getByRole('button', { name: 'Открыть открытку' })
  await expect(postcard).toBeDisabled()
  const lock = await postcard.locator('img').getAttribute('src')
  expect(lock).toBeTruthy()
  await preview.getByRole('button', { name: 'Играть', exact: true }).click()
  await page.getByRole('button', { name: 'Понятно' }).click()
  await expect(postcard).toBeDisabled()
  await expect(postcard.locator('img')).toBeVisible()
  await expect(postcard.locator('img')).toHaveAttribute('src', lock!)
})

test('старая локальная победа сразу открывает открытку внутри повторной игры', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('advent-preview-day-2', 'won'))
  await enter(page, 'user', '#game-2')
  await page.getByRole('button', { name: 'Открыть открытку' }).click()
  await expect(page).toHaveURL(/#postcard-2$/)
  const dialog = page.getByRole('dialog', { name: games.work.title })
  await expect(dialog.getByText(games.work.outro)).toBeVisible()
  const hint = dialog.getByText('Твой подарок надёжно спрятан в медвежьей берлоге.')
  const spoiler = dialog.getByRole('button', { name: 'Показать подсказку к подарку' })
  await expect(hint).toBeHidden()
  await expect(spoiler).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
  await expect(spoiler).toHaveCSS('animation-name', 'none')
  await expect(spoiler).toHaveCSS('transition-duration', '0s')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(spoiler).not.toHaveCSS('animation-name', 'none')
  await expect(spoiler).toHaveCSS('transition-property', 'opacity, visibility')
  await spoiler.click()
  await expect(hint).toBeVisible()
  await expect(hint).toHaveCSS('opacity', '1')
  await expect(hint).toBeFocused()
  await dialog.getByRole('button', { name: 'К игре' }).click()
  await page.getByRole('button', { name: 'Открыть открытку' }).click()
  await expect(spoiler).toBeVisible()
  await expect(hint).toBeHidden()
})

test('победа в браузере не открывает будущий день раньше даты', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('advent-preview-day-4', 'won'))
  await enter(page, 'user', '#list')
  const postcard = page.getByRole('button', { name: 'Открытка, день 4', exact: true })
  await expect(postcard).toBeDisabled()
  await expect(page.getByRole('listitem').filter({ has: postcard })).toHaveCSS('background-color', 'rgba(52, 54, 49, 0.93)')
  await expect(page.locator('li[aria-current="date"]')).toHaveCSS('background-color', 'rgb(120, 47, 41)')
})

test('победа в парах открывает открытку и сохраняет рекорд между партиями без хранилища', async ({ page }) => {
  await page.addInitScript(() => {
    Math.random = () => 0.9999
    Object.defineProperty(window, 'localStorage', { get() { throw Error('Хранилище отключено') } })
  })
  await enter(page, 'user', '#game-3', 3)
  await page.getByRole('button', { name: 'Понятно' }).click()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const postcard = page.getByRole('button', { name: 'Открыть открытку' })
  await expect(postcard).toBeDisabled()
  await page.getByRole('button', { name: 'Начать игру' }).click()
  await expect(postcard).toHaveCount(0)
  await expect(page.getByRole('button', { name: /^Открыть карточку/ })).toHaveCount(24)
  const pictures = page.locator('button[data-open] img')
  await expect.poll(() => pictures.evaluateAll(images => new Set(images
    .filter(image => image instanceof HTMLImageElement && image.naturalWidth > 0 && image.naturalWidth === image.naturalHeight)
    .map(image => (image as HTMLImageElement).currentSrc)).size)).toBe(12)
  await expect(page.getByText('Время', { exact: true }).locator('+ dd')).toHaveText(/^\d+:\d{2}$/)
  const firstTile = page.locator('button[data-open]').first()
  await expect(firstTile.locator('span')).toHaveCSS('transition-property', 'transform')
  await firstTile.click()
  await page.getByRole('button', { name: 'Открыть карточку 2', exact: true }).click()
  await expect(firstTile).toHaveAttribute('data-open', 'false')
  for (let index = 1; index <= 12; index++) {
    for (const card of [index, index + 12]) {
      await page.getByRole('button', { name: `Открыть карточку ${card}`, exact: true }).click()
    }
  }
  await expect(firstTile).not.toHaveCSS('animation-name', 'none')
  await expect(page.getByRole('heading', { name: 'Ты победила!' })).toBeVisible()
  await expect(page.getByText(/^Твоё время —/)).toHaveText(/^Твоё время — \d+:\d{2}$/)
  await postcard.click()
  await expect(page.getByRole('dialog').getByRole('button', { name: 'В гостиную' })).toBeVisible()
  await page.getByRole('button', { name: 'К игре' }).click()
  await expect(page.getByRole('button', { name: 'Сыграть ещё' })).toBeVisible()
  await expect(postcard).toBeVisible()
  await expect(page.locator('dt').filter({ hasText: 'Рекорд' }).locator('+ dd')).toHaveText(/\d+:\d\d,\d/)
})

test('старая победа в змейке без записи рекорда сохраняет достигнутую цель', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('advent-preview-day-1', 'won'))
  await enter(page, 'user', '#game-1')
  await expect(page.getByText('Рекорд', { exact: true }).locator('+ dd')).toHaveText('100')
  await expect(page.getByRole('button', { name: 'Открыть открытку' })).toBeVisible()
})

test('приветствие, карточка Змейки и её открытка показывают разные иллюстрации', async ({ page }) => {
  await page.goto('?password=test-admin#day-1')
  const sources = new Set<string | null>()
  for (const [name, action] of [
    [/За ноутбуком/, 'К календарю'],
    [/Лиза пробует Kinder/, 'Открыть открытку'],
    [/Улыбающаяся Лиза/, 'К карточке дня'],
  ] as const) {
    const picture = page.getByRole('img', { name })
    await expect(picture).toBeInViewport({ ratio: 1 })
    await expect.poll(() => picture.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
    sources.add(await picture.getAttribute('src'))
    await page.getByRole('dialog').getByRole('button', { name: action }).click()
  }
  expect(sources.size).toBe(3)
  await expect(page.getByText(games.snake.intro, { exact: true })).toBeVisible()
})

test('третий день показывает ребус на превью и разгадку на открытке', async ({ page }) => {
  await enter(page, 'admin', '#day-3')
  const preview = page.getByRole('img', { name: /Лиза разгадывает ребус/ })
  await expect(preview).toBeInViewport()
  await expect.poll(() => preview.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  await page.getByRole('button', { name: 'Открыть открытку' }).click()
  const postcard = page.getByRole('img', { name: /Лиза удивляется разгадке/ })
  await expect(postcard).toBeInViewport()
  await expect.poll(() => postcard.evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
})

test('открытка сохраняет плитку, выход в гостиную сбрасывает попытку', async ({ page }) => {
  await enter(page, 'admin', '#game-3')
  await page.getByRole('button', { name: 'Понятно' }).click()
  await page.getByRole('button', { name: 'Начать игру' }).click()
  await page.getByRole('button', { name: 'Открыть карточку 1', exact: true }).click()
  await page.keyboard.press('Escape')
  const time = page.getByText('Время', { exact: true }).locator('+ dd')
  const pausedTime = await time.textContent()
  await page.getByRole('button', { name: 'Открыть открытку' }).click()
  await page.getByRole('button', { name: 'К игре' }).click()
  await expect(time).toHaveText(pausedTime!)
  await expect(page.getByRole('button', { name: 'Продолжить' })).toBeVisible()
  await page.getByRole('button', { name: 'Продолжить' }).click()
  await page.goForward()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.clock.install()
  const coveredTime = await time.textContent()
  await page.clock.runFor(2500)
  await expect(time).toHaveText(coveredTime!)
  await page.getByRole('button', { name: 'К игре' }).click()
  await expect(page.getByRole('button', { name: 'Продолжить' })).toBeVisible()
  await page.getByRole('button', { name: 'Открыть открытку' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'В гостиную' }).click()
  await expect(page).toHaveURL(/day=3$/)
  await page.evaluate(() => { location.hash = 'game-3' })
  await page.getByRole('button', { name: 'Понятно' }).click()
  await expect(page.getByRole('button', { name: 'Начать игру' })).toBeVisible()
  await expect(page.getByRole('button', { name: /^Карточка 1:/ })).toHaveCount(0)
})

test('день без игры показывает заглушку и сохраняет доступ админа к открытке', async ({ page }) => {
  await enter(page, 'admin', '#game-15')
  await expect(page.getByRole('heading', { name: 'Игра пока недоступна' })).toBeVisible()
  await page.evaluate(() => { location.hash = 'day-15' })
  await expect(page.getByRole('button', { name: 'Игра недоступна' })).toBeDisabled()
  await page.getByRole('button', { name: 'Открыть открытку' }).click()
  await expect(page).toHaveURL(/#postcard-15$/)
})

test('поле Memory Tiles помещается на экране в четыре столбца и шесть рядов', async ({ page }) => {
  await enter(page, 'user', '#game-3', 3)
  await page.getByRole('button', { name: 'Понятно' }).click()
  await expect(page.getByRole('checkbox', { name: 'Легкий режим' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Начать игру' }).click()
  const cards = page.getByRole('button', { name: /^Открыть карточку/ })
  for (const [width, height] of [[375, 667], [1280, 800]]) {
    await page.setViewportSize({ width, height })
    const positions = await cards.evaluateAll(tiles => tiles.map(tile => {
      const { x, y } = tile.getBoundingClientRect()
      return [x, y]
    }))
    expect(new Set(positions.map(([x]) => x)).size).toBe(4)
    expect(new Set(positions.map(([, y]) => y)).size).toBe(6)
    await expect(cards.last()).toBeInViewport({ ratio: 1 })
  }
})

for (const { game, label, easy, normal } of [
  { game: 'snake', label: 'Очки', easy: '0 / 10', normal: '0 / 100' },
  { game: 'work', label: 'Подарки', easy: '0 / 1', normal: '0 / 7' },
  { game: 'memory', label: 'Пары', easy: '0 / 2', normal: '0 / 12' },
  { game: 'dreams', label: 'Очки', easy: '0 / 20', normal: '0 / 200' },
  { game: 'food', label: 'Очки', easy: '0 / 10', normal: '0 / 150' },
  { game: 'books', label: 'Угадано', easy: '0 / 1', normal: '0 / 10' },
  { game: 'cities', label: 'Вопрос', easy: '1 из 1', normal: '1 из 10' },
]) {
  const day = dayNumbers.find(number => days[number].game === game)
  if (!day) throw new Error(`Игра ${game} отсутствует в календаре`)

  test(`администратор меняет сложность только перед стартом, день ${day}`, async ({ page }) => {
    await page.goto(`?password=test-admin#game-${day}`)
    await page.getByRole('button', { name: 'К календарю' }).click()
    await page.getByRole('button', { name: 'Понятно' }).click()
    const mode = page.getByRole('checkbox', { name: 'Легкий режим' })
    const score = page.getByLabel(label, { exact: true })
    await expect(mode).toBeChecked()
    await expect(score).toHaveText(easy)
    await mode.uncheck()
    await expect(score).toHaveText(normal)
    await page.getByRole('button', { name: 'Начать игру' }).click()
    await expect(mode).toHaveCount(0)
    await expect(score).toHaveText(normal)
    if (game === 'food') await expect(page.getByLabel('Жизни: 3')).toBeVisible()
    await page.getByRole('button', { name: 'Пауза', exact: true }).click()
    await expect(page.getByRole('button', { name: 'Продолжить' })).toBeVisible()
    await expect(mode).toHaveCount(0)
    await expect(score).toHaveText(normal)
  })
}

test('админ собирает две пары и сохраняет отдельный рекорд', async ({ page }) => {
  await page.addInitScript(() => { Math.random = () => 0.9999 })
  await enter(page, 'admin', '#game-3')
  await page.getByRole('button', { name: 'Понятно' }).click()
  await page.getByRole('button', { name: 'Начать игру' }).click()
  const cards = page.getByRole('button', { name: /^Открыть карточку/ })
  await expect(cards).toHaveCount(4)
  for (const index of [1, 3, 2, 4]) {
    await page.getByRole('button', { name: `Открыть карточку ${index}` }).click()
  }
  await expect(page.getByRole('heading', { name: 'Ты победила!' })).toBeVisible()
  await page.getByRole('button', { name: 'Правила' }).click()
  await expect(page.getByRole('dialog', { name: 'Правила' })).toContainText('две пары')
  await page.getByRole('button', { name: 'Понятно' }).click()
  expect(await page.evaluate(() => localStorage.getItem('advent-record-memory-tiles-admin'))).toMatch(/^\d+$/)
  expect(await page.evaluate(() => localStorage.getItem('advent-record-memory-tiles'))).toBeNull()
  await page.getByRole('button', { name: 'Сыграть ещё' }).click()
  await expect(cards).toHaveCount(4)
})

test('кнопка i повторно открывает приветственную открытку в обоих видах календаря', async ({ page }) => {
  await enter(page, 'user', '')
  const info = page.getByRole('button', { name: 'Приветственная открытка' })
  for (const list of [false, true]) {
    if (list) await page.getByRole('button', { name: 'Список дней' }).click()
    const url = page.url()
    await info.click()
    await expect(page.getByRole('dialog')).toHaveAccessibleName('Лиза, это тебе!')
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
    await expect(info).toBeFocused()
    await expect(page).toHaveURL(url)
  }
})

test('новая сессия пропускает уже показанное приветствие', async ({ context, page }) => {
  await page.goto('?password=test-user')
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Лиза, это тебе!')
  await page.close()
  const next = await context.newPage()
  await next.goto('./')
  await next.getByLabel('Пароль').fill('test-user')
  await next.getByRole('button', { name: 'Открыть конверт' }).click()
  const info = next.getByRole('button', { name: 'Приветственная открытка' })
  await expect(info).toBeVisible()
  await expect(next.getByRole('dialog')).toHaveCount(0)
  await info.click()
  await expect(next.getByRole('dialog')).toHaveAccessibleName('Лиза, это тебе!')
})

test('таймер ближайшего дня переходит на следующее окошко в московскую полночь', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-16T20:59:50Z') })
  await page.clock.pauseAt(new Date('2026-12-16T20:59:58Z'))
  await page.goto('?password=test-user&day=auto')
  await page.getByRole('button', { name: 'К календарю' }).click()
  const timer = page.getByRole('timer')
  await expect(timer).toHaveText('2 с')
  await page.getByRole('button', { name: 'Список дней' }).click()
  const dayHeading = page.getByText('День 1', { exact: true })
  await expect(dayHeading.locator('+ [role="timer"]')).toHaveText('2 с')
  expect(await timer.evaluate(element => getComputedStyle(element, '::before').content)).toBe('"·"')
  await page.clock.runFor(2000)
  await expect(timer).toHaveAccessibleName('До открытия дня 2')
  await page.getByRole('button', { name: 'В гостиную' }).click()
  await expect(page.getByRole('button', { name: '18 декабря, закрыто' }).getByRole('timer')).toBeVisible()
})

test('инструкция открывает учебную карточку и открытку в гостиной без изменения прогресса', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 480 })
  await page.goto('?password=test-user&day=0')
  const start = page.getByRole('button', { name: 'Показать, как играть' })
  const dialog = page.getByRole('dialog')
  const next = dialog.getByRole('button', { name: 'Далее' })
  await start.click()
  await dialog.getByRole('button', { name: 'Открыть учебное окошко' }).click()
  async function checkSpot(name: string) {
    const target = dialog.locator(`[data-tour="${name}"]`)
    const ring = dialog.locator('> button')
    await expect(target).toBeInViewport({ ratio: 0.99 })
    await expect.poll(async () => {
      const box = await target.boundingBox()
      const spot = await ring.boundingBox()
      return Math.max(Math.abs(box!.x - spot!.x - 5), Math.abs(box!.y - spot!.y - 5))
    }).toBeLessThan(2)
    const panel = await dialog.locator('> div').last().boundingBox()
    const spot = await ring.boundingBox()
    expect(panel!.y + panel!.height < spot!.y || panel!.y > spot!.y + spot!.height).toBeTruthy()
  }
  await checkSpot('preview')
  await expect(dialog.locator('[data-example]')).toContainText('кружка какао')
  await next.click()
  await checkSpot('locked')
  await expect(dialog.locator('[data-tour="locked"]')).toBeDisabled()
  await next.click()
  await checkSpot('play')
  await dialog.getByRole('button', { name: 'Играть', exact: true }).click()
  await checkSpot('won')
  await dialog.getByRole('button', { name: 'Открыть открытку' }).click()
  await checkSpot('picture')
  await next.click()
  await checkSpot('hint')
  const hint = dialog.getByText(/Тренировочный подарок/)
  await expect(hint).toBeHidden()
  await dialog.getByRole('button', { name: 'Показать подсказку к подарку' }).click()
  await checkSpot('revealed')
  await expect(hint).toBeVisible()
  await next.click()
  await expect(dialog).toHaveAccessibleName('Вернуться к инструкции')
  await next.click()
  await expect(dialog).toHaveAccessibleName('Ещё есть список')
  await expect(page.locator('main h1')).toHaveCount(0)
  await next.click()
  await expect(dialog).toHaveAccessibleName('Осталось дождаться старта')
  await expect(page.locator('[data-tour="countdown"]')).toBeInViewport()
  await dialog.getByText('Готово').click()
  await expect(page.getByRole('button', { name: '17 декабря, закрыто' })).toBeDisabled()
  await page.getByRole('button', { name: 'Список дней' }).click()
  await page.getByRole('button', { name: 'Приветственная открытка' }).click()
  await start.click()
  await next.click()
  await dialog.getByText('Назад').click()
  await expect(dialog).toHaveAccessibleName('Окошко дня')
  await dialog.getByText('Пропустить').click()
  await expect(page).toHaveURL(/#list$/)
  await expect(page.getByRole('heading', { name: 'Дни календаря' })).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('advent-preview-day-1'))).toBeNull()
})

test('инструкция сохраняет подсветку при смене размера и закрывается по Escape', async ({ page }) => {
  await enter(page, 'user', '')
  const info = page.getByRole('button', { name: 'Приветственная открытка' })
  await info.click()
  await page.getByRole('button', { name: 'Показать, как играть' }).click()
  await page.setViewportSize({ width: 1280, height: 720 })
  const ring = page.getByRole('dialog').locator('> button').first()
  await expect.poll(async () => {
    const target = await page.locator('[data-tour="window"]').boundingBox()
    const spot = await ring.boundingBox()
    return Math.abs(target!.x - spot!.x - 5)
  }).toBeLessThan(3)
  await page.keyboard.press('Enter')
  await expect(page.getByRole('dialog')).toHaveAccessibleName('Карточка дня')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(info).toBeFocused()
})

test('последний шаг с отсчётом исчезает при открытии первого дня', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-16T20:59:50Z') })
  await page.clock.pauseAt(new Date('2026-12-16T20:59:58Z'))
  await page.goto('?password=test-user&day=auto')
  await page.getByRole('button', { name: 'Показать, как играть' }).click()
  const dialog = page.getByRole('dialog')
  const next = dialog.getByRole('button', { name: 'Далее' })
  for (let i = 0; i < 10; i++) await next.click()
  await expect(dialog).toContainText('Шаг 11 из 11')
  await expect(page.locator('[data-tour="countdown"] [role="timer"]')).toHaveText('2 с')
  await page.clock.runFor(2000)
  await expect(dialog).toHaveAccessibleName('Ещё есть список')
  await expect(dialog).toContainText('Шаг 10 из 10')
  await dialog.getByText('Готово').click()
  await expect(page.getByRole('button', { name: '17 декабря, сегодня' })).toBeEnabled()
})

test('правила учитывают сложность и возвращают на тот же оверлей', async ({ page }) => {
  await enter(page, 'admin', '#game-3')
  const rules = page.getByRole('dialog', { name: 'Правила' })
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await expect(rules).toContainText('две пары')
  await page.keyboard.press('Escape')
  await page.getByRole('checkbox', { name: 'Легкий режим' }).uncheck()
  await button('Правила').click()
  await expect(rules).toContainText('12 пар')
  await button('Понятно').click()
  await button('Начать игру').click()
  await expect(button('Правила')).toHaveCount(0)
  await button('Пауза').click()
  await button('Правила').click()
  await expect(rules).toContainText('12 пар')
  await button('Закрыть').click()
  await expect(button('Продолжить')).toBeVisible()
  await expect(page).toHaveURL(/#game-3$/)
})

test('в гостиной цифры растут в последнюю минуту и замок открывается только в полночь', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-16T20:58:50Z') })
  await page.clock.pauseAt(new Date('2026-12-16T20:59:00Z'))
  await page.goto('?password=test-user&day=auto')
  await page.getByRole('button', { name: 'К календарю' }).click()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  const timer = page.getByRole('timer')
  await expect(timer).toHaveCSS('font-size', '12px')
  await page.clock.runFor(1000)
  await expect(timer).toHaveText('59 с')
  await expect(timer).toHaveCSS('font-size', '24px')
  await page.clock.runFor(58_000)
  await expect(page.getByRole('button', { name: '17 декабря, закрыто' })).toBeDisabled()
  await page.clock.runFor(1000)
  const day = page.getByRole('button', { name: '17 декабря, сегодня' })
  await expect(day).toBeEnabled()
  await expect(day.locator('svg g')).toBeVisible()
  await expect(day.locator('svg g')).toHaveCount(0)
  await expect(day).toHaveCSS('background-color', 'rgb(120, 47, 41)')
  await page.getByRole('button', { name: 'Список дней' }).click()
  await page.getByRole('button', { name: 'В гостиную' }).click()
  await expect(day.locator('svg g')).toHaveCount(0)
})
