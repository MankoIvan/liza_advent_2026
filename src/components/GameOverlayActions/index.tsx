import { createPortal } from 'react-dom'
import { CalendarDialog } from '../CalendarDialog'
import { PrimaryButton } from '../../ui/PrimaryButton'
import { useState, type ReactNode, type Ref } from 'react'
import brassLock from '../../assets/brass-lock.svg'
import { BackButton } from '../GamePage/styles'
import { Actions, FinishButton, PostcardButton, Rules } from './styles'

type Props = {
  completed: boolean
  children: ReactNode
  phase: 'ready' | 'paused' | 'finished' | 'won' | 'lost' | 'full' | 'stopped'
  onPlay: () => void
  onFinish: () => void
  onPostcard?: () => void
  actionRef?: Ref<HTMLButtonElement>
}

export function GameOverlayActions({ phase, onPlay, onFinish, onPostcard, actionRef, completed, children }: Props) {
  const [showRules, setShowRules] = useState(phase === 'ready' && !completed)
  const closeRules = () => setShowRules(false)
  const label = phase === 'ready' ? 'Начать игру' : phase === 'paused' ? 'Продолжить' : 'Сыграть ещё'
  return <Actions>
    <BackButton type="button" ref={actionRef} onClick={onPlay}>{label}</BackButton>
    <BackButton type="button" aria-haspopup="dialog" onClick={() => setShowRules(true)}>Правила</BackButton>
    <PostcardButton type="button" disabled={!onPostcard} onClick={onPostcard}>
      Открыть открытку
      {!onPostcard && <img src={brassLock} alt="" width="24" height="31" />}
    </PostcardButton>
    {phase === 'paused' && <FinishButton type="button" onClick={onFinish}>Завершить игру</FinishButton>}
    {showRules && createPortal(
      <CalendarDialog screen="rules" onClose={closeRules}>
        <h2 id="dialog-title">Правила</h2>
        <Rules>{children}</Rules>
        <PrimaryButton type="button" onClick={closeRules}>Понятно</PrimaryButton>
      </CalendarDialog>,
      document.body,
    )}
  </Actions>
}
