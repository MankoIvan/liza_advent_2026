import { getDayState } from '../../calendar/dayState'
import type { DayNumber } from '../../calendar/days'

export const steps = [
  {
    screen: 'room', target: 'window', title: 'Окошко дня', action: 'Открыть учебное окошко',
    text: 'С 17 декабря каждую полночь по Москве в гостиной открывается новое окошко. Попробуй нажать на окошко № 1.',
  },
  {
    screen: 'day', target: 'preview', title: 'Карточка дня',
    text: 'Здесь тебя ждут название игры, картинка и короткое вступление. Для примера я придумал игру «Найди подарок».',
  },
  {
    screen: 'day', target: 'locked', title: 'Открытка под замком',
    text: 'За этой кнопкой спрятана открытка. Чтобы снять замочек, нужно победить в игре.',
  },
  {
    screen: 'day', target: 'play', title: 'Начнём игру?', action: 'Играть',
    text: 'Нажми «Играть». В этой тренировке одного нажатия хватит для победы.',
  },
  {
    screen: 'day', target: 'won', title: 'Теперь можно открыть!', action: 'Открыть открытку',
    text: 'Замочек исчез. Нажми «Открыть открытку», чтобы узнать, где искать подарок.',
  },
  {
    screen: 'postcard', target: 'picture', title: 'Твоя открытка',
    text: 'У каждой игры своя открытка. После победы ты всегда сможешь вернуться к ней через зелёное окошко в гостиной.',
  },
  {
    screen: 'postcard', target: 'hint', title: 'А где подарок?', action: 'Показать подсказку к подарку',
    text: 'Под поздравлением спрятана подсказка. Нажми на точки, чтобы её прочитать.',
  },
  {
    screen: 'postcard', target: 'revealed', title: 'Вот и подсказка!',
    text: 'В настоящей открытке здесь будет подсказка к подарку дня. А теперь вернёмся в гостиную.',
  },
  {
    screen: 'room', target: 'info', title: 'Вернуться к инструкции',
    text: 'Нажми «i», если захочешь перечитать моё письмо или пройти тренировку ещё раз.',
  },
  {
    screen: 'room', target: 'view', title: 'Ещё есть список',
    text: 'Здесь можно посмотреть все дни по порядку. Из списка тоже можно запускать игры и перечитывать открытые открытки.',
  },
] as const

export const stepsBeforeStart = [
  ...steps,
  {
    screen: 'list', target: 'countdown', title: 'Осталось дождаться старта',
    text: 'Лиза, теперь ты всё знаешь! Первое окошко откроется 17 декабря в полночь по Москве. А здесь видно, сколько осталось ждать.',
  },
] as const

export function tourDayState(index: number) {
  const { target, screen } = steps[index]
  const wins = new Set(target === 'window' || (screen === 'day' && target !== 'won') ? [] : [1])
  return (day: DayNumber) => ({
    ...getDayState(day, 1, 1, wins, 'user'),
    countdown: false,
    icon: null,
  })
}
