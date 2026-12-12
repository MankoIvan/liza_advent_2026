import styled, { keyframes } from 'styled-components'
import { BackButton } from '../../components/GamePage/styles'
import picture from './assets/tree.png'

export const Board = styled.div`
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  border: 2px solid #99633d;
  outline: 1px solid #dab577;
  user-select: none;
  -webkit-touch-callout: none;
  img { pointer-events: none; }
  &[data-won='true'] > section {
    inset: auto 0 0;
    height: 110px;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    padding: 6px;
    background: #101c16f5;
    h2 { grid-column: 1 / -1; font-size: 24px; }
    button { min-width: 0; width: 100%; padding-inline: 3px; }
  }
`

export const Paper = styled.div`
  container-type: inline-size;
  display: grid;
  place-items: center;
  height: clamp(245px, 100svh - 395px, min(125vw, 580px));
  background: radial-gradient(ellipse, #fff5d8 22%, #ffe1af 85%, #f8cb91);
  box-shadow: inset 0 0 18px #aa5e2a55;
`

export const Tree = styled.div`
  position: relative;
  height: 86%;
  aspect-ratio: 694 / 885;
  background: url(${picture}) center / contain no-repeat;
`

export const Box = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 3px;
  height: 110px;
  padding: 5px;
  background: #784025;
`

export const Toy = styled.button`
  display: grid;
  place-items: center;
  padding: 0;
  border: none;
  background: #472418;
  border-radius: 6px;
  box-shadow: inset 0 2px 6px #240e06;
  touch-action: none;
  cursor: grab;
  img { width: 90%; height: 44px; object-fit: contain; }
  &:active { cursor: grabbing; }
`

export const Ornament = styled.div`
  position: absolute;
  transform: translate(-50%, -50%);
  touch-action: none;
  cursor: grab;
  img { display: block; width: 100%; aspect-ratio: 1; object-fit: contain; }
`

export const Ghost = styled.img`
  position: absolute;
  transform: translate(-50%, -50%);
  aspect-ratio: 1;
  object-fit: contain;
  filter: drop-shadow(0 4px 4px #40200688);
  z-index: 1;
`

const floatUp = keyframes`
  0% { opacity: 0; transform: translate(-50%, -80%); }
  15% { opacity: 1; }
  55% { opacity: .7; }
  100% { opacity: 0; transform: translate(-50%, -175%); }
`

const hold = keyframes`
  to { opacity: 1; }
`

export const Praise = styled.span`
  position: absolute;
  pointer-events: none;
  transform: translate(-50%, -110%);
  white-space: nowrap;
  font: bold 19px/26px Georgia, serif;
  color: #842e0e;
  text-shadow: 0 1px 1px #fff, 0 0 4px #fff7b6;
  background: #fff3bb;
  border-radius: 50%;
  box-shadow: 0 0 8px 5px #fff3bb, 0 0 18px 7px #ffbd34;
  animation: ${floatUp} 1.8s linear both;
  @media (prefers-reduced-motion: reduce) { animation-name: ${hold}; }
`

export const Done = styled(BackButton)`
  background: var(--gold);
  color: var(--ink);
  font-weight: bold;
  &:hover { background: #ffe4a3; }
  &:disabled { opacity: .5; cursor: default; }
`
