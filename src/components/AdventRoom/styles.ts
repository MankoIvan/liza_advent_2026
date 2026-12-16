import styled, { keyframes } from 'styled-components'

const float = keyframes`
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(1px, -2px); }
  55% { transform: translate(-1px, -1px); }
  80% { transform: translate(-1px, 1px); }
`

const ignite = keyframes`
  0%, 44% {
    background: var(--day-locked);
    border-color: #e1bc79;
    color: transparent;
    box-shadow: inset 0 0 0 3px #2b2d28, 0 0 14px #f2b45066;
  }
  58% {
    background: #b65530;
    box-shadow: inset 0 0 0 3px #ffe4a3, 0 0 30px 7px #ffbe55ae;
  }
  78% { background: var(--day-today); color: #fff0cb; }
`

const shake = keyframes`
  0% { transform: translateY(-9px) scale(.36); }
  20% { transform: rotate(-14deg); }
  33% { transform: rotate(12deg); }
  46% { transform: rotate(-9deg); }
  57% { transform: rotate(5deg); }
  66% { transform: rotate(0); }
  83% { opacity: 1; transform: scale(1.05); }
  100% { opacity: 0; transform: scale(1.2); }
`

const release = keyframes`
  to { transform: translateY(-4px) rotate(-32deg); }
`

const scatter = keyframes`
  0% { opacity: 0; transform: scale(.25); }
  12%, 52% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--dx), var(--dy)) rotate(100deg) scale(.35); }
`

const fade = keyframes`
  75% { opacity: 1; }
  100% { opacity: 0; }
`

export const Unlock = styled.span`
  display: none;
  pointer-events: none;

  @media (prefers-reduced-motion: no-preference) {
    display: grid;
    position: absolute;
    inset: 0;
    place-items: center;
    animation: ${fade} 1.8s both;

    svg {
      width: 32px;
      overflow: visible;
      filter: drop-shadow(0 1px 4px #ffbc4266);
      animation: ${shake} 1s ease-in-out both;
    }

    g {
      transform-origin: 8px 20px;
      animation: ${release} .18s .6s ease-out both;
    }

    i {
      position: absolute;
      width: 12px;
      height: 12px;
      background: #fff8ce;
      clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%);
      animation: ${scatter} .85s var(--delay) cubic-bezier(.15,.62,.38,1) both;
    }

    i:nth-child(even) {
      width: 4px;
      height: 4px;
      background: #ffdb74;
      box-shadow: 0 0 6px #ffbf44;
      border-radius: 50%;
      clip-path: none;
    }
  }
`

export const Root = styled.main`
  --gutter: clamp(4px, 0.7vw, 10px);
  padding: var(--gutter);
  overflow: clip;
`

export const Scene = styled.section`
  position: relative;
  isolation: isolate;
  height: max(420px, calc(100svh - 2 * var(--gutter)));
  background: #32251a;
  box-shadow: 0 16px 46px #080b08b0;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    box-shadow: inset 0 0 0 1px #e1b97666, inset 0 0 50px #17140840;
  }

  @media (max-width: 680px) {
    min-height: 505px;
  }
`

export const SceneImage = styled.img`
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 53%;
  inset: 0;

  @media (max-width: 680px) {
    object-position: 57% center;
  }
`

export const Windows = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
`

export const WindowButton = styled.button`
  position: absolute;
  left: var(--x);
  top: var(--y);
  translate: -50% -50%;
  display: grid;
  place-items: center;
  width: 49px;
  height: 53px;
  border-radius: 48% 48% 4px 4px / 36% 36% 4px 4px;
  border: 1px solid #d0a865ae;
  color: #f4ddb3;
  background: #231e16e8;
  box-shadow: inset 0 0 0 3px #211810, 0 4px 10px #100b06af;
  font: 400 25px/1 Georgia, serif;
  font-variant-numeric: lining-nums;

  &[data-state='available'] { background: var(--day-available); border-color: #e9c783; }

  &[data-state='done'] {
    background: var(--day-done);
    box-shadow: inset 0 0 0 3px var(--day-done), inset 0 0 0 4px #ddbe7d91, 0 4px 10px #100b06af;
  }

  &:enabled > svg {
    position: absolute;
    bottom: calc(100% + 2px);
    left: 50%;
    translate: -50% 0;
    padding: 3px;
    border: 1px solid #d0a865;
    border-radius: 50%;
    background: inherit;
  }

  &:enabled:hover {
    border-color: #fff1cb;
    color: #fff6df;
  }

  &:disabled {
    align-content: center;
    gap: 2px;
    padding: 0;
    border-color: #8e90857a;
    background: var(--day-locked);
    color: #c5c5b9;
    box-shadow: inset 0 0 0 3px #2b2d28, 0 4px 10px #100b068a;
    cursor: default;
    font-size: 19px;
  }

  > [role='timer'] {
    position: absolute;
    top: calc(100% + 2px);
    left: 50%;
    translate: -50% 0;
    padding: 2px 5px;
    border-radius: 3px;
    background: #231e16;
    color: #f4ddb3;
    pointer-events: none;
  }

  > [data-final='true'] {
    font-size: 24px;
    padding: 2px 9px;
    box-shadow: 0 0 12px #f6bd5359;
  }

  &[data-state='today'] {
    width: 106px;
    height: 81px;
    align-content: center;
    gap: 3px;
    border-radius: 48% 48% 4px 4px / 28% 28% 4px 4px;
    background: var(--day-today);
    border-color: #f2cd82;
    color: #fff0cb;
    box-shadow: inset 0 0 0 4px #62221f, inset 0 0 0 5px #d8ad6b, 0 6px 19px #0009;
    z-index: 2;
    font-size: 39px;
  }

  small { font: 650 13px/1.2 system-ui, sans-serif; }

  @media (min-width: 681px) and (max-width: 850px) {
    &[data-state='today'] {
      width: 90px;
      height: 68px;
      font-size: 33px;
    }
  }

  @media (max-width: 680px) {
    left: var(--mx);
    top: var(--my);
    width: 44px;
    height: 46px;
    font-size: 21px;

    &[data-state='today'] {
      width: clamp(60px, 17vw, 87px);
      height: 58px;
      font-size: 30px;
    }

    small { font-size: 11px; }
  }

  @media (max-width: 360px) {
    &[data-state='today'] {
      height: 54px;
      font-size: 25px;
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${float} 7s ease-in-out infinite;

    &:nth-child(3n + 1) { animation-delay: -2s; }
    &:nth-child(3n + 2) {
      animation-duration: 8s;
      animation-delay: -5s;
    }

    &&[data-unlocking] {
      animation: ${ignite} 1.8s ease-out both;
    }

    &:not([data-unlocking]):is(:enabled:hover, :focus-visible) { animation-play-state: paused; }
  }
`

export const Lock = styled.svg`
  width: 13px;
  height: 13px;
  stroke-width: 1.4;
`
