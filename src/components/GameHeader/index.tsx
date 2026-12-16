import type { ReactNode, Ref } from 'react'
import { BackButton, Title } from '../GamePage/styles'
import { Header, Row } from './styles'

type Props = {
  title: string
  scoreLabel?: string
  score: ReactNode
  secondary?: { label: string; value: ReactNode }
  record?: string | number | null
  extra?: { label: string; value: ReactNode }
  onPause?: () => void
  pauseRef?: Ref<HTMLButtonElement>
}

export function GameHeader({ title, scoreLabel = 'Очки', score, secondary, record, extra, onPause, pauseRef }: Props) {
  return <Header>
    <Title id="game-page-title">{title}</Title>
    <Row>
      <dl>
        <div><dt>{scoreLabel}</dt><dd><output aria-label={scoreLabel}>{score}</output></dd></div>
        {secondary && <div><dt>{secondary.label}</dt><dd><output aria-label={secondary.label}>{secondary.value}</output></dd></div>}
        {record !== undefined && <div><dt>Рекорд</dt><dd>{record ?? '—'}</dd></div>}
        {extra && <div><dt>{extra.label}</dt><dd>{extra.value}</dd></div>}
      </dl>
      {onPause && <BackButton type="button" ref={pauseRef} onClick={onPause}>Пауза</BackButton>}
    </Row>
  </Header>
}
