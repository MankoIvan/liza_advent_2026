import styled, { keyframes } from 'styled-components'

const deal = keyframes`
  from { opacity: 0; transform: translateY(18%) scale(.82) rotate(-8deg); }
`
const lift = keyframes`
  from { clip-path: inset(0 0 100%); }
  to { clip-path: inset(-20%); }
`
const fall = keyframes`
  from { transform: translateY(-85%) rotate(-12deg); opacity: 0; }
  60% { transform: translateY(3%) scaleY(.93); }
  80% { transform: translateY(-4%); }
`
const snow = keyframes`
  0% { opacity: 0; transform: translateY(-24px); }
  35% { opacity: .8; }
  100% { opacity: 0; transform: translate(6px,28px); }
`
const bob = keyframes`
  50% { translate: 0 -7px; rotate: 3deg; }
`
const orbit = keyframes` to { transform: rotate(360deg); } `
const chew = keyframes` 50% { transform: translateY(2%) rotate(4deg); } `
const eat = keyframes`
  0% { transform: translateX(25%); opacity: 0; }
  15%,65% { opacity: 1; }
  80%,100% { transform: translateX(-120%) scale(.3); opacity: 0; }
`

export const Plate = styled.div`
  --size: min(39vw, 61dvh, 550px);
  --cream: #fff1d3;
  --red: #861f32;
  --green: #0c4036;
  width: var(--size);
  margin: auto;
  display: grid;
  place-items: center;
  font-size: calc(var(--size) / 20);
  text-align: center;
  position: relative;
  img { display: block; width: 100%; }
  .photo {
    aspect-ratio: 16/9;
    object-fit: cover;
    border: .29em solid var(--cream);
    box-shadow: 0 .45em 1em #14081145;
  }
  .arch {
    width: min(var(--size) * .86, 45dvh);
    aspect-ratio: .705;
    border-radius: 50% 50% 6px 6px / 36% 36% 6px 6px;
    position: relative;
    border: 2px solid var(--shine);
    box-shadow: 0 0 0 5px var(--base), 0 0 0 6px var(--shine), 0 .8em 2em #12040950;
    overflow: hidden;
    animation: ${lift} .8s both;
    img, svg { position: absolute; inset: 0; height: 100%; width: 100%; object-fit: cover; }
    svg { fill: #fff4d7; }
    circle { animation: ${snow} 6s calc(-.53s * var(--i)) linear infinite; }
  }
  [data-scene=letter] & .arch { border-radius: 50%; aspect-ratio: .84; rotate: 4deg; }
  .cinema {
    width: fit-content;
    button[aria-haspopup] {
      position: absolute;
      bottom: 6%;
      transform: translateX(-50%);
      font: 600 clamp(15px,2.4vmin,22px)/1.2 Georgia,serif;
      padding: 10px 18px;
      color: #fff5dd;
      border: 1px solid var(--shine);
      background: var(--red);
      min-height: 46px;
    }
    dialog { font-size: 18px; }
  }
  .note, .stack, .calendar {
    color: var(--green);
    background-color: var(--cream);
    box-shadow: .3em .6em 1em #100c1740;
    padding: 1.15em;
  }
  .note {
    width: 88%;
    rotate: -5deg;
    background-image: repeating-linear-gradient(transparent 0 1.42em,#7488813d 1.42em 1.47em);
    animation: ${deal} .6s both;
    small { font: 600 max(.58em,11px) monospace; }
    p { margin: .55em 0; font-size: 1.38em; font-style: italic; }
    s { text-decoration-color: var(--red); }
    div { color: var(--red); font-size: 3em; line-height: 1.1; margin-top: .13em; }
    em { animation: ${bob} 2s infinite; display: inline-block; }
    img { position: absolute; width: 23%; right: -9%; top: -13%; rotate: 24deg; }
  }
  .album {
    width: 100%;
    > div { display: grid; grid-template-columns: repeat(5,1fr); gap: .32em; }
    button {
      position: relative;
      aspect-ratio: 1;
      border: .12em solid #fff9e6;
      box-shadow: 0 .12em .25em #481e2230;
      animation: ${deal} .45s calc(.045s * var(--i)) both;
      transition: scale .18s;
    }
    img { position: absolute; inset: 0; height: 100%; object-fit: cover; }
    [aria-pressed=true], button:hover { border-color: var(--red); scale: 1.14; z-index: 1; }
    p { color: var(--red); font-size: max(16px,1em); margin-top: .78em; font-style: italic; }
  }
  .calendar {
    width: 94%;
    rotate: 3deg;
    border-top: .48em solid #a0373a;
    figcaption { display: flex; justify-content: space-between; font-size: 1.55em; }
    i { color: var(--red); }
    div { display: grid; grid-template-columns: repeat(7,1fr); gap: .23em; margin: .5em 0 .25em; }
    small, b { font: 600 max(.54em,10px)/1.4 system-ui,sans-serif; text-transform: uppercase; letter-spacing: .07em; }
    span {
      font: 600 .77em/1 system-ui,sans-serif;
      display: grid; place-items: center; aspect-ratio: 1.15;
      border-radius: 50%;
      background: #ebdcba;
      animation: ${deal} .35s calc(.028s * var(--i)) both;
    }
    [data-level="1"] { background: #b7cba8; }
    [data-level="2"] { background: #205244; color: white; }
    [data-level="3"] { background: #9c2c39; color: white; }
  }
  .night {
    width: 100%;
    time { font-size: 4.65em; color: var(--shine); letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
    > div { display: flex; align-items: center; justify-content: center; }
    .face { position: relative; width: 42%; z-index: 1; }
    .face img { animation: ${chew} 420ms ease-in-out infinite; transform-origin: 60% 75%; }
    > div > img { width: 25%; margin-left: 6%; animation: ${eat} 2.52s infinite; }
  }
  .stack {
    width: 69%;
    rotate: 5deg;
    box-shadow: .28em .33em #e4cfaa, .49em .61em #fff7df, .65em .92em #c09b75, 1em 1.4em 1.5em #240e174d;
    animation: ${lift} .85s both;
    div { border: .14em double currentColor; padding: 1em .2em; }
    small { font-size: .86em; }
    strong { display: block; font-size: 4.8em; line-height: 1; color: var(--red); font-weight: normal; }
    i { display: block; margin-bottom: 1em; }
    div::after { content: ''; display: block; width: 80%; height: 3.2em; margin: auto; background: repeating-linear-gradient(currentColor 0 1px, transparent 1px .52em); opacity: .4; }
  }
  .snapshot {
    rotate: -5deg;
    width: 95%;
    background: var(--cream);
    padding: .4em .4em .7em;
    box-shadow: 0 .5em .9em #572e2144;
    animation: ${deal} .52s both;
    img { margin-bottom: .45em; border: 0; box-shadow: none; }
    &::before { content: ''; position: absolute; width: 30%; height: 1.5em; background: #d3b179bb; top: -.72em; left: 36%; rotate: 7deg; }
  }
  .orbit {
    width: 86%; aspect-ratio: 1; display: grid; align-content: center; position: relative;
    div { position: absolute; inset: calc(var(--i)*.75em); border: 1px solid #ffce8277; border-radius: 50%; rotate: calc(67deg * var(--i)); animation: ${orbit} calc(10s + var(--i)*4s) linear infinite; }
    div:nth-child(2) { animation-direction: reverse; }
    div::after { content:'✦'; position: absolute; color: var(--shine); top: 50%; left: -.5em; line-height: 1; rotate: 35deg; }
    div::before { content:''; position: absolute; width: .44em; height: .44em; background: var(--shine); border-radius: 50%; top: -.22em; }
    strong { font: 400 5.7em/.98 Georgia,serif; color: var(--shine); letter-spacing: -.06em; }
    i { font-size: 1.2em; }
  }
  .stamp {
    width: 68%; rotate: -8deg; padding: .72em;
    background: #fff9df;
    outline: .26em dotted #fff9df;
    box-shadow: 0 .5em 1em #44221d33;
    img { aspect-ratio: 1.3; border: 0; box-shadow: none; }
    i { font-size: 1.35em; }
    b {
      position: absolute; right: -20%; bottom: -7%; rotate: 18deg;
      display: grid; place-items: center;
      color: var(--red); background: #f9e9cddd; width: 2.4em; aspect-ratio: 1;
      border-radius: 50%; border: .11em double currentColor; font: italic 2.7em Georgia,serif;
      animation: ${fall} .57s .55s both;
    }
  }
  .office, .checkout, .tree, .boss { position: relative; width: 94%; }
  .office { rotate: 3deg; margin-bottom: 1em; }
  .pose { width: 27%; position: absolute; bottom: -16%; right: -6%; filter: drop-shadow(0 3px 4px #280c114d); animation: ${bob} 3s infinite; }
  .checkout {
    rotate: -3deg;
    span { display: block; color: var(--red); background: var(--cream); width: fit-content; padding: .7em 1em; margin: -.3em auto; rotate: 5deg; animation: ${lift} .6s .35s both; }
  }
  .pirates {
    width: 98%;
    img { animation: ${deal} .44s both; }
    span { display: inline-flex; align-items: center; padding: 0 1.3em; min-height: 44px; margin-top: 1em; background: var(--red); border-radius: 32px; color: var(--cream); font: 600 clamp(14px,2vmin,19px) system-ui,sans-serif; }
  }
  .boss { animation: ${fall} .86s both; rotate: 4deg; }
  .tree {
    img { rotate: -3deg; }
    div { display: flex; justify-content: space-evenly; margin-top: 1.3em; border-top: 1px solid var(--shine); }
    span {
      margin-top: -.5em;
      display: grid; place-items: center;
      border: 1px solid var(--shine);
      background: var(--red); color: var(--cream); width: 2.15em; aspect-ratio: 1;
      border-radius: 50%; font-size: 1.23em;
      animation: ${fall} .6s calc(.22s * var(--i)) both;
    }
    span:last-child { background: var(--shine); color: var(--green); }
  }
  @media (max-aspect-ratio: 1/1), (max-width: 700px) and (min-height: 501px) {
    --size: min(80vw, 45dvh, 475px);
    .arch { width: min(58vw,28dvh); }
    .cinema .arch { width: min(68vw,32dvh); }
    .calendar { width: 86%; }
    .note, .stack, .orbit { font-size: .86em; }
    .orbit { width: 76%; }
    .stack { width: 60%; }
    .note { width: 78%; }
    .office { margin-bottom: 2em; }
  }
  @media (max-width: 430px) and (max-height: 690px) {
    --size: min(78vw, 40dvh);
    .cinema .arch { width: 29dvh; }
    .office { margin-bottom: 2.6em; }
    .album { width: max(100%, 242px); }
  }
  @media (max-height: 500px) and (orientation: landscape) {
    --size: min(40vw,58dvh);
    .arch { width: 40dvh; }
    .cinema button[aria-haspopup] { font-size: 14px; padding: 6px 10px; }
  }
`
