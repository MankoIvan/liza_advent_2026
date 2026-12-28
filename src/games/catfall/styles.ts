import styled from 'styled-components'
import portraits from './assets/profiles.jpg'

export const Page = styled.section`
  width: min(100%, 430px, max(244px, calc((100dvh - 232px) * 0.7265)));
  user-select: none;
  -webkit-user-select: none;
  header {
    gap: 0;
    position: relative;
  }
  header h1 {
    font-size: clamp(28px, 4.6dvh, 38px);
    text-align: left;
  }
  header button {
    position: absolute;
    right: 0;
    top: 0;
    min-height: 36px;
    font-size: 14px;
  }
  dl {
    width: 100%;
    justify-content: space-between;
    align-items: center;
    gap: 4px;
  }
  dl div {
    display: flex;
    gap: 4px;
    align-items: center;
  }
  @media (max-width: 360px), (max-height: 700px) {
    dl div {
      display: grid;
      gap: 0;
    }
    dd img {
      width: 26px;
    }
  }
  dd img {
    display: block;
    width: 39px;
  }
  footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 10px 0 5px;
  }
  footer button {
    width: 11.11%;
    padding: 0;
    border: 0;
    background: transparent;
    border-radius: 50%;
  }
  footer button:disabled {
    cursor: default;
  }
  footer img {
    display: block;
    width: 96%;
    margin: auto;
    border-radius: 50%;
    padding: 1px;
  }
  footer [data-goal='true'] {
    outline: 2px solid var(--gold);
    background: #ffd48345;
  }
  footer [data-hidden='true'] {
    filter: brightness(0.32);
    opacity: 0.64;
  }
  small {
    display: block;
    text-align: center;
    color: #ffebc1;
    font-size: 13px;
  }
  @media (max-height: 700px) {
    dl div {
      gap: 3px;
    }
    dt {
      font-size: 11px;
    }
  }
`
export const Board = styled.div`
  position: relative;
  & > section {
    overflow: auto;
    align-content: safe center;
    gap: 6px;
  }
  border: 5px solid #d69857;
  border-top: 0;
  background:
    linear-gradient(#fff5dc50, #ce894633),
    radial-gradient(#a3653324 1px, transparent 1.4px) 0 0/14px 14px,
    #ffeac0;
  border-radius: 14px 14px 22px 22px;
  box-shadow:
    inset 0 -7px 20px #99441635,
    0 5px #9a5c36,
    0 12px 25px #102e2944;
  overflow: hidden;
  canvas {
    width: 100%;
    display: block;
    touch-action: none;
    cursor: crosshair;
  }
  &::before {
    content: '✦';
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: #b5774021;
    font: 100px Georgia;
    pointer-events: none;
  }
`

export const Profile = styled.article`
  text-align: left;
  color: #281e18;
  & > div {
    display: grid;
    grid-template-columns: 55% minmax(0, 1fr);
    align-items: center;
    gap: 4%;
    margin: 8px 0 18px;
  }
  [role='img'] {
    aspect-ratio: 16/9;
    background: url(${portraits}) no-repeat;
    background-size: 300% 300%;
    outline: 1px solid #34271b;
    box-shadow: 2px 3px 0 #52331235;
    transform: rotate(-2deg);
  }
  && h2 {
    margin: 0;
    font:
      900 clamp(17px, 5.2vw, 27px) / 1.02 Georgia,
      serif;
    text-transform: uppercase;
    text-align: center;
    transform: scaleX(0.86) rotate(2deg);
    margin-inline: -8%;
    overflow-wrap: anywhere;
  }
  && p {
    font:
      600 clamp(14px, 4vw, 18px) / 1.35 'Arial Narrow',
      'Helvetica Neue',
      sans-serif;
    text-transform: uppercase;
    text-wrap: pretty;
  }
  && p + p {
    margin: 12px 0 20px;
  }
  span {
    display: inline-block;
    border: 3px double currentColor;
    padding: 5px 8px;
    color: #923e2c;
    font: bold 15px monospace;
    text-transform: uppercase;
    transform: rotate(-6deg);
  }
  button {
    margin: 0 0 0 12px;
    float: right;
  }
  &::after {
    display: block;
    content: '';
    clear: both;
  }
  @media (max-width: 380px) {
    padding-top: 12px;
    & > div {
      grid-template-columns: 1fr;
      gap: 12px;
    }
    [role='img'] {
      width: 90%;
      margin: auto;
    }
    && h2 {
      font-size: 23px;
    }
  }
`
