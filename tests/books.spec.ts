import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import { matches, readBooks } from '../src/games/books/game'

const books = readBooks(readFileSync('book_quiz.md', 'utf8'))

test('у каждой книги есть свои варианты ответа, части серии различаются', () => {
  expect(books).toHaveLength(40)
  for (const book of books) {
    expect(book.answers.length).toBeGreaterThan(1)
    expect(book.category && book.author && book.hint && book.summary).toBeTruthy()
    for (const answer of book.answers) {
      expect(books.filter(item => matches(item, answer)).map(item => item.title), answer).toEqual([book.title])
    }
  }
  function accepts(title: string, input: string) {
    return matches(books.find(item => item.title === title)!, input)
  }
  expect(accepts('Мёртвые души', ' «МЕРТВЫЕ   души!» ')).toBe(true)
  expect(accepts('Преступление и наказание', 'Преступелние и накозание')).toBe(true)
  expect(accepts('1984', '1985')).toBe(false)
  expect(accepts('Оно', 'она')).toBe(false)
  expect(accepts('Гарри Поттер и Тайная комната', 'Гарри Поттер')).toBe(false)
  expect(accepts('Метро 2033', 'Метро 2034')).toBe(false)
})

test('пересказы — подсказка, повторный ввод, пропуск и продолжение после победы', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('?password=test-user&day=9#game-9')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('К календарю').click()
  await button('Понятно').click()
  await button('Начать игру').click()
  const input = page.getByRole('textbox')
  const summary = page.locator('blockquote')
  const current = async () => {
    const text = await summary.innerText()
    return books.find(book => book.summary === text)!
  }
  const first = await current()
  await expect(page.getByText(first.category)).toBeVisible()
  await expect(page.getByText(first.hint)).toHaveCount(0)
  await button('Открыть подсказку').click()
  await input.fill('Не знаю')
  await input.press('Enter')
  await expect(page.getByText(/Попробуй ещё/)).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(input).toBeDisabled()
  await expect(button('Открыть открытку')).toBeDisabled()
  await button('Продолжить').click()
  await expect(input).toHaveValue('Не знаю')
  await expect(page.getByText(first.hint)).toBeVisible()
  await button('Пропустить').click()
  const seen = new Set([first.title])
  for (let i = 1; i <= 11; i++) {
    const book = await current()
    seen.add(book.title)
    await expect(button('Открыть подсказку')).toBeVisible()
    await expect(input).toHaveValue('')
    await expect(button('Проверить')).toBeInViewport({ ratio: 1 })
    await input.fill(book.title)
    await input.press('Enter')
    await expect(page.getByText(book.author, { exact: true })).toBeVisible()
    if (i === 9 || i === 10) {
      await button('Пауза').click()
      await expect(button('Открыть открытку')).toBeEnabled({ enabled: i === 10 })
      await button('Продолжить').click()
    }
    await button('Следующая книга').click()
  }
  expect(seen.size).toBe(12)
  await button('Пауза').click()
  await button('Завершить игру').click()
  await expect(page.getByText('Ты победила!')).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('advent-record-books'))).toBe('11')
  await button('Открыть открытку').click()
  await expect(page.locator('figure img')).toHaveAttribute('src', /books\/assets\/postcard.jpg/)
  await button('Показать подсказку к подарку').click()
  await expect(page.getByText(/тематический подарок уже на своей полочке/)).toBeVisible()
})

test('пересказы — весь круг без повторений и новая книга после последнего пропуска', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 })
  await page.goto('?password=test-admin#game-9')
  await page.getByText('К календарю').click()
  await page.getByText('Понятно').click()
  await page.getByText('Начать игру').click()
  const summary = page.locator('blockquote')
  const seen = new Set<string>()
  let last = ''
  for (let i = 0; i < books.length; i++) {
    last = await summary.innerText()
    seen.add(last)
    await expect(page.getByText('Пропустить')).toBeInViewport({ ratio: 1 })
    await page.getByText('Пропустить').click()
  }
  expect(seen.size).toBe(books.length)
  await expect(summary).not.toHaveText(last)
  const text = await summary.innerText()
  await page.getByRole('textbox').fill(books.find(book => book.summary === text)!.title)
  await page.getByText('Проверить').click()
  await expect(page.getByText(/Открытка твоя/)).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('advent-record-books-admin'))).toBe('1')
})

test('пересказы — анимация только во время игры и с учётом уменьшения движения', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('?password=test-user&day=9#game-9')
  for (const name of ['К календарю', 'Понятно']) await page.getByText(name).click()
  const sheet = page.locator('blockquote').locator('..')
  await expect(sheet).toHaveCSS('transform', 'none')
  await page.getByText('Начать игру').click()
  await expect(sheet).not.toHaveCSS('animation-name', 'none')
  await page.getByText('Пауза').click()
  await expect(sheet).toHaveCSS('transform', 'none')
  await page.getByText('Продолжить').click()
  const text = await page.locator('blockquote').innerText()
  await page.getByRole('textbox').fill(books.find(book => book.summary === text)!.title)
  await page.getByText('Проверить').click()
  const book = page.getByText('Верно!', { exact: true })
  await expect(book).toBeInViewport({ ratio: 1 })
  await expect(book).not.toHaveCSS('animation-name', 'none')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(book).toHaveCSS('animation-name', 'none')
  await expect(sheet).toHaveCSS('animation-name', 'none')
})
