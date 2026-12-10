import styled, { keyframes } from 'styled-components'
import picture from './assets/board.jpg'

export const Board = styled.div`
  position: relative;
  justify-self: center;
  width: min(100%, max(280px, 100svh - 270px));
  aspect-ratio: 1;
  border: 5px solid #714024;
  border-radius: 6px;
  outline: 1px solid #c59e64;
  background: #352216;
  box-shadow: inset 0 3px 12px #120b08;
  user-select: none;

  &&[data-won='true'] > section {
    @media (prefers-reduced-motion: no-preference) { animation-delay: 2600ms; }
    inset: auto 0 0;
    grid-template-columns: 1fr 1fr;
    gap: 6px;
    padding: 10px 6px;
    background: #101c16ed;
    h2, p { grid-column: 1 / -1; }
    h2 { font-size: clamp(21px, 5vw, 30px); }
    button { min-width: 0; width: 100%; padding-inline: 4px; }
  }
`

const uncover = keyframes`
  from { clip-path: circle(0% at 87.5% 87.5%); }
  to { clip-path: circle(125% at 87.5% 87.5%); }
`

const glow = keyframes`
  from { transform: scale(0); }
  85% { opacity: 1; }
  to { opacity: 0; transform: scale(1); }
`

const twinkle = keyframes`
  0%, 100% { opacity: 0; transform: scale(.2); }
  40% { opacity: 1; transform: scale(1); }
`

export const FinishedPicture = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  img { display: block; width: 100%; height: 100%; }

  @media (prefers-reduced-motion: no-preference) {
    img { animation: ${uncover} 1100ms ease-in-out 150ms backwards; }
    &::before {
      content: '';
      position: absolute;
      z-index: 1;
      inset: -37.5% auto auto -37.5%;
      width: 250%;
      height: 250%;
      background: radial-gradient(closest-side, transparent 87%, #ffda8277 97%, #fff5c7cc 99%, transparent);
      animation: ${glow} 1100ms ease-in-out 150ms both;
    }
    &::after {
      content: '✦';
      position: absolute;
      left: 27%;
      top: 9%;
      color: #fffdeb;
      font-size: clamp(24px, 7vw, 38px);
      filter: drop-shadow(0 0 5px #ffbb42);
      animation: ${twinkle} 850ms ease-out 950ms both;
    }
  }
`

export const Tile = styled.button`
  position: absolute;
  inset: 0 auto auto 0;
  width: 25%;
  height: 25%;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: url(${picture}) 0 0 / 400% 400%;
  box-shadow: inset 0 0 0 1px #452310, inset 0 -3px 3px #50280b88;
  touch-action: none;
  &:focus-visible { z-index: 1; outline-offset: -3px; }
  &::after {
    content: attr(data-number);
    position: absolute;
    top: 4px;
    left: 4px;
    width: 1.55em;
    border-radius: 50%;
    font: bold clamp(13px, 3.7vw, 18px)/1.55 Georgia, serif;
    color: #fff4d5;
    background: #522015eb;
  }
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 140ms ease-out;
  }
`
