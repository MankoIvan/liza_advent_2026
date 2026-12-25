import styled, { keyframes } from 'styled-components'

export const Board = styled.div`
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 2px solid #99502c;
  border-radius: 16px;
  background:
    radial-gradient(ellipse at 44% 15%, #fff3c9, transparent 70%),
    repeating-linear-gradient(90deg, #fff1 0 5%, transparent 5% 10%),
    #e7a369;
  &[data-won=true] > section { animation-delay: 1450ms; }
  box-shadow: inset 0 0 28px #84391445;
`

export const Row = styled.div`
  display: flex;
  container-type: inline-size;
  position: relative;
  margin: max(44px, 12cqw) 2% max(55px, 14cqw);
  height: max(235px, 69cqw);
  &::after {
    content: '';
    position: absolute;
    top: 100%;
    inset-inline: -3%;
    height: 4cqw;
    background: linear-gradient(#ffcc81 20%, #c37b44 24%, #ac5832);
    border-block: 2px solid #693821;
    box-shadow: 0 9px 8px #62241155;
  }
`

export const Slot = styled.div`
  width: calc(100% / 7);

  border-radius: 40px 40px 0 0;
  background: radial-gradient(ellipse 50% 4px at bottom, #54230d99, transparent);
  &[data-target=true] { background-color: #fff4bf99; }
`

const bounce = keyframes`
  0%, 100% { translate: 0 0; }
  30% { translate: 0 -4cqw; }
  65% { translate: 0 0; }
  80% { translate: 0 -0.8cqw; }
`

const shine = keyframes`
  0% { opacity: 0; scale: .2; rotate: -25deg; }
  30% { opacity: 1; scale: 1.2; rotate: 8deg; }
  55% { opacity: 1; scale: 1; rotate: 0deg; }
  100% { opacity: 0; scale: .65; translate: 0 -4cqw; }
`

export const Star = styled.span`
  position: absolute;
  z-index: 2;
  top: 4%;
  left: 50%;
  transform: translateX(-50%);
  transform-origin: left center;
  pointer-events: none;
  color: #ffcf38;
  font-size: 15cqw;
  line-height: 1;
  -webkit-text-stroke: 2px #8f4617;
  filter: drop-shadow(0 0 10px #fffac0);
  opacity: 0;
  &::before, &::after {
    content: '✦';
    font-size: 6cqw;
    color: #fffbc7;
    position: absolute;
    top: 30%;
    left: -80%;
    text-shadow: -8cqw -2cqw #fff3a5, -14cqw 4cqw #ffd154;
    -webkit-text-stroke: 0;
  }
  &::after { left: 135%; transform: scaleX(-1); }
  animation: ${shine} 1150ms 220ms ease-out both;
  &[data-paused=true] { animation-play-state: paused; }
  /* Сохраняем событие окончания для возврата полки без движения. */
  @media (prefers-reduced-motion: reduce) {
    animation-duration: 0s;
    animation-delay: 0s;
  }
`

export const Root = styled.svg`
  position: absolute;
  top: 97%;
  left: 18%;
  width: 64%;
  opacity: 0;
  transform-origin: center top;
  [data-bare=true] & { opacity: 1; }
  @media (prefers-reduced-motion: no-preference) {
    transition: opacity 120ms;
    [data-bare=true] & { transition-delay: 65ms; }
  }
`

export const Sprite = styled.span`
  position: absolute;
  inset: 0;
  background-repeat: no-repeat;
`

export const Art = styled.span`
  position: absolute;
  inset: 0;
  pointer-events: none;
  transform-origin: center bottom;
  [data-raised=true] & { filter: drop-shadow(0 5px 3px #51260755); }
  @media (prefers-reduced-motion: no-preference) {
    transition: rotate 250ms ease, filter 200ms;
    [data-bare=true] & { rotate: -5deg; }
  }
`

export const Item = styled.button`
  position: absolute;
  left: 0;
  width: calc(100% / 7);
  padding: 0;
  border: none;
  background: transparent;
  touch-action: none;
  user-select: none;
  cursor: grab;
  &[data-held=true] { cursor: grabbing; }
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 320ms cubic-bezier(.2,.8,.24,1), bottom 340ms cubic-bezier(.24,.86,.35,1.08);
    &[data-held=true] { transition-duration: 0s, 240ms; }
    [data-solved=true] & { animation: ${bounce} 540ms ease-in-out; }
    [data-paused=true] & { animation-play-state: paused; }
  }
`

export const Modes = styled.fieldset`
  display: flex;
  width: min(100%, 290px);
  margin: 0;
  padding: 0;
  border: none;
  gap: 6px;

  label {
    display: flex;
    position: relative;
    align-items: center;
    justify-content: center;
    flex: 1;
    gap: 8px;
    min-height: 48px;
    border: 1px solid #a68f62;
    border-radius: 5px;
    background: #19281e;
    color: #f3dfb5;
    cursor: pointer;
  }
  label:has(:checked) {
    background: #f5deab;
    color: #312111;
    border-color: #fff3c8;
  }
  label:focus-within { outline: 2px solid var(--gold); outline-offset: 2px; }
  input { position: absolute; opacity: 0; width: 1px; height: 1px; }
  label > span { position: relative; width: 20px; height: 38px; }
`
