export type Book = {
  title: string
  author: string
  summary: string
  hint: string
  category: string
  answers: string[]
}

const variants: Record<string, string[]> = {
  'Преступление и наказание': ['Преступление наказание', 'ПиН', 'Crime and Punishment'],
  'Мастер и Маргарита': ['Мастер Маргарита', 'МиМ', 'The Master and Margarita'],
  'Анна Каренина': ['Каренина', 'Anna Karenina'],
  'Мёртвые души': ['Dead Souls'],
  'Обломов': ['Oblomov'],
  'Евгений Онегин': ['Онегин', 'Eugene Onegin'],
  'Собачье сердце': ['Сердце собаки', 'Heart of a Dog'],
  'Шинель': ['The Overcoat'],
  'Двенадцать стульев': ['12 стульев', 'The Twelve Chairs'],
  'Вишнёвый сад': ['The Cherry Orchard'],
  'Превращение': ['Метаморфоза', 'The Metamorphosis', 'Die Verwandlung'],
  'Робинзон Крузо': ['Робинзон', 'Приключения Робинзона Крузо', 'Robinson Crusoe'],
  'Моби Дик': ['Моби Дик или Белый кит', 'Белый кит', 'Moby Dick'],
  'Великий Гэтсби': ['Гэтсби', 'The Great Gatsby'],
  'Портрет Дориана Грея': ['Дориан Грей', 'The Picture of Dorian Gray'],
  'Ромео и Джульетта': ['Ромео Джульетта', 'Romeo and Juliet'],
  'Маленький принц': ['Le Petit Prince', 'The Little Prince'],
  'Дон Кихот': ['Дон Кихот Ламанчский', 'Хитроумный идальго Дон Кихот Ламанчский', 'Don Quixote'],
  'Властелин колец': ['ВК', 'Властелин колец Возвращение короля', 'The Lord of the Rings', 'LOTR'],
  'Гарри Поттер и философский камень': ['Философский камень', 'ГП и философский камень', 'Гарри Поттер 1', 'ГП1', 'ГП и ФК', 'Harry Potter and the Philosopher’s Stone'],
  '1984': ['Тысяча девятьсот восемьдесят четыре', 'Тысяча девятьсот восемьдесят четвёртый', 'Nineteen Eighty-Four'],
  '451 градус по Фаренгейту': ['451', '451 по Фаренгейту', '451 градус', 'Fahrenheit 451', 'Четыреста пятьдесят один градус по Фаренгейту'],
  'Цветы для Элджернона': ['Цветы для Алджернона', 'Flowers for Algernon'],
  'Парфюмер': ['Парфюмер История одного убийцы', 'История одного убийцы', 'Das Parfum', 'Perfume'],
  'Голодные игры': ['The Hunger Games', 'Hunger Games'],
  'Марсианин': ['The Martian'],
  'Убийство в Восточном экспрессе': ['Восточный экспресс', 'Murder on the Orient Express'],
  'Дюна': ['Dune'],
  'Сумерки': ['Сумерки Сага', 'Twilight'],
  'Гарри Поттер и Тайная комната': ['Тайная комната', 'ГП и Тайная комната', 'Гарри Поттер 2', 'ГП2', 'ГП и ТК', 'Harry Potter and the Chamber of Secrets'],
  'Хоббит': ['Хоббит или Туда и обратно', 'Туда и обратно', 'The Hobbit'],
  'Бойцовский клуб': ['Fight Club'],
  'Жизнь Пи': ['Life of Pi'],
  'Норвежский лес': ['Norwegian Wood'],
  'Код да Винчи': ['The Da Vinci Code'],
  'Побег из Шоушенка': ['Шоушенк', 'Рита Хейворт и спасение из Шоушенка', 'Рита Хейворт и побег из Шоушенка', 'The Shawshank Redemption'],
  'Оно': ['It'],
  'Зелёная миля': ['The Green Mile'],
  'Три товарища': ['3 товарища', 'Drei Kameraden', 'Three Comrades'],
  'Метро 2033': ['Метро', 'Metro 2033'],
}

export function readBooks(markdown: string) {
  const books: Book[] = []
  let category = ''
  for (const line of markdown.split('\n')) {
    if (line.startsWith('## ')) category = line.slice(3).trim()
    if (!/^\|\s*\d+\s*\|/.test(line)) continue
    const [, , title, author, summary, hint] = line.split('|').map(value => value.trim())
    books.push({ title, author, summary, hint, category, answers: [title, ...(variants[title] ?? [])] })
  }
  return books
}

function normalize(text: string) {
  return text.toLowerCase().replaceAll('ё', 'е').replace(/[^\p{L}\p{N}]/gu, '')
}

// Редакционное расстояние с перестановкой соседних букв за одну ошибку.
function distance(a: string, b: string) {
  const rows = [Array.from({ length: b.length + 1 }, (_, i) => i)]
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    const prev = rows[i - 1]
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + Number(a[i - 1] !== b[j - 1]))
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        row[j] = Math.min(row[j], rows[i - 2][j - 2] + 1)
      }
    }
    rows.push(row)
  }
  return rows[a.length][b.length]
}

export function matches(book: Book, input: string) {
  const guess = normalize(input)
  return book.answers.some(answer => {
    const expected = normalize(answer)
    if (guess === expected) return true
    if (guess.replace(/\D/g, '') !== expected.replace(/\D/g, '')) return false
    const tolerance = expected.length < 6 ? 0 : expected.length < 12 ? 1 : 2
    return tolerance > 0 && Math.abs(guess.length - expected.length) <= tolerance &&
      distance(guess, expected) <= tolerance
  })
}
