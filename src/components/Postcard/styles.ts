import styled, { keyframes } from 'styled-components'
import { BackButton, Title as GameTitle } from '../GamePage/styles'

const reveal = keyframes`
  from { clip-path: inset(0 0 92%); translate: 0 9px; }
  to { clip-path: inset(0); translate: 0; }
`

export const Card = styled.figure`
  width: min(100%, 580px);
  padding: 6px 6px 13px;
  border: 1px solid #bca57b;
  background: #fff6e1;
  color: var(--ink);

  img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 1.72;
    object-fit: cover;
    object-position: center 56%;
  }

  figcaption {
    padding: 12px 10px 2px;

    p { font: 400 19px/1.28 Georgia, serif; }
  }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${reveal} .45s cubic-bezier(.2,.75,.25,1) both;
  }
`

export const Title = styled(GameTitle)`
  margin: 4px 0 8px;
  font-size: clamp(27px, 5vw, 44px);
`

export const RewardNote = styled.p`
  margin-top: 12px;
  color: #e4d5b0;
`

export const RewardButton = styled(BackButton)`
  margin-top: 14px;
`
