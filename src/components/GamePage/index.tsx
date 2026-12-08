import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import * as S from './styles'

type Props = {
  backLabel: string
  layout: 'standard' | 'compact'
  date: number
  children: ReactNode
  onBack: () => void
}

export function GamePage({ backLabel, layout, date, children, onBack }: Props) {
  const main = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [])

  return (
    <S.Page data-layout={layout} aria-labelledby="game-page-title" tabIndex={-1} ref={main}>
      <S.Header>
        <S.BackButton type="button" onClick={onBack}>{backLabel}</S.BackButton>
        <p>{date} декабря</p>
      </S.Header>
      <S.Content>{children}</S.Content>
    </S.Page>
  )
}
