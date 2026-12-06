import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import * as S from './styles'

type Props = {
  date: number
  children: ReactNode
  onBack: () => void
}

export function GamePage({ date, children, onBack }: Props) {
  const main = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [])

  return (
    <S.Page aria-labelledby="game-page-title" tabIndex={-1} ref={main}>
      <S.Header>
        <S.BackButton type="button" onClick={onBack}>В гостиную</S.BackButton>
        <p>{date} декабря</p>
      </S.Header>
      <S.Content>{children}</S.Content>
    </S.Page>
  )
}
