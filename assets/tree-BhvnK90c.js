import{a as e,i as t,n,r,t as i}from"./useGamePause-oYfMuqri.js";import{b as a,d as o,l as s,m as c,n as l,p as u,y as d}from"./index-Bob_IpsX.js";import{n as f,t as p}from"./boardStyles-CBx9A3LJ.js";import{t as m}from"./star-CYoV6II8.js";var h=a(d(),1),g=`/liza_advent_2026/assets/ball-Dte9C3Dt.png`,_=`/liza_advent_2026/assets/bell-Cr4zL3Ik.png`,v=`/liza_advent_2026/assets/cane-DkJW9JtA.png`,y=`/liza_advent_2026/assets/gingerbread-BVFkJ_bV.png`,b=`/liza_advent_2026/assets/horse-BQkVzVKg.png`,x=`/liza_advent_2026/assets/lights-Sacb5ly-.png`,S=`/liza_advent_2026/assets/snow-BXc3UB1n.png`,C=`/liza_advent_2026/assets/soldier-BbvtbzTW.png`,w=`/liza_advent_2026/assets/sweet-7gej1P1E.png`,T=`/liza_advent_2026/assets/tree-DQpihbAG.png`,E=c.div`
  position: relative;
  overflow: hidden;
  border-radius: 10px;
  border: 2px solid #99633d;
  outline: 1px solid #dab577;
  user-select: none;
  -webkit-touch-callout: none;
  img { pointer-events: none; }
  &[data-won='true'] > section {
    inset: auto 0 0;
    gap: 8px;
    padding: 6px;
    background: #101c16f5;
    h2 { font-size: 24px; }
  }
`,D=c.div`
  container-type: inline-size;
  display: grid;
  place-items: center;
  height: clamp(245px, 100svh - 395px, min(125vw, 580px));
  background: radial-gradient(ellipse, #fff5d8 22%, #ffe1af 85%, #f8cb91);
  box-shadow: inset 0 0 18px #aa5e2a55;
`,O=c.div`
  position: relative;
  height: 86%;
  aspect-ratio: 694 / 885;
  background: url(${T}) center / contain no-repeat;
`,k=c.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 3px;
  height: 110px;
  padding: 5px;
  background: #784025;
`,A=c.button`
  display: grid;
  place-items: center;
  padding: 0;
  border: none;
  background: #472418;
  border-radius: 6px;
  box-shadow: inset 0 2px 6px #240e06;
  touch-action: none;
  cursor: grab;
  img { width: 90%; height: 44px; object-fit: contain; }
  &:active { cursor: grabbing; }
`,j=c.div`
  position: absolute;
  transform: translate(-50%, -50%);
  touch-action: none;
  cursor: grab;
  img { display: block; width: 100%; aspect-ratio: 1; object-fit: contain; }
