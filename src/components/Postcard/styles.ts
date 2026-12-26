import styled, { keyframes } from 'styled-components'
import { PrimaryButton } from '../../ui/PrimaryButton'

const reveal = keyframes`
  from { clip-path: inset(0 0 92%); translate: 0 9px; }
  to { clip-path: inset(0); translate: 0; }
`

const drift = keyframes`
  from { background-position: 0 0, 4px 9px, 13px 1px, 8px 5px, 19px 3px; }
  to { background-position: 26px -17px, -15px 32px, 42px 32px, -23px -14px, 19px 40px; }
`

export const Card = styled.figure`
  display: flex;
  flex-direction: column;
  min-height: 0;
  width: min(100%, 580px);
  padding: 6px 6px 13px;
  border: 1px solid #bca57b;
  background: #fff6e1;
  color: var(--ink);

  img {
    display: block;
    width: 100%;
    height: auto;
    flex-shrink: 0;
    max-height: 34dvh;
    object-fit: contain;

    @media (max-height: 650px) { max-height: 25dvh; }
  }

  figcaption {
    display: flex;
    flex-direction: column;
    min-height: 0;
    padding: 12px 10px 2px;

    p { font: 400 19px/1.28 Georgia, serif; }

    @media (max-height: 650px) {
      padding: 6px 4px 0;
      p { font-size: 16px; }
    }
  }

  @media (max-height: 480px) and (orientation: landscape) {
    display: grid;
    grid-template-columns: 32% 1fr;
    grid-template-rows: minmax(0, 1fr) auto;
    padding-bottom: 6px;

    > img { grid-row: 1 / 3; height: 100%; max-height: none; }
    > [role="img"] { align-self: end; }
    figcaption { grid-area: 1 / 2 / 3 / 3; }
    figcaption p { font-size: 15px; }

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
  display: flex;
  flex-direction: column;
  min-height: 60px;
  margin-top: 10px;
  padding: 8px 12px;

  @media (max-height: 650px) {
    &:has(p + :is(a, button)) { margin-top: 4px; padding: 2px 6px; }
  }

  @media (max-height: 480px) {
    margin-top: 4px;
    padding: 2px 6px;
    min-height: 48px;
  }

  p {
    margin: 0;
    overflow-y: auto;
    overscroll-behavior: contain;
    white-space: pre-line;
    overflow-wrap: anywhere;
    color-scheme: light;
  }

  p[aria-hidden='true'] {
    overflow: hidden;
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

export const HintAction = styled(PrimaryButton)`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin: 10px auto 0;

  @media (max-height: 650px) {
    margin-top: 4px;
    padding-inline: 8px;
  }

  width: fit-content;
  font-size: 16px;
  text-decoration: none;
`
