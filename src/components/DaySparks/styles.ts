import styled, { keyframes } from 'styled-components'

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

export const Sparks = styled.span`
  display: none;

  @media (prefers-reduced-motion: no-preference) {
    display: block;
    position: absolute;
    inset: var(--spark-inset, -10px);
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
