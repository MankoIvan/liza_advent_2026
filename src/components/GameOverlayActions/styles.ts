import styled from 'styled-components'
import { BackButton } from '../GamePage/styles'

export const Actions = styled.div`
  display: grid;
  width: min(100%, 290px);
  gap: 8px;
  && > button { min-width: 0; padding-inline: 8px; }
`

export const Rules = styled.div`
  text-align: left;
  text-wrap: pretty;
  p + p { margin-top: 14px; }
`

export const PostcardButton = styled(BackButton)`
  position: relative;
  margin-top: 12px;
  img {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  &:disabled { cursor: default; }
`

export const FinishButton = styled(BackButton)`
  justify-self: center;
  width: min(158px, 100%);
  margin-top: 2px;
`
