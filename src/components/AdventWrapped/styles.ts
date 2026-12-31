import styled, { keyframes } from 'styled-components'

const spark = keyframes`
  0%, 100% { opacity: .14; }
  50% { opacity: .75; transform: scale(1.2) rotate(25deg); }
`
const turn = keyframes`
  from { opacity: 0; transform: translateX(var(--direction, 5%)) rotateY(-7deg); }
`
const rise = keyframes`
  from { opacity: 0; transform: translateY(18px); }
`

export const Show = styled.main`
  --base: #65172b;
  --shine: #ffce82;
  --text: #fff2d6;
  &[data-color=ink] { --base: #181927; --shine: #f9cc91; }
  &[data-color=fir] { --base: #073932; --shine: #f5ce85; }
  &[data-color=paper] { --base: #f8eaca; --text: #30221d; --shine: #8b2633; color-scheme: light; }
  --space: clamp(12px, 2.4vmin, 26px);
  --control: clamp(44px, 7dvh, 60px);
  position: fixed;
  inset: 0;
  isolation: isolate;
  overflow: auto;
  overscroll-behavior: contain;
  color: var(--text);
  background: var(--base);
  transition: background-color .42s ease, color .42s;
  display: grid;
  padding: max(env(safe-area-inset-top), var(--space)) max(env(safe-area-inset-right), var(--space)) max(env(safe-area-inset-bottom), var(--space)) max(env(safe-area-inset-left), var(--space));
  grid-template-rows: var(--control) 1fr var(--control);
  font-family: Georgia, 'Times New Roman', serif;
  -webkit-user-select: none;
  user-select: none;
  &::before {
    content: '';
    position: absolute;
    inset: calc(var(--space) * .55);
    z-index: -1;
    border: 1px solid var(--shine);
    opacity: .36;
    pointer-events: none;
  }
  button { color: inherit; background: none; padding: 0; border: 0; touch-action: manipulation; }
  button:focus-visible { outline: 3px solid var(--shine); outline-offset: 3px; }
  &[data-paused=true] * { animation-play-state: paused !important; }
  &[data-still=true] article, &[data-still=true] article :is(h1, em, p, .photo, .album button, .calendar span, .stack, .note, .stamp b, .arch, .snapshot, .checkout span, .tree span, .boss, .ticket, .ticket b, .checks span) {
    animation: none !important;
  }
  @media (prefers-reduced-motion: reduce) {
    &, & * { animation: none !important; transition: none !important; }
    & [data-count] { opacity: 1; }
  }
`

export const Sky = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  z-index: -1;
  pointer-events: none;
  color: var(--shine);
  i {
    position: absolute;
    width: 3px;
    height: 3px;
    opacity: .32;
    background: currentColor;
    border-radius: 100%;
    animation: ${spark} 5s infinite;
  }
  i:nth-child(4n) {
    width: clamp(8px,1vw,16px);
    height: auto;
    aspect-ratio: .75;
    clip-path: polygon(50% 0,58% 40%,100% 50%,58% 60%,50% 100%,42% 60%,0 50%,42% 40%);
  }
  svg { position: absolute; width: min(21vw,26dvh,300px); opacity: .6; }
  svg:nth-of-type(even) { right: 0; transform: scaleX(-1); }
  svg:nth-of-type(n+3) { bottom: 0; transform: scaleY(-1); }
  svg:last-child { transform: scale(-1); }
  @media (max-width: 700px), (max-height: 500px) { svg { width: 16vw; opacity: .32; } }
`

export const Top = styled.header`
  margin: auto;
  width: min(100%, 840px);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(6px, 2vw, 22px);
  button {
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    flex-shrink: 0;
  }
  button:hover { background: color-mix(in srgb, currentColor 12%, transparent); }
`

export const Bottom = styled(Top).attrs({ as: 'footer' })`
  gap: clamp(5px, 2vw, 24px);
  width: fit-content;
  font: 500 13px/1 system-ui, sans-serif;
  span { min-width: 46px; }
  .primary, .begin, .exit {
    border: 1px solid var(--shine);
    color: var(--shine);
    width: var(--control);
    height: var(--control);
  }
  .begin, .exit {
    border-radius: 60px;
    display: flex;
    gap: 12px;
    width: auto;
    font: 600 clamp(16px,2.4vmin,20px)/1 Georgia,serif;
    padding: 0 clamp(16px, 4vw, 32px);
  }
  .begin { background: var(--shine); color: var(--base); }
  .begin:hover { background: var(--text); }
`

export const Progress = styled.div`
  flex: 1;
  max-width: 560px;
  display: flex;
  gap: 3px;
  > div {
    height: 3px;
    flex: 1;
    background: color-mix(in srgb, currentColor 22%, transparent);
    div { height: 100%; background: var(--shine); transform-origin: left; }
  }
