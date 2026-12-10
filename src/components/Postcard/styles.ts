import styled, { keyframes } from 'styled-components'

const reveal = keyframes`
  from { clip-path: inset(0 0 92%); translate: 0 9px; }
  to { clip-path: inset(0); translate: 0; }
`

const drift = keyframes`
  from { background-position: 0 0, 4px 9px, 13px 1px, 8px 5px, 19px 3px; }
  to { background-position: 26px -17px, -15px 32px, 42px 32px, -23px -14px, 19px 40px; }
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
  }

  figcaption {
    padding: 12px 10px 2px;

    p { font: 400 19px/1.28 Georgia, serif; }
  }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${reveal} .45s cubic-bezier(.2,.75,.25,1) both;
  }
`

export const Title = styled.h2`
  margin: 4px 0 8px;
  font-size: clamp(27px, 5vw, 44px);
`

export const Hint = styled.div`
  position: relative;
  min-height: 44px;
  margin-top: 10px;
  padding: 8px 12px;

  p[aria-hidden='true'] {
    visibility: hidden;
    opacity: 0;
  }

  @media (prefers-reduced-motion: no-preference) {
    p { transition: opacity .28s ease-out; }
  }
`

export const Spoiler = styled.button`
  position: absolute;
  inset: 0;
  border: 0;
  border-radius: 5px;
  background-color: transparent;
  background-image:
    radial-gradient(circle, #51483cd9 .8px, transparent 1.5px),
    radial-gradient(circle, #51483cbf .6px, transparent 1.3px),
    radial-gradient(circle, #51483cb3 1px, transparent 1.8px),
    radial-gradient(circle, #51483c8c .5px, transparent 1.2px),
    radial-gradient(circle, #51483c80 1.2px, transparent 2px);
  background-size: 13px 17px, 19px 23px, 29px 31px, 31px 19px, 37px 37px;
  background-position: 0 0, 4px 9px, 13px 1px, 8px 5px, 19px 3px;

  &:disabled {
    pointer-events: none;
    visibility: hidden;
    opacity: 0;
  }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${drift} 3s linear infinite;
    transition: opacity .28s ease-out, visibility 0s .28s;
  }
`