`,M=c.img`
  position: absolute;
  transform: translate(-50%, -50%);
  aspect-ratio: 1;
  object-fit: contain;
  filter: drop-shadow(0 4px 4px #40200688);
  z-index: 1;
`,N=u`
  0% { opacity: 0; transform: translate(-50%, -80%); }
  15% { opacity: 1; }
  55% { opacity: .7; }
  100% { opacity: 0; transform: translate(-50%, -175%); }
`,P=u`
  to { opacity: 1; }
`,F=c.span`
  position: absolute;
  pointer-events: none;
  transform: translate(-50%, -110%);
  white-space: nowrap;
  font: bold 19px/26px Georgia, serif;
  color: #842e0e;
  text-shadow: 0 1px 1px #fff, 0 0 4px #fff7b6;
  background: #fff3bb;
  border-radius: 50%;
  box-shadow: 0 0 8px 5px #fff3bb, 0 0 18px 7px #ffbd34;
  animation: ${N} 1.8s linear both;
  @media (prefers-reduced-motion: reduce) { animation-name: ${P}; }
`,I=c(l)`
  background: var(--gold);
  color: var(--ink);
  font-weight: bold;
  &:hover { background: #ffe4a3; }
  &:disabled { opacity: .5; cursor: default; }
`,L=s(),R=[{src:g,name:`Шар`,size:14},{src:_,name:`Колокольчик`,size:15},{src:m,name:`Звезда`,size:21},{src:S,name:`Снежинка`,size:14},{src:x,name:`Гирлянда`,size:35},{src:w,name:`Конфета`,size:17},{src:C,name:`Щелкунчик`,size:16},{src:y,name:`Пряник`,size:16},{src:b,name:`Лошадка`,size:17},{src:v,name:`Леденец`,size:15}],z=5,B=[`Прекрасно!`,`Замечательно!`,`Красиво!`,`Чудесно!`,`Волшебно!`,`Как нарядно!`,`Загляденье!`],V=[{toy:R[0],x:41,y:29},{toy:R[3],x:63,y:44},{toy:R[7],x:30,y:62},{toy:R[1],x:71,y:77}];function H({x:e,y:t}){let n=t<28?5+t:t<47?t-10:t<66?t-22:t-34;return t>=0&&t<=86&&Math.abs(e-50)<=Math.min(48,n)}function U({x:e,y:t,toy:n}){return{left:e+`%`,top:t+`%`,width:n.size+`%`}}function W({role:a,completed:s,onWin:c,onPostcard:l}){let[u,d]=(0,h.useState)(`ready`),[m,g]=(0,h.useState)(a===`admin`?`easy`:`normal`),[_,v]=(0,h.useState)([]),[y,b]=(0,h.useState)(null),[x,S]=(0,h.useState)(null),C=(0,h.useRef)(0),[w,T]=(0,h.useState)(``),N=(0,h.useRef)(null),P=(0,h.useRef)(null),W=u===`playing`;function G(){S(null),b(null),d(`paused`)}i(W,G);function K(){u!==`paused`&&v(m===`easy`?V:[]),d(`playing`)}function q(){!W||_.length<z||(S(null),b(null),T(n({replay:s,won:!0})),d(`won`),c())}function J(e){let t=N.current.getBoundingClientRect();return{x:(e.clientX-t.left)/t.width*100,y:(e.clientY-t.top)/t.height*100}}function Y(e,t,n){W&&!y&&e.isPrimary&&e.button===0&&(e.currentTarget.setPointerCapture(e.pointerId),b({toy:t,original:n,pointer:e.pointerId,startX:e.clientX,startY:e.clientY,...J(e)}))}function X(e){if(!W||y?.pointer!==e.pointerId)return;b(null);let t={toy:y.toy,...J(e)};Math.hypot(e.clientX-y.startX,e.clientY-y.startY)<5||(H(t)?(v([..._.filter(e=>e!==y.original),t]),S({item:t,index:C.current++%B.length})):y.original&&e.clientY>=P.current.getBoundingClientRect().top&&(x?.item===y.original&&S(null),v(_.filter(e=>e!==y.original))))}return(0,L.jsxs)(p,{children:[(0,L.jsx)(t,{title:o.tree.title,scoreLabel:`Игрушек на ёлке`,score:_.length,onPause:W?G:void 0}),(0,L.jsxs)(E,{"data-won":u===`won`,onPointerMove:e=>{y?.pointer===e.pointerId&&b({...y,...J(e)})},onPointerUp:X,onLostPointerCapture:e=>{y?.pointer===e.pointerId&&b(null)},children:[(0,L.jsx)(D,{children:(0,L.jsxs)(O,{ref:N,"aria-label":`Ёлка`,role:`group`,children:[_.map((e,t)=>(0,L.jsx)(j,{style:U(e),hidden:y?.original===e,"aria-label":e.toy.name+` на ёлке`,onPointerDown:t=>Y(t,e.toy,e),children:(0,L.jsx)(`img`,{src:e.toy.src,alt:``})},t)),y&&(0,L.jsx)(M,{style:U(y),src:y.toy.src,alt:``}),x&&(0,L.jsx)(F,{role:`status`,onAnimationEnd:()=>S(null),style:{left:`clamp(88px - 50cqw + 50%, ${x.item.x}%, 50cqw - 88px + 50%)`,top:`max(29px, ${x.item.y-x.item.toy.size*.39}%)`},children:B[x.index]},x.index)]})}),(0,L.jsx)(k,{ref:P,children:R.map(e=>(0,L.jsx)(A,{disabled:!W,onPointerDown:t=>Y(t,e),children:(0,L.jsx)(`img`,{src:e.src,alt:e.name})},e.name))}),u!==`playing`&&(0,L.jsxs)(f,{children:[u===`ready`&&(0,L.jsx)(e,{role:a,difficulty:m,onChange:g}),u===`paused`&&(0,L.jsx)(`h2`,{children:`Пауза`}),u===`won`&&(0,L.jsx)(`h2`,{children:w}),u===`finished`&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`h2`,{children:n({replay:s,won:!1})}),(0,L.jsxs)(`p`,{children:[`Игрушек на ёлке — `,_.length]})]}),(0,L.jsxs)(r,{phase:u,onPlay:K,onFinish:()=>d(`finished`),onPostcard:l,completed:s,children:[(0,L.jsx)(`p`,{children:`Перетащи игрушку из коробки на ветку. Одну и ту же игрушку можно брать из коробки сколько угодно раз.`}),(0,L.jsx)(`p`,{children:`Чтобы перевесить украшение, перетащи его на другую ветку. Чтобы снять, верни в коробку.`}),(0,L.jsxs)(`p`,{children:[`Когда на ёлке будет хотя бы `,z,` игрушек, нажми «Готово». Можешь не спешить и украсить всю ёлку!`]})]})]})]}),W&&(0,L.jsx)(I,{disabled:_.length<z,onClick:q,children:`Готово`})]})}export{W as default};