`

export const Leaf = styled.article`
  outline: none;
  margin: auto;
  width: min(86vw, 1200px);
  min-width: 0;
  padding: 3dvh 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: center;
  gap: clamp(24px, 5vw, 88px);
  touch-action: pan-y pinch-zoom;
  animation: ${turn} .52s cubic-bezier(.15,.7,.2,1) both;
  &[data-back=true] { --direction: -5%; }
  [data-scene=heat] & > :last-child, [data-scene=team] & > :last-child,
  [data-scene=books] & > :last-child, [data-scene=letter] & > :last-child,
  [data-scene=paper] & > :last-child { grid-column: 1; grid-row: 1; }
  @media (max-aspect-ratio: 1/1), (max-width: 700px) and (min-height: 501px) {
    width: min(88vw, 600px);
    grid-template-columns: minmax(0,1fr);
    gap: clamp(13px,3.8dvh,42px);
    padding: 2dvh 0;
    text-align: center;
    & > :last-child { grid-column: 1; grid-row: 1; }
  }
  @media (max-width: 430px) and (max-height: 690px) {
    gap: 2.5dvh;
    padding: 1dvh 0;
  }
  @media (max-height: 500px) and (orientation: landscape) {
    width: 91vw;
    gap: 4vw;
    padding: 1dvh 0;
  }
`

export const Copy = styled.div`
  text-wrap: balance;
  small {
    display: flex;
    gap: .9em;
    align-items: center;
    color: var(--shine);
    font: 650 clamp(11px,1.52vmin,15px)/1.3 system-ui,sans-serif;
    letter-spacing: .16em;
    text-transform: uppercase;
  }
  small::before { content: '✦'; font-size: 1.4em; }
  h1 {
    font: 400 clamp(36px, min(5.2vw, 8.5dvh), 85px)/1.025 Georgia,serif;
    letter-spacing: -.047em;
    margin: .32em 0 .4em;
    animation: ${rise} .54s .08s both;
  }
  em { display: block; color: var(--shine); animation: ${rise} .55s .2s both; }
  [data-scene=cover] & h1 { font-size: clamp(48px,min(7.6vw,12dvh),115px); }
  p {
    max-width: 33em;
    font: 400 clamp(18px,min(2.08vw,3.22dvh),29px)/1.32 Georgia,serif;
    animation: ${rise} .52s .31s both;
  }
  p + p { font: 450 clamp(15px,min(1.5vw,2.4dvh),20px)/1.44 system-ui,sans-serif; margin-top: 1em; animation-delay: .46s; }
  [data-scene=hands] & p + p, [data-scene=pirates] & p + p,
  [data-scene=letter] & p + p, [data-scene=night] & p:first-of-type {
    font: italic 400 clamp(20px,min(2.25vw,3.3dvh),30px)/1.2 Georgia,serif;
    color: var(--shine);
  }
  @media (max-aspect-ratio: 1/1), (max-width: 700px) and (min-height: 501px) {
    small { justify-content: center; font-size: clamp(10px,1.5dvh,15px); }
    small::after { content: '✦'; font-size: 1.4em; }
    h1 { font-size: clamp(29px,min(10vw,5.9dvh),60px); margin: .24em 0 .34em; }
    [data-scene=cover] & h1 { font-size: min(15vw,8dvh); }
    p { font-size: clamp(16px,min(5.3vw,2.65dvh),25px); margin-inline: auto; line-height: 1.25; }
    p + p { font-size: clamp(14px,2dvh,19px); line-height: 1.32; margin-top: .65em; }
    [data-scene] & p + p { max-width: 30em; }
  }
  @media (max-width: 430px) and (max-height: 690px) {
    [data-scene] & p + p { font-size: 14px; margin-top: .5em; }
    [data-scene=pirates] & p + p, [data-scene=letter] & p + p { font-size: 17px; }
    [data-scene=night] & p:first-of-type { font-size: 17px; }
    h1 { font-size: 29px; }
  }
  @media (min-aspect-ratio: 1/1) and (min-width: 990px) {
    [data-scene=night] & h1, [data-scene=letter] & h1 { font-size: min(4.85vw,8dvh,74px); }
  }
  @media (max-height: 500px) and (orientation: landscape) {
    small { font-size: 10px; }
    h1 { font-size: min(5vw,8.5dvh); margin: .15em 0 .25em; }
    p { font-size: 15px; line-height: 1.2; }
    [data-scene] & p + p { font-size: 13px; line-height: 1.22; margin-top: .4em; }
  }
`
