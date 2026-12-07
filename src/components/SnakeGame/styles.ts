import styled, { keyframes } from 'styled-components'
import face from '../../assets/snake/face.jpg'
import { size } from './game'

export const Game = styled.section`
  width: min(calc(100vw - 12px), 640px, max(300px, 72svh));
  justify-self: center;
  display: grid;
  gap: 8px;
  p { color: #e4d5b0; font-size: .92rem; text-wrap: pretty; }
  .sweet { clip-path: polygon(38% 1%, 99% 1%, 94% 14%, 93% 85%, 99% 94%, 99% 99%, 38% 99%, 38% 94%, 45% 85%, 22% 92%, 10% 88%, 1% 51%, 18% 27%, 24% 19%, 39% 13%, 44% 15%, 38% 5%); }
  .soap { clip-path: polygon(1% 21%, 85% 12%, 98% 22%, 99% 74%, 8% 88%, 4% 75%); }
`

export const Heading = styled.header`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  h1 { font: 400 clamp(36px, 7vw, 56px)/1 Georgia, serif; }
  div { display: flex; gap: 10px; align-items: baseline; }
  small { color: #e4d5b0; }
  output[data-completed="true"] { color: #a6e7b6; }
  output { color: var(--gold); font: 500 20px Georgia, serif; font-variant-numeric: tabular-nums; }
`

export const Board = styled.div`
  position: relative;
  aspect-ratio: 1;
  border: 3px double #c8a871;
  border-radius: 4px;
  overflow: hidden;
  touch-action: none;
  user-select: none;
  background-color: #203d34;
  background-image: radial-gradient(#e2e7da55 1px, transparent 1.5px),
    conic-gradient(#ffffff06 25%, transparent 0 50%, #ffffff06 0 75%, transparent 0);
  background-size: ${100 / size}% ${100 / size}%, ${200 / size}% ${200 / size}%;
`

const float = keyframes`
  from { transform: translateY(2%) rotate(-6deg); }
  to { transform: translateY(-5%) rotate(6deg); }
`

export const Body = styled.svg`
  position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
`

export const Cell = styled.div`
  position: absolute;
  width: ${100 / size}%; height: ${100 / size}%;
  display: grid; grid-template: minmax(0, 1fr) / minmax(0, 1fr); place-items: center; pointer-events: none;
  img { width: auto; max-width: 100%; height: 100%; }
  .soap { width: 74%; height: 74%; object-fit: contain; }
  @media (prefers-reduced-motion: no-preference) {
    img { animation: ${float} 1.35s ease-in-out infinite alternate; }
    .soap { animation-duration: 1.8s; animation-delay: -.7s; animation-direction: alternate-reverse; }
  }
`

const drain = keyframes`
  from { stroke-dashoffset: var(--elapsed); }
  to { stroke-dashoffset: calc(var(--elapsed) + 1px); }
`

export const Countdown = styled.svg`
  position: absolute; inset: 0; width: 100%; height: 100%;
  transform: rotate(-90deg); fill: none; stroke: var(--gold); stroke-width: 1.5;
  circle { stroke-dashoffset: var(--elapsed); }
  @media (prefers-reduced-motion: no-preference) {
    circle { animation: ${drain} 1s linear forwards; }
  }
`

const chew = keyframes`
  50% { transform: translateY(9%) rotate(4deg); }
`
export const Face = styled.div`
  position: relative; width: 106%; height: 106%; z-index: 1;
  &[data-direction="left"] { transform: scaleX(-1); }
  &[data-direction="up"] { transform: rotate(-75deg); }
  &[data-direction="down"] { transform: rotate(75deg); }
  span { position: absolute; inset: 0; background: url(${face}) center / 100% 100%; }
  span:first-child { clip-path: polygon(3% 77%,8% 46%,15% 26%,28% 11%,47% 4%,64% 5%,76% 12%,88% 28%,97% 34%,98% 48%,92% 55%,91% 64%,87% 70%,69% 74%,51% 75%,37% 81%,16% 84%); }
  span:last-child { clip-path: polygon(3% 77%,16% 84%,37% 81%,51% 75%,69% 74%,87% 70%,91% 64%,94% 76%,90% 87%,79% 94%,59% 96%,37% 94%,14% 96%); transform-origin: 26% 76%; }
  &[data-playing="true"] span:last-child { animation: ${chew} 420ms ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) { &[data-playing] span:last-child { animation: none; } }
`

export const PostcardButton = styled.button`
  justify-self: center; padding: 8px 12px; min-height: 44px;
  background: transparent; border: 1px solid #aa915e; color: var(--gold); border-radius: 4px;
`

export const Legend = styled.div`
  display: flex; justify-content: center; gap: 24px; color: var(--paper);
  span { display: flex; align-items: center; gap: 6px; font-variant-numeric: tabular-nums; }
  img { width: auto; height: 26px; }
`
