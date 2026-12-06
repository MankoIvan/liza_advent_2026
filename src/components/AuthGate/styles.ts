import styled, { keyframes } from 'styled-components'

import paper from '../../assets/envelope-paper.jpg'

const unfold = keyframes`
  from { transform: perspective(1100px) rotateX(0); }
  to { transform: perspective(1100px) rotateX(105deg); }
`
const withdraw = keyframes`
  from { transform: translateY(0); }
  to { transform: translateY(102%); }
`

export const Pocket = styled.div`
  position: absolute;
  inset: 0;
  background: conic-gradient(at 50% 55%, #07160938 0 131deg, transparent 131deg 229deg, #06100940 229deg), url(${paper}) center / 100% 100% #304739;
  clip-path: polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%);
`

export const Flap = styled.div`
  position: absolute;
  inset: 0;
  transform-origin: center top;
  backface-visibility: hidden;
  background: linear-gradient(160deg, #fae3b516, #06261955), url(${paper}) center / 100% 100% #304739;
  clip-path: polygon(0 0, 100% 0, 50% 56%);
`

export const Page = styled.main`
  position: fixed;
  inset: 0;
  z-index: 10;
  display: grid;
  overflow: auto;
  padding: 114px 22px 38px;
  place-items: safe center;
  isolation: isolate;
  @media (min-aspect-ratio: 1/1) {
    ${Flap}, ${Pocket} { background-size: 100% 100%, 55% auto; background-repeat: no-repeat, repeat-x; }
    ${Flap} { background-position: center, center top; }
    ${Pocket} { background-position: center, center bottom; }
  }

  &[data-opening='true'] {
    overflow: hidden;
    ${Flap} { animation: ${unfold} 680ms ease-in both; }
    ${Pocket} { animation: ${withdraw} 680ms 320ms cubic-bezier(.55,.02,.8,.55) both; }
    form { opacity: 0; transform: translateY(10px); transition-delay: 160ms; }
    form::before { transform: translate(-50%, -10px) rotate(-5deg); }
  }

  @media (prefers-reduced-motion: reduce) {
    &[data-opening='true'] > div { animation-duration: 1ms; animation-delay: 0s; }
  }
`

export const Form = styled.form`
  position: relative;
  display: grid;
  gap: 16px;
  width: min(100%, 350px);
  padding: 27px clamp(22px, 5vw, 34px) 30px;
  --stud: radial-gradient(circle, #fff0b3 0 1px, #af823d 2px, #654118 3px, transparent 4px);
  color: #342416;
  background: var(--stud) left 9px top 9px / 10px 10px no-repeat,
    var(--stud) right 9px top 9px / 10px 10px no-repeat,
    var(--stud) left 9px bottom 9px / 10px 10px no-repeat,
    var(--stud) right 9px bottom 9px / 10px 10px no-repeat,
    repeating-linear-gradient(3deg, transparent 0 2px, #5940200a 3px, transparent 4px),
    radial-gradient(ellipse at 95% 96%, #44382599, transparent 43%),
    linear-gradient(118deg, #6d472a, #d7ae6c 24%, #b98e55 51%, #c79b5d 73%, #745032);
  border: 3px ridge #d3ac70;
  border-radius: 30px 30px 44px 44px / 24px 24px 30px 30px;
  &::before {
    content: '';
    position: absolute;
    bottom: calc(100% + 2px);
    left: 50%;
    transform: translateX(-50%);
    width: 39%;
    height: 66px;
    box-sizing: border-box;
    padding: 15px 15px 0;
    border-radius: 46% 46% 0 0 / 78% 78% 0 0;
    background: linear-gradient(156deg, #e1bb78 2%, transparent 32%, #34271c80 90%),
      repeating-linear-gradient(8deg, transparent 0 3px, #5d40231a 4px),
      linear-gradient(90deg, #584029, #c49a60 5%, #6a492d 13%, #a77b49 32%,
        #caa36c 43%, #855d38 72%, #513b29 89%, #ae8655 96%, #533b26);
    mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
    mask-composite: exclude;
    transform-origin: 15% bottom;
    transition: transform 180ms ease-out;
  }
  &::after {
    content: '';
    position: absolute;
    bottom: calc(100% - 1px);
    left: 50%;
    width: calc(39% + 6px);
    height: 7px;
    transform: translateX(-50%);
    --socket: linear-gradient(#67482d, #dbb578 32%, #927044 55%, #4e3624);
    background: var(--socket) left / 21px 100% no-repeat,
      var(--socket) right / 21px 100% no-repeat;
    pointer-events: none;
  }
  outline: 1px solid #bba579;
  outline-offset: -7px;
  box-shadow: inset 0 2px 3px #fff0c4, inset 0 -4px 6px #75502c, 3px 14px 18px #0b190fb0;
  transition: opacity 200ms, transform 200ms;


`

export const Field = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: clamp(3px, 1vw, 6px);

  &:focus-within [data-current='true'] {
    outline: 2px solid #fff0c5;
    outline-offset: 1px;
  }
`

export const Segment = styled.span`
  display: grid;
  place-items: center;
  height: 52px;
  border: 2px solid #866039;
  border-radius: 9px;
  background: linear-gradient(#302619, #503b27 48%, #392b1d);
  box-shadow: inset 0 4px 7px #140e08, 0 2px 1px #f1cc8d;
  color: #ffedc9;
  font-size: 24px;
`

export const Input = styled.input`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: text;
  font: inherit;
`

export const Submit = styled.button`
  position: relative;
  min-height: 55px;
  margin: 2px 5px 5px;
  padding: 10px 30px;
  border: 2px solid #7c582e;
  border-radius: 20px 20px 26px 26px;
  background: linear-gradient(#edcf92, #d3aa65 42%, #b2884e 82%, #cda66a);
  box-shadow: inset 0 2px 1px #ffecb9, inset 0 -3px 3px #916936,
    0 4px 0 #694624, 0 6px 0 #45311e, 0 8px 7px #3c271a88;
  color: #332313;
  font: 700 19px Georgia, serif;
  text-shadow: 0 1px #ead09d;
  &::before, &::after {
    content: '';
    position: absolute;
    top: calc(50% - 3px);
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: radial-gradient(at 35% 25%, #f7db98, #926936 65%, #664727);
    box-shadow: 0 1px 1px #5d4127;
  }
  &::before { left: 12px; }
  &::after { right: 12px; }
  &:enabled:active {
    transform: translateY(3px);
    box-shadow: inset 0 1px 3px #9e733e, 0 2px 0 #51381f;
  }
  &:disabled { cursor: wait; }
`

export const Error = styled.p`
  color: #30150b;
  text-align: center;
  font-size: 14px;
`

export const WelcomePicture = styled.img`
  display: block;
  width: 100%;
  max-height: 55dvh;
  object-fit: contain;
  margin: 0 auto 14px;
`

export const WelcomeSubtitle = styled.p`
  color: var(--wine);
  font: italic 19px/1.3 Georgia, serif;
`
