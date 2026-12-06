import styled, { keyframes } from 'styled-components'

const float = keyframes`
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(1px, -2px); }
  55% { transform: translate(-1px, -1px); }
  80% { transform: translate(-1px, 1px); }
`

const twinkle = keyframes`
  0%, 30%, 72%, 100% {
    opacity: 0;
    transform: translateY(2px) scale(.5);
  }

  48% {
    opacity: .9;
    transform: translateY(-2px) scale(1);
  }

  71% {
    opacity: 0;
    transform: translateY(-5px) scale(.6);
  }
`

export const Root = styled.main`
  width: min(1160px, calc(100% - 64px));
  margin-inline: auto;

  @media (max-width: 680px) {
    width: min(100% - 26px, 590px);
  }
`

export const Heading = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px 24px;
  padding: 23px 0 17px;

  h1 {
    font: 400 clamp(34px, 4.3vw, 63px)/.98 Georgia, serif;
    letter-spacing: -.032em;
  }

  p {
    color: #d1c39f;
    font-size: 14px;
    white-space: nowrap;
  }

  @media (max-width: 680px) {
    flex-wrap: wrap;
    padding: 15px 0 13px;
    gap: 5px 17px;

    h1 { font-size: clamp(33px, 8.5vw, 44px); }
  }
`

export const Scene = styled.section`
  position: relative;
  isolation: isolate;
  height: clamp(565px, 75svh, 740px);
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
    height: clamp(505px, 71svh, 660px);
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

  &[data-state='available'] { border-color: #e9c783; }

  &[data-state='done'] {
    background: #324333;
    box-shadow: inset 0 0 0 3px #324333, inset 0 0 0 4px #ddbe7d91, 0 4px 10px #100b06af;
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
    background: #343631ed;
    color: #c5c5b9;
    box-shadow: inset 0 0 0 3px #2b2d28, 0 4px 10px #100b068a;
    cursor: default;
    font-size: 19px;
  }

  &[data-state='today'] {
    width: 106px;
    height: 81px;
    align-content: center;
    gap: 3px;
    border-radius: 48% 48% 4px 4px / 28% 28% 4px 4px;
    background: #782f29;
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

    &:enabled:hover,
    &:focus-visible { animation-play-state: paused; }
  }
`

export const Sparks = styled.span`
  display: none;

  @media (prefers-reduced-motion: no-preference) {
    display: block;
    position: absolute;
    inset: -10px;
    pointer-events: none;

    > span {
      position: absolute;
      left: var(--spark-x);
      top: var(--spark-y);
      width: var(--spark-size);
      height: var(--spark-size);
      translate: -50% -50%;
      background: #ffe3a8;
      clip-path: polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%);
      opacity: 0;
      animation: ${twinkle} var(--spark-duration) ease-in-out var(--spark-delay) infinite;
    }
  }
`

export const Lock = styled.svg`
  width: 13px;
  height: 13px;
  stroke-width: 1.4;
`

export const Caption = styled.footer`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px 24px;
  padding: 12px 0 22px;
  color: #d1c39f;
  font-size: 14px;

  @media (max-width: 680px) {
    gap: 9px;
    padding-top: 7px;
    font-size: 13px;
  }
`

export const DayButton = styled.button`
  min-height: 44px;
  padding: 8px 0;
  border: 0;
  color: var(--gold);
  background: none;
  text-decoration: underline;
  text-underline-offset: 4px;
`
