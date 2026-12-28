import { lazy } from 'react'
import type { ComponentType } from 'react'
import type { GameProps } from './types'

export type Illustration = { src: string; alt: string }

const winterPostcard = {
  src: new URL('../assets/postcard.jpg', import.meta.url).href,
  alt: 'Еловая ветка, книга и золотая звезда у заснеженного окна',
}

type Entry = {
  title: string
  intro: string
  outro: string
  preview: Illustration
  postcard: Illustration
  icon: string
  layout: 'standard' | 'compact'
  Component: ComponentType<GameProps>
}

export const games = {
  snake: {
    title: 'Змейка',
    intro: 'Змейка клянётся, что съела всего один Kinder Pingui. Лиза, а хвост тогда почему уже за углом?',
    outro: 'Лиза, ты прошла «Змейку»! Судя по длине хвоста, одним Kinder Pingui тут точно не обошлось.',
    preview: {
      src: new URL('./snake/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза пробует Kinder Pingui, а на соседней картинке морщится от мыла',
    },
    postcard: {
      src: new URL('./snake/assets/postcard.jpg', import.meta.url).href,
      alt: 'Улыбающаяся Лиза в окружении любимых сладостей Kinder',
    },
    icon: 'M3 18q2 3 6 2h4a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h5q1-4 5-3 4 1 2 4-2 3-7 0M18 7h.1M21 8l2 1',
    layout: 'compact',
    Component: lazy(() => import('./snake')),
  },
  memory: {
    title: 'Memory Tiles',
    intro: 'Лиза, у кота завёлся двойник. Я точно видел его под соседней плиткой… или через одну?',
    outro: 'Все пары на месте! Лиза, ты нашла каждую до последней. Поздравляю с победой!',
    preview: {
      src: new URL('./memory/illustrations/preview.jpg', import.meta.url).href,
      alt: 'Лиза разгадывает ребус с чихуахуа, котом и знаком вопроса',
    },
    postcard: {
      src: new URL('./memory/illustrations/postcard.jpg', import.meta.url).href,
      alt: 'Лиза удивляется разгадке ребуса — котёнку с ушами чихуахуа',
    },
    icon: 'M4 16 2 5l11-2 1 3M8 8h12v13H8zM11 14l3-3 3 3-3 3z',
    layout: 'compact',
    Component: lazy(() => import('./memory')),
  },
  food: {
    title: 'Кууушать',
    intro: 'Лиза, я есть хочу! Сегодня ты играешь за меня. Если с неба упадёт пицца, подставь мои ладошки. А если кабачки — уводи меня скорее!',
    outro: 'Спасибо, Лиза! Ты накормила меня моими любимыми блюдами. Я сыт и счастлив!',
    preview: {
      src: new URL('./food/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза подаёт мне блюдо под серебряной крышкой, а я жду с закрытыми глазами',
    },
    postcard: {
      src: new URL('./food/assets/postcard.jpg', import.meta.url).href,
      alt: 'Я поднимаю кулаки и кричу «Спасибо!!», а Лиза улыбается за столом',
    },
    icon: 'M5 3v6q0 3 3 3t3-3V3M8 3v18M19 3q-5 3-5 10h5m0-10v18',
    layout: 'compact',
    Component: lazy(() => import('./food')),
  },
  fifteen: {
    title: 'Пятнашки',
    intro: 'Лиза, пока я вешал нашу фотографию, замок уехал в угол, а мы с тобой оказались в разных концах кадра. Соберёшь нас вместе?',
    outro: 'Ура, Лиза, ты собрала картинку! И вот мы снова рядом, в смешных ушках, а за спиной светится замок.',
    preview: {
      src: new URL('./fifteen/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза за столом раздумывает, как собрать пятнашки в деревянной рамке',
    },
    postcard: {
      src: new URL('./fifteen/assets/postcard.jpg', import.meta.url).href,
      alt: 'Лиза улыбается, глядя на собранную картинку с нами у заснеженного замка',
    },
    icon: 'M3 3h18v12h-6v6H3zM9 3v18M15 3v12M3 9h18M3 15h12',
    layout: 'compact',
    Component: lazy(() => import('./fifteen')),
  },
  cities: {
    title: 'Где я..?',
    intro: 'Лиза, я забыл подписать рисунки из путешествия. Поможешь вспомнить, где я был? Одного места на обычной карте точно нет…',
    outro: 'Лиза, ты узнала даже Деревню Скрытого Листа! С тобой я готов заблудиться где угодно. Куда поедем вдвоём?',
    preview: {
      src: new URL('./cities/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза с рюкзаком изучает карту посреди золотого поля',
    },
    postcard: {
      src: new URL('./cities/assets/postcard.jpg', import.meta.url).href,
      alt: 'Лиза показывает мне маршрут на карте с фотографиями и красными нитками',
    },
    icon: 'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
    layout: 'compact',
    Component: lazy(() => import('./cities')),
  },
  melody: {
    title: 'Повтори мелодию',
    intro: 'Лиза, я нашёл рождественские ноты! Сыграешь по памяти? Я пока отрепетирую танец у ёлки.',
    outro: 'Браво, Лиза! Ты за роялем, я на танцполе, и у нас с тобой настоящий рождественский концерт!',
    preview: {
      src: new URL('./melody/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза с карандашом в руке разучивает ноты за роялем у ёлки',
    },
    postcard: {
      src: new URL('./melody/assets/dance-1.jpg', import.meta.url).href,
      alt: 'Лиза играет на рояле, а я танцую у ёлки, меняя позы в такт музыке',
    },
    icon: 'M8 17V6l12-3v12M8 9l12-3M8 17a3 2 0 1 1-6 0 3 2 0 1 1 6 0ZM20 15a3 2 0 1 1-6 0 3 2 0 1 1 6 0Z',
    layout: 'compact',
    Component: lazy(() => import('./melody')),
  },
  plants: {
    title: 'Зелёный уголок',
    intro: 'Лиза, я пересадил все растения и теперь никак не могу решить, как их расставить. Примерим три варианта?',
    outro: 'Лиза, с тобой даже на одной полке поместился целый сад! Кажется, у нас ещё осталось местечко на подоконнике…',
    preview: {
      src: new URL('./plants/assets/preview.png', import.meta.url).href,
      alt: 'Лиза пересаживает растения среди горшков и мешочков с землёй',
    },
    postcard: {
      src: new URL('./plants/assets/postcard.png', import.meta.url).href,
      alt: 'Лиза любуется цветами на деревянных полках в свете лампы',
    },
    icon: 'M6 14h12l-2 8H8zM12 14V9C6 9 3 6 3 2c6 0 9 2 9 7Zm0 3c0-6 4-8 9-8 0 5-3 8-9 8Z',
    layout: 'compact',
    Component: lazy(() => import('./plants')),
  },
  tree: {
    title: 'Наряди ёлку',
    intro: 'Лиза, я достал коробку с игрушками. Смотри, тут даже пряничный человечек! Куда его повесим?',
    outro: 'Лиза, какая у тебя получилась ёлка! Давай заварим какао и посидим рядом с ней, пока за окном идёт снег.',
    preview: {
      src: new URL('./tree/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза рисует ёлку зелёным мелком за письменным столом',
    },
    postcard: {
      src: new URL('./tree/assets/postcard.jpg', import.meta.url).href,
      alt: 'Лиза с улыбкой показывает рисунок нарядной ёлки с золотой звездой',
    },
    icon: 'M12 2 6 9h3l-5 6h4l-6 5h20l-6-5h4l-5-6h3ZM12 20v3',
    layout: 'compact',
    Component: lazy(() => import('./tree')),
  },
  chandelier: {
    title: 'Почини люстру',
    intro: 'Лиза, а почему мы сидим в темноте? Я уже принёс стремянку. Посветишь фонариком, пока я ищу, где разорвалась цепь?',
    outro: 'Лиза, у тебя получилось! Я ещё со стремянки не слез, а ты уже зажгла все лампочки. Как же уютно дома, когда ты рядом!',
    preview: {
      src: new URL('./chandelier/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза светит фонариком на погасшую люстру',
    },
    postcard: {
      src: new URL('./chandelier/assets/postcard.jpg', import.meta.url).href,
      alt: 'Лиза любуется зажжённой люстрой, а я показываю большой палец со стремянки',
    },
    icon: 'M12 1v4M5 8l7-3 7 3v11l-7 3-7-3ZM5 8h14M8 13v3h8v-3M12 11v9',
    layout: 'compact',
    Component: lazy(() => import('./chandelier')),
  },
  perfume: {
    title: 'Рахат лукум',
    intro: 'Лиза, я нашёл отзывы на духи. Тут и солёные огурцы, и школьная столовая. Угадаешь, что на самом деле было во флаконе?',
    outro: 'Лиза, ты узнала духи даже по таким отзывам! Пшикни ещё разок, я уже надел противогаз.',
    preview: {
      src: new URL('./perfume/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза зажимает нос, пробуя аромат с бумажной полоски',
    },
    postcard: {
      src: new URL('./perfume/assets/postcard.jpg', import.meta.url).href,
      alt: 'Лиза распыляет духи, а я в противогазе показываю большой палец',
    },
    icon: 'M9 2h6v4H9zM11 6v3m2-3v3M7 9h10q3 0 3 3v7q0 3-3 3H7q-3 0-3-3v-7q0-3 3-3ZM8 13h8v5H8zM18 4h1m2-2h1m-1 4h1',
    layout: 'compact',
    Component: lazy(() => import('./perfume')),
  },
  photo: {
    title: 'Фотоохота',
    intro: 'Лиза, смотри, какой котик на столике! А вон ещё один, на скамейке. Доставай камеру, пока они позируют!',
    outro: 'Лиза, поздравляю! Ты поймала в кадр целую компанию усатых моделей. А котику из кафе я бы поставил бесконечно много лайков!',
    preview: {
      src: new URL('./photo/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза показывает на котика за столиком уличного кафе',
    },
    postcard: {
      src: new URL('./photo/assets/postcard.jpg', import.meta.url).href,
      alt: 'Лиза показывает фотографию котика с бесконечным числом лайков',
    },
    icon: 'M3 7h4l2-3h6l2 3h4q1 0 1 1v11H2V8q0-1 1-1ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
    layout: 'compact',
    Component: lazy(() => import('./photo')),
  },
  work: {
    title: 'За работу!',
    intro: 'Лиза, уже 18 декабря, а на полках вперемешку подарки и срочные задачи. Тут и четырёх рук едва хватит! Успеешь всё поймать?',
    outro: 'Лиза, поздравляю! Все задачи отложены, а руки полны подарков. Вот это я понимаю, идеальный конец рабочего года! Закрывай ноутбук, я поставлю чайник ❤️',
    preview: {
      src: new URL('./work/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза за ноутбуком пытается одновременно разобраться с делами и упаковать подарок',
    },
    postcard: {
      src: new URL('./work/assets/postcard.jpg', import.meta.url).href,
      alt: 'Улыбающаяся Лиза держит четыре подарка',
    },
    icon: 'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8C1 8 6-4 12 8c6-12 11 0 0 0Z',
    layout: 'compact',
    Component: lazy(() => import('./work')),
  },
  dreams: {
    title: 'Сладких снов',
    intro: 'Лиза, говорят, чтобы уснуть, надо считать овечек. А давай сегодня поменяемся с ними местами? Ты прыгай по их пушистым спинкам до самых звёзд, а они пусть считают!',
    outro: '«Один прыжок, второй, тре-е-е…» Лиза, ты добралась до звёзд, а овечки так и не досчитали до трёх. Уснули! Сладких снов, любимая ❤️',
    preview: {
      src: new URL('./dreams/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза зевает у кровати в свете настольной лампы',
    },
    postcard: {
      src: new URL('./dreams/assets/postcard.jpg', import.meta.url).href,
      alt: 'Лиза сладко спит под красным клетчатым одеялом',
    },
    icon: 'M20 15A9 9 0 0 1 9 3a9.5 9.5 0 1 0 11 12ZM17 2v8m-4-4h8',
    layout: 'compact',
    Component: lazy(() => import('./dreams')),
  },
  books: {
    title: 'Неинтересный пересказ',
    intro: 'Лиза, я составил аннотации, после которых никто не купит эти книги. А ты узнаешь, что я пересказал?',
    outro: 'Лиза, ты узнала книги даже по моим пересказам! Судя по чеку, некоторые из них у нас теперь в двух экземплярах.',
    preview: {
      src: new URL('./books/assets/preview.jpg', import.meta.url).href,
      alt: 'Лиза сравнивает две книги в книжном магазине',
    },
    postcard: {
      src: new URL('./books/assets/postcard.jpg', import.meta.url).href,
      alt: 'Лиза ставит новую книгу на полку, а Ваня изучает длинный чек',
    },
    icon: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    layout: 'compact',
    Component: lazy(() => import('./books')),
  },
  catfall: {
    title: 'Котопад',
    intro: 'Лиза, по прогнозу сегодня обильный котопад! Лови котят в коробку. Стоит двум одинаковым коснуться друг друга, и вместо них появится кот побольше.',
    outro: 'Лиза, ты только посмотри, какой пушистый великан вырос из двух крошек! Подвиньтесь там немножко, я тоже хочу обниматься ❤️',
    preview: {
      src: new URL('./catfall/assets/preview.jpg', import.meta.url).href,
      alt: 'На заснеженной улице Лиза ловит в коробку котят, падающих с неба',
    },
    postcard: {
      src: new URL('./catfall/assets/postcard.jpg', import.meta.url).href,
      alt: 'Лиза удивлённо смотрит на гигантского белого кота, который еле помещается в коробке у её ног',
    },
    icon: 'M3 11V3l6 4q3-1 6 0l6-4v8q3 10-9 10T3 11ZM8 12v1m8-1v1m-5 2h2l-1 1zM2 15l4 1m12 0 4-1',
    layout: 'compact',
    Component: lazy(() => import('./catfall')),
  },
  unavailable: {
    title: 'Игра пока недоступна',
    intro: 'Игра для этого дня появится позже.',
    outro: 'Открытка для этого дня ещё готовится.',
    preview: winterPostcard,
    postcard: winterPostcard,
    icon: 'M12 5v8m0 4v1',
    layout: 'standard',
    Component: lazy(() => import('./unavailable')),
  },
} satisfies Record<string, Entry>

export type GameId = keyof typeof games
