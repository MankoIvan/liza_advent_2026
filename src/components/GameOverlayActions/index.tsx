import type { Ref } from 'react'
import brassLock from '../../assets/brass-lock.svg'
import { BackButton } from '../GamePage/styles'
import { PostcardButton } from './styles'

type Props = {
  phase: 'ready' | 'paused' | 'finished' | 'won' | 'lost' | 'full'
  onPlay: () => void
  onPostcard?: () => void
  actionRef?: Ref<HTMLButtonElement>
}

export function GameOverlayActions({ phase, onPlay, onPostcard, actionRef }: Props) {
  const label = phase === 'ready' ? 'Начать игру' : phase === 'paused' ? 'Продолжить' : 'Сыграть ещё'
  return <>
    <BackButton type="button" ref={actionRef} onClick={onPlay}>{label}</BackButton>
    <PostcardButton type="button" disabled={!onPostcard} onClick={onPostcard}>
      Открыть открытку
      {!onPostcard && <img src={brassLock} alt="" width="24" height="31" />}
    </PostcardButton>
  </>
}
