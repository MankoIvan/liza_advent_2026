import data from './wrapped-data.json' with { type: 'json' }

const { quotes, peaks, treeDays } = data
const linesPerPage = 40
export const pages = Math.ceil(data.sourceLines / linesPerPage)
export const story = [
  {
    id: 'cover', color: 'wine', label: 'Advent Wrapped · 2026', title: 'Декабрь', accent: 'для Лизы',
    text: 'Можно было просто купить подарки. Но я немного увлёкся.', art: ['cover'],
  },
  {
    id: 'idea', color: 'fir', label: 'Первая найденная запись', title: 'Ноябрь.', accent: 'Второй час ночи.',
    text: 'В прошлом году у нас был бот в Telegram. В этот раз я хотел сделать сайт и спросил ChatGPT, во что бы тебе поиграть.',
    aside: 'Получил список. Минут через пятнадцать попросил ещё столько же.', art: [],
  },
  {
    id: 'album', color: 'paper', label: 'Твой календарь', title: 'В итоге', accent: 'целая игротека.',
    text: `Я оставил ${data.gameCount} игр. У каждой своя картинка до победы и своя после. Получилось ${data.artCount} иллюстраций.`,
    aside: 'Коснись картинки, чтобы вспомнить игру.', art: [],
  },
  {
    id: 'heat', color: 'fir', label: 'Декабрь · по Москве', title: 'Мой календарь', accent: 'тоже в окошках.',
    text: `В декабре я ${data.commits} раз сохранял новую версию календаря. На листке отмечены все ${data.days} дней, когда я это делал.`,
    aside: `${peaks.join(' и ')} декабря — по ${Math.max(...data.heat)} раз за день.`, art: [],
  },
  {
    id: 'night', color: 'ink', label: 'Ночная смена', title: 'Что я делал', accent: 'в два часа ночи?',
    text: `«${quotes.chew}»`, aside: `Так я написал в Codex. Через минуту с небольшим Змейка снова жевала. Самый поздний из ${data.nightCount} ночных коммитов.`, art: [],
  },
  {
    id: 'paper', color: 'wine', label: 'Если всё распечатать', title: 'Хватило бы', accent: 'на книжку.',
    text: `В коде календаря ${data.sourceLines.toLocaleString('ru-RU')} непустых строк. Если печатать по ${linesPerPage} на страницу, получится целый том.`,
    aside: 'Очень неинтересный пересказ. Зато ты знаешь, чем всё кончается.', art: [],
  },
  {
    id: 'team', color: 'paper', label: 'В титрах', title: 'Иван', accent: 'и помощники.',
    text: `С ChatGPT я придумывал игры и картинки. С Codex у нас набралось ${data.sessions} диалогов про календарь.`,
    aside: 'За отдел «а давай ещё вот так» отвечал я лично.', art: ['ivan'],
  },
  {
    id: 'tokens', color: 'ink', label: 'Только в Codex', title: 'Опять', accent: 'с начала?',
    text: `Токены — это кусочки текста и других данных. Около ${data.cacheMillions} млн пришлись на кэш. Столько всего Codex уже видел раньше.`,
    aside: 'Вот такой длинный хвост у короткого «давай ещё чуть-чуть».', art: [],
  },
  {
    id: 'map', color: 'paper', label: 'Где я..?', title: 'И снова', accent: 'Москва.',
    text: `Я просил разные города. В подборке ChatGPT нашлось ${data.squares} файлов со словами «Красная площадь» в начале названия.`,
    aside: 'В игру Москва всё-таки попала один раз.', art: ['moscow'],
  },
  {
    id: 'hands', color: 'wine', label: 'Из переписки с ChatGPT', title: 'Рук', accent: 'не хватает?',
    text: 'Для картинки про работу я сам попросил четыре руки. А потом мы перешли к игровым позам…',
    aside: `«${quotes.arms}»`, art: ['desk'],
  },
  {
    id: 'books', color: 'fir', label: 'Неинтересный пересказ', title: 'Всего-то', accent: 'пара книг.',
    text: `«${quotes.book}»`, aside: `А потом в подборке оказалось ${data.bookBank} книг. Из них ${data.books} вошли в игру. А художнику в книжном досталась отдельная правка.`, art: ['receipt'],
  },
  {
    id: 'pirates', color: 'paper', label: 'Кастинг в «Котопад»', title: 'Усы, лапы,', accent: 'судимость?',
    text: 'Я имел в виду пиратское оформление досье. Codex начал с котов.',
    aside: `«${quotes.bandits}»`, art: ['pirates', 'round'],
  },
  {
    id: 'boss', color: 'wine', label: 'Рекорд среди игр', title: 'Самый большой', accent: 'кусок кода.',
    text: `У «Котопада» ${data.catLines} непустые строки кода. Больше, чем у любой другой игры. Пришлось завести ${data.profiles} кошачьих досье.`,
    aside: `А главное правило кошачьей физики — «${quotes.cats}».`, art: ['giant'],
  },
  {
    id: 'tree', color: 'fir', label: 'Путешествие ёлки', title: 'Она стояла', accent: 'совсем не тут.',
    text: `Сначала ёлка жила в окошке №${treeDays[0]}. Потом я то и дело просил её подвинуться.`,
    aside: 'Я оставил её напоследок, потому что в этой игре нельзя проиграть.', art: ['tree'],
  },
  {
    id: 'letter', color: 'paper', label: 'От Вани', title: 'А всё потому,', accent: 'что это ты.',
    text: 'Лиз, я представлял, как ты откроешь каждое окошко. Где улыбнёшься. Где скажешь, что я опять намудрил.',
    aside: 'Эту часть декабря я люблю больше всего.', art: ['look'],
  },
  {
    id: 'film', color: 'ink', label: 'Последнее окошко', title: 'С Новым годом,', accent: 'Лиза!',
    text: 'Такой большой календарь. И всего для одного человека. Обнимаю тебя, Лиз.',
    art: ['window'],
  },
] as const

export type Scene = (typeof story)[number]
