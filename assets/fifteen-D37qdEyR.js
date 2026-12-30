import{a as e,i as t,n,r,t as i}from"./useGamePause-oYfMuqri.js";import{t as a}from"./records-u9emz3vJ.js";import{b as o,d as s,l as c,m as l,p as u,y as d}from"./index-Bob_IpsX.js";import{n as f,t as p}from"./boardStyles-CBx9A3LJ.js";var m=o(d(),1),h=Array.from({length:16},(e,t)=>t);function g(e,t){return Math.abs(e%4-t%4)+Math.abs(Math.floor(e/4)-Math.floor(t/4))===1}function _(e,t){if(!g(e[t],e[15]))return e;let n=[...e];return n[t]=e[15],n[15]=e[t],n}function v(){let e=h,t=-1;for(let n=0;n<36;n++){let n=h.filter(n=>n!==t&&g(e[n],e[15]));t=n[Math.floor(Math.random()*n.length)],e=_(e,t)}return e.every((e,t)=>e===t)?_(e,14):e}var y=`/liza_advent_2026/assets/board-DxdH2LLg.jpg`,b=l.div`
  position: relative;
  justify-self: center;
  width: min(100%, max(280px, 100svh - 270px));
  aspect-ratio: 1;
  border: 5px solid #714024;
  border-radius: 6px;
  outline: 1px solid #c59e64;
  background: #352216;
  box-shadow: inset 0 3px 12px #120b08;
  user-select: none;

  &&[data-won='true'] > section {
    @media (prefers-reduced-motion: no-preference) { animation-delay: 2600ms; }
    inset: auto 0 0;
    gap: 6px;
    padding: 10px 6px;
    background: #101c16ed;
    h2 { font-size: clamp(21px, 5vw, 30px); }
  }
`,x=u`
  from { clip-path: circle(0% at 87.5% 87.5%); }
  to { clip-path: circle(125% at 87.5% 87.5%); }
`,S=u`
  from { transform: scale(0); }
  85% { opacity: 1; }
  to { opacity: 0; transform: scale(1); }
`,C=u`
  0%, 100% { opacity: 0; transform: scale(.2); }
  40% { opacity: 1; transform: scale(1); }
`,w=l.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  img { display: block; width: 100%; height: 100%; }

  @media (prefers-reduced-motion: no-preference) {
    img { animation: ${x} 1100ms ease-in-out 150ms backwards; }
    &::before {
      content: '';
      position: absolute;
      z-index: 1;
      inset: -37.5% auto auto -37.5%;
      width: 250%;
      height: 250%;
      background: radial-gradient(closest-side, transparent 87%, #ffda8277 97%, #fff5c7cc 99%, transparent);
      animation: ${S} 1100ms ease-in-out 150ms both;
    }
    &::after {
      content: '✦';
      position: absolute;
      left: 27%;
      top: 9%;
      color: #fffdeb;
      font-size: clamp(24px, 7vw, 38px);
      filter: drop-shadow(0 0 5px #ffbb42);
      animation: ${C} 850ms ease-out 950ms both;
    }
  }
`,T=l.button`
  position: absolute;
  inset: 0 auto auto 0;
  width: 25%;
  height: 25%;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: url(${y}) 0 0 / 400% 400%;
  box-shadow: inset 0 0 0 1px #452310, inset 0 -3px 3px #50280b88;
  touch-action: none;
  &:focus-visible { z-index: 1; outline-offset: -3px; }
  &::after {
    content: attr(data-number);
    position: absolute;
    top: 4px;
    left: 4px;
    width: 1.55em;
    border-radius: 50%;
    font: bold clamp(13px, 3.7vw, 18px)/1.55 Georgia, serif;
    color: #fff4d5;
    background: #522015eb;
  }
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 140ms ease-out;
  }
`,E=c();function D(e){return e===`easy`?_(h,14):v()}function O({role:o,completed:c,onWin:l,onPostcard:u}){let[d,h]=(0,m.useState)(o===`admin`?`easy`:`normal`),[g,v]=(0,m.useState)(()=>D(d)),[x,S]=(0,m.useState)(`ready`),[C,O]=(0,m.useState)(0),[k,A]=(0,m.useState)(()=>a.fifteen.read(d)),[j,M]=(0,m.useState)(``),N=(0,m.useRef)(null),P=(0,m.useRef)(!1);function F(e){h(e),v(D(e)),A(a.fifteen.read(e))}function I(){N.current=null,S(`paused`)}i(x===`playing`,I);function L(){(x===`won`||x===`finished`)&&(v(D(d)),O(0)),S(`playing`)}function R(e){if(x!==`playing`)return;let t=_(g,e);if(t===g)return;v(t);let r=C+1;if(O(r),!t.every((e,t)=>e===t))return;let i=a.fifteen.save(r,d);A(i.best),M(n({replay:c,won:!0,improved:i.improved})),S(`won`),l()}function z(e){e.isPrimary&&e.button===0&&(P.current=!1,e.currentTarget.setPointerCapture(e.pointerId),N.current={id:e.pointerId,x:e.clientX,y:e.clientY})}function B(e,t){let n=N.current;if(!n||n.id!==e.pointerId)return;N.current=null;let r=e.clientX-n.x,i=e.clientY-n.y;if(Math.hypot(r,i)<10)return;P.current=!0;let a=Math.abs(r)>Math.abs(i)?Math.sign(r):Math.sign(i)*4;g[t]+a===g[15]&&R(t)}return(0,E.jsxs)(p,{children:[(0,E.jsx)(t,{title:s.fifteen.title,scoreLabel:`Ходы`,score:C,record:k,onPause:x===`playing`?I:void 0}),(0,E.jsxs)(b,{"data-won":x===`won`,children:[g.slice(0,15).map((e,t)=>(0,E.jsx)(T,{"data-number":t+1,disabled:x!==`playing`,"aria-hidden":x===`won`,"aria-label":`Фишка ${t+1}, ряд ${Math.floor(e/4)+1}, столбец ${e%4+1}`,style:{transform:`translate(${e%4*100}%, ${Math.floor(e/4)*100}%)`,backgroundPosition:`${t%4*100/3}% ${Math.floor(t/4)*100/3}%`},onPointerDown:z,onPointerCancel:()=>{N.current=null},onPointerUp:e=>B(e,t),onClick:e=>{P.current&&e.detail!==0||R(t)}},t)),x===`won`&&(0,E.jsx)(w,{children:(0,E.jsx)(`img`,{src:y,alt:`Лиза и я у заснеженного замка в рождественских огнях`})}),x!==`playing`&&(0,E.jsxs)(f,{children:[(x===`won`||x===`finished`)&&(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)(`h2`,{children:x===`won`?j:n({replay:c,won:!1})}),(0,E.jsxs)(`p`,{children:[`Ходов — `,C]})]}),x===`paused`&&(0,E.jsx)(`h2`,{children:`Пауза`}),x===`ready`&&(0,E.jsx)(e,{role:o,difficulty:d,onChange:F}),(0,E.jsxs)(r,{phase:x,onPlay:L,onFinish:()=>S(`finished`),onPostcard:u,completed:c,children:[(0,E.jsx)(`p`,{children:`Собери фотографию. Расставь фишки от 1 до 15 слева направо, ряд за рядом. Пустая клетка должна оказаться внизу справа.`}),(0,E.jsx)(`p`,{children:`Коснись фишки рядом с пустой клеткой или смахни её в эту клетку. По диагонали ходить нельзя.`}),(0,E.jsx)(`p`,{children:`Каждый сдвиг считается за один ход. Чем меньше ходов, тем лучше!`})]})]})]})]})}export{O as default};