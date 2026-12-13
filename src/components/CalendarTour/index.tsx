import { useLayoutEffect, useRef } from 'react'
import { PrimaryButton } from '../../ui/PrimaryButton'
import { CloseButton, Inner } from '../CalendarDialog/styles'
import { DayCard } from '../DayPreview'
import { PostcardView } from '../Postcard'
import preview from './preview.png'
import postcard from './postcard.png'
import * as S from './styles'

import type { stepsBeforeStart } from './steps'

type Props = {
  steps: readonly (typeof stepsBeforeStart)[number][]
  index: number
  onChange: (index: number | null) => void
}

export function CalendarTour({ steps, index, onChange }: Props) {
  const step = steps[index]
  const last = index === steps.length - 1

  const close = () => onChange(null)
  const advance = () => onChange(last ? null : index + 1)
  const name = step.target
  const won = name === 'won'
  const title = 'Найди подарок'
  const action = 'action' in step ? step.action : undefined
  const dialog = useRef<HTMLDialogElement>(null)
  const spot = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const modal = dialog.current!
    modal.showModal()
    return () => modal.close()
  }, [])

  useLayoutEffect(() => {
    const target = document.querySelector<HTMLElement>(`[data-tour="${name}"]`)
    if (!target) return
    const ring = spot.current!
    dialog.current?.querySelector<HTMLButtonElement>('[data-next]')?.focus({ preventScroll: true })
    const tip = panel.current!
    const example = target.closest('[data-example]')
    const position = () => {
      if (example) target.scrollIntoView({ block: 'nearest' })
      const rect = target.getBoundingClientRect()
      const { clientWidth: width, clientHeight: height } = dialog.current!
      const above = rect.top > height - rect.bottom
      const space = (above ? rect.top : height - rect.bottom) - 30
      Object.assign(ring.style, {
        left: `${rect.left - 5}px`, top: `${rect.top - 5}px`,
        width: `${rect.width + 10}px`, height: `${rect.height + 10}px`,
      })
      tip.style.maxHeight = `${space}px`
      tip.style.top = `${above ? rect.top - tip.offsetHeight - 18 : rect.bottom + 18}px`
      tip.style.left = `${Math.max(12, Math.min(width - tip.offsetWidth - 12, rect.left + (rect.width - tip.offsetWidth) / 2))}px`
    }
    if (!example) target.scrollIntoView({ block: 'nearest' })
    tip.scrollTop = 0
    position()
    const observer = new ResizeObserver(position)
    observer.observe(dialog.current!)
    observer.observe(tip)
    observer.observe(target)
    if (example) observer.observe(example)
    window.addEventListener('resize', position)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', position)
    }
  }, [name])

  return (
    <S.Overlay ref={dialog} aria-labelledby="tour-title" aria-describedby="tour-text" onCancel={close}>
      {(step.screen === 'day' || step.screen === 'postcard') && (
        <S.Example inert aria-hidden="true" data-example key={step.screen}>
          <Inner>
            <CloseButton aria-label="Закрыть">×</CloseButton>
            {step.screen === 'day' ? (
              <DayCard day={1} date={17} title={title}
                intro="Лиза, у меня есть карта, кружка какао и одна маленькая проблема… Куда я спрятал подарок?"
                preview={{ src: preview, alt: 'Лиза изучает инструкцию к адвент-календарю.' }}
                completed={won} onPlay={advance} onPostcard={won ? advance : undefined} />
            ) : (
              <>
                <PostcardView title={title} revealed={name === 'revealed'}
                  outro="Ура, Лиза! Ты распутала все мои каракули. С таким сыщиком ни один подарок не потеряется!"
                  illustration={{ src: postcard, alt: 'Лиза разглядывает пунктирный силуэт подарка.' }}
                  description="Тренировочный подарок — крепкие объятия. За ними загляни ко мне!" />
                <PrimaryButton>К карточке дня</PrimaryButton>
              </>
            )}
          </Inner>
        </S.Example>
      )}
      <S.Spot ref={spot} aria-label={action} aria-hidden={!action} disabled={!action} onClick={advance} />
      <S.Panel ref={panel} aria-live="polite">
        <S.Counter>Шаг {index + 1} из {steps.length}</S.Counter>
        <h2 id="tour-title">{step.title}</h2>
        <p id="tour-text">{step.text}</p>
        <S.Actions>
          {!last && <button onClick={close}>Пропустить</button>}
          {index > 0 && <button onClick={() => onChange(index - 1)}>Назад</button>}
          <PrimaryButton data-next onClick={advance}>{last ? 'Готово' : 'Далее'}</PrimaryButton>
        </S.Actions>
      </S.Panel>
    </S.Overlay>
  )
}
