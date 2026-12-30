import{a as e,i as t,n,r,t as i}from"./useGamePause-oYfMuqri.js";import{t as a}from"./records-u9emz3vJ.js";import{b as o,d as s,l as c,m as l,p as u,y as d}from"./index-Bob_IpsX.js";import{n as f,t as p}from"./pingui-BFaeuwkP.js";import{n as ee,t as m}from"./audio-B9L4o7tU.js";var h=o(d(),1),g=`/liza_advent_2026/assets/soap-CdQzECaA.png`,_={normal:100,easy:10},v={up:`down`,down:`up`,left:`right`,right:`left`},y=Array.from({length:144},(e,t)=>t);function b(e,t){let n=y.filter(t=>!e.includes(t));return n[Math.floor(n.length*t)]??-1}var x={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};function S(e,t){let[n,r]=x[t];return(Math.floor(e/12)+r+12)%12*12+(e%12+n+12)%12}function C(){return{body:[76,75,74],direction:`right`,turns:[],chocolate:79,soap:44,soapSeconds:5,score:0,status:`ready`}}function w(e,t){if(t.type===`start`)return{...C(),status:`playing`};if(t.type===`finish`&&e.status===`paused`)return{...e,status:`finished`};if(t.type===`resume`&&e.status===`paused`)return{...e,status:`playing`};if(e.status!==`playing`)return e;if(t.type===`pause`)return{...e,turns:[],status:`paused`};let{body:n,chocolate:r,soap:i,direction:a,turns:o}=e;if(t.type===`turn`){let n=o.at(-1)??a;return o.length===2||n===t.direction||v[n]===t.direction?e:{...e,turns:[...o,t.direction]}}if(t.type===`tickSoap`){if(e.soapSeconds>1)return{...e,soapSeconds:e.soapSeconds-1};let a=b([...n,r,i],t.random);return{...e,soap:a<0?i:a,soapSeconds:5}}if(t.type!==`step`)return e;let s=S(n[0],a),c=s===r||s===i,l=c?n:n.slice(0,-1);if(l.includes(s))return{...e,status:`lost`};let u={...e,direction:o[0]??a,turns:o.slice(1),body:[s,...l]};if(!c)return u;let d=s===r;u.score+=d?10:-10;let f=b([...u.body,d?i:r],t.random);return f<0?{...u,status:`full`,chocolate:d?-1:r,soap:d?i:-1}:d?{...u,chocolate:f}:{...u,soap:f,soapSeconds:5}}function T(e){return e>1?e-12:e<-1?e+12:e}function te(e,t){let{body:n,direction:r}=e,[i,a]=x[r],o=n[0]%12+.5,s=Math.floor(n[0]/12)+.5,c=o+i*t,l=s+a*t,u=S(n[0],r),d=u===e.chocolate||u===e.soap,f=E(o,s,i*t,a*t);for(let e=1;e<n.length;e++){let r=n[e-1],i=n[e],a=e===n.length-1&&!d?1-t:1;f+=E(r%12+.5,Math.floor(r/12)+.5,T(i%12-r%12)*a,T(Math.floor(i/12)-Math.floor(r/12))*a)}return{path:f,headX:c,headY:l}}function E(e,t,n,r){let i=`l${n} ${r}`,a=`M${e} ${t}${i}`;return e+n<.5&&(a+=`M${e+12} ${t}${i}`),e+n>11.5&&(a+=`M${e-12} ${t}${i}`),t+r<.5&&(a+=`M${e} ${t+12}${i}`),t+r>11.5&&(a+=`M${e} ${t-12}${i}`),a}var ne=l.section`
  width: min(calc(100vw - 12px), 640px, max(300px, 72svh));
  justify-self: center;
  display: grid;
  gap: 8px;
  p { color: #e4d5b0; font-size: .92rem; text-wrap: pretty; }
`,re=l.div`
  position: relative;
  aspect-ratio: 1;
  border: 3px double #c8a871;
  border-radius: 4px;
  overflow: hidden;
  touch-action: none;
  user-select: none;
  background-color: #203d34;
  background-image: radial-gradient(#e2e7da55 1px, transparent 1.5px),
    conic-gradient(#ffffff06 25%, transparent 0 50%, #ffffff06 0 75%, transparent 0);
  background-size: ${100/12}% ${100/12}%, ${200/12}% ${200/12}%;
`,D=u`
  from { transform: translateY(2%) rotate(-6deg); }
  to { transform: translateY(-5%) rotate(6deg); }
`,ie=l.svg`
  position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none;
`,O=l.div`
  position: absolute;
  width: ${100/12}%; height: ${100/12}%;
  display: grid; grid-template: minmax(0, 1fr) / minmax(0, 1fr); place-items: center; pointer-events: none;
  img { width: auto; max-width: 100%; height: 100%; }
  .soap { width: 74%; height: 74%; object-fit: contain; }
  @media (prefers-reduced-motion: no-preference) {
    img { animation: ${D} 1.35s ease-in-out infinite alternate; }
    .soap { animation-duration: 1.8s; animation-delay: -.7s; animation-direction: alternate-reverse; }
  }
`,ae=l.svg`
  position: absolute; inset: 0; width: 100%; height: 100%;
  transform: rotate(-90deg); fill: none; stroke: var(--gold); stroke-width: 1.5;

`,k=u`
  50% { transform: translateY(9%) rotate(4deg); }
`,oe=l.div`
  position: relative; width: 112%; height: 112%; z-index: 1;
  &[data-direction="left"] { transform: scaleX(-1); }
  &[data-direction="up"] { transform: rotate(-75deg); }
  &[data-direction="down"] { transform: rotate(75deg); }
  span { position: absolute; inset: 0; background: url(${f}) center / 100% 100%; }
  span:first-child { clip-path: polygon(0 0, 100% 0, 100% 50%, 66% 58%, 0 58%); }
  span:last-child {
    clip-path: polygon(0 57%, 66% 57%, 100% 49%, 100% 100%, 0 100%);
    transform-origin: 26% 57%;
  }
  &[data-playing="true"] span:last-child { animation: ${k} 420ms ease-in-out infinite; }
  @media (prefers-reduced-motion: reduce) { &[data-playing] span:last-child { animation: none; } }
`,A=l.div`
  display: flex; justify-content: center; gap: 24px; margin-top: 14px;
  span { display: flex; align-items: center; gap: 6px; font-variant-numeric: tabular-nums; }
  img { width: auto; height: 26px; }
`,j=u`
  0%, 35% { opacity: 1; }
  to { opacity: 0; }
`,M=u`
  from { transform: scale(.85); }
  25% { transform: translateY(-6%) scale(1.12); }
  to { transform: translateY(-35%); opacity: 0; }
`,se=l(O)`
  z-index: 2;
  color: #ffdaa0;
  &[data-positive="false"] { color: #ffaea5; }
  font: bold clamp(15px, 4vw, 23px) Georgia, serif;
  text-shadow: 0 1px 3px #24160c, 1px 0 2px #24160c;
  animation: ${j} 480ms both;
  @media (prefers-reduced-motion: no-preference) { animation-name: ${M}; }
`,ce=l.div`
  position: absolute;
  z-index: 2;
  inset: 8px 0 auto;
  margin: auto;
  width: fit-content;
  padding: 5px 14px;
  pointer-events: none;
  border: 1px solid #c8a871;
  border-radius: 4px;
  color: var(--gold);
  background: var(--night);
  font: 600 clamp(18px, 4vw, 24px) Georgia, serif;
  animation: ${j} 1.8s both;
`,N=u`
  from { opacity: 0; }
  to { opacity: 1; }
`,le=l.section`
  position: absolute;
  inset: 0;
  z-index: 3;
  display: grid;
  align-content: center;
  justify-items: center;
  gap: 8px;
  padding: 14px;
  text-align: center;
  background: #101c16c9;
  @media (max-width: 350px), (max-height: 470px) {
    gap: 4px;
    padding: 6px;
  }
  @media (prefers-reduced-motion: no-preference) {
    &[data-status="lost"] { animation: ${N} 160ms ease-out 450ms backwards; }
  }
  h2 {
    max-width: 16ch;
    color: var(--paper);
    font: 400 clamp(26px, 7vw, 46px)/1.08 Georgia, serif;
    text-wrap: balance;
  }
  p { color: var(--paper); }
  button { min-width: 150px; }
  button:first-of-type { background: var(--gold); color: var(--ink); }
`,P=c(),ue={ArrowUp:`up`,ArrowLeft:`left`,ArrowDown:`down`,ArrowRight:`right`};function F(e){return{left:e%12*100/12+`%`,top:Math.floor(e/12)*100/12+`%`}}function I({role:o,completed:c,onWin:l,onPostcard:u}){let[d,f]=(0,h.useState)(o===`admin`?`easy`:`normal`),v=_[d],[y,b]=(0,h.useState)(()=>a.snake.read()??0),x=y||(c?_.normal:0),[S,T]=(0,h.useState)(C),[E,D]=(0,h.useState)(null),[k,j]=(0,h.useState)(``),[M,N]=(0,h.useState)(``),I=(0,h.useRef)({replay:!1,best:0,peak:0}),L=(0,h.useRef)(S),R=(0,h.useRef)({step:0,soap:0}),z=(0,h.useRef)(null),B=S.status===`playing`,V=(0,h.useRef)(null),H=(0,h.useRef)(null),U=(0,h.useRef)(null),W=(0,h.useRef)(null),G=(0,h.useRef)(null),K=(0,h.useRef)(null),q=(0,h.useRef)(null),J=(0,h.useRef)(null),Y=(0,h.useCallback)(e=>{let t=L.current,r=w(t,e);if(r===t||(L.current=r,T(r),e.type===`start`&&(R.current={step:0,soap:0}),e.type===`pause`&&(z.current=null),(e.type===`start`||e.type===`pause`||r.status===`lost`)&&(D(null),j(``)),e.type!==`step`&&e.type!==`finish`))return;r.status===`lost`&&m(V.current,`lost`),r.direction!==t.direction&&m(V.current,`turn`);let i=I.current,o=i.peak;if(i.peak=Math.max(o,r.score),(r.status===`lost`||r.status===`full`||r.status===`finished`)&&N(n({replay:i.replay,won:i.peak>=v,improved:i.peak>i.best})),r.score===t.score)return;let s=r.score-t.score,c=s<0;D({cell:r.body[0],points:s,length:r.body.length}),i.peak>o&&i.peak>i.best&&b(a.snake.save(r.score).best);let l=i.replay?i.best+1:v;o<l&&i.peak>=l&&j(i.replay?`Новый рекорд!`:`Открытка твоя!`),m(V.current,c?`bad`:`good`),c&&(R.current.soap=0,H.current?.animate([{boxShadow:`inset 0 0 0 4px #ed9c91, inset 0 0 48px 12px #a23242aa`},{boxShadow:`inset 0 0 0 0 transparent`}],{duration:450,easing:`ease-out`}))},[v]);(0,h.useEffect)(()=>{!c&&S.score>=v&&l()},[S.score,c,l,v]);let X=(0,h.useCallback)((e,t)=>{let{path:n,headX:r,headY:i}=te(e,t);U.current?.setAttribute(`d`,n);function a(e,t,n){e&&(e.style.transform=`translate(${(t-.5)*100}%, ${(n-.5)*100}%)`)}a(W.current,r,i);let o=r<.5?12:r>11.5?-12:0,s=i<.5?12:i>11.5?-12:0;a(G.current,o||s?r+o:-2,i+s),K.current?.setAttribute(`stroke-dashoffset`,String(5-e.soapSeconds+R.current.soap/1e3))},[]);(0,h.useLayoutEffect)(()=>{S.status===`ready`&&X(S,0)},[S,X]),(0,h.useEffect)(()=>{if(!B)return;let e=window.matchMedia(`(prefers-reduced-motion: reduce)`),t=performance.now(),n;function r(i){if(document.hidden){Y({type:`pause`});return}if(L.current.status!==`playing`)return;let a=Math.min(i-t,285);t=i;let o=R.current;o.step+=a,o.soap+=a,o.step>=285&&(o.step-=285,Y({type:`step`,random:Math.random()})),o.soap>=1e3&&(o.soap-=1e3,Y({type:`tickSoap`,random:Math.random()}));let s=L.current;X(s,s.status===`playing`&&!e.matches?o.step/285:0),s.status===`playing`&&(n=requestAnimationFrame(r))}function i(e){if(e.altKey||e.ctrlKey||e.metaKey)return;let t=ue[e.key];t&&(e.preventDefault(),e.repeat||Y({type:`turn`,direction:t}))}n=requestAnimationFrame(r),window.addEventListener(`keydown`,i);let a=V.current&&ee(V.current,`snake`);return()=>{cancelAnimationFrame(n),window.removeEventListener(`keydown`,i),a?.()}},[B,Y,X]),(0,h.useEffect)(()=>()=>{V.current?.close().catch(()=>{})},[]),(0,h.useEffect)(()=>{B?J.current?.focus({preventScroll:!0}):S.status!==`ready`&&q.current?.focus({preventScroll:!0})},[S.status,B]),i(B,()=>Y({type:`pause`}));function de(){try{V.current??=new AudioContext,V.current.resume().catch(()=>{})}catch{}S.status!==`paused`&&(I.current={replay:c,best:x,peak:0}),Y({type:S.status===`paused`?`resume`:`start`})}function Z(e){let t=z.current;if(!t||t.id!==e.pointerId)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(Math.max(Math.abs(n),Math.abs(r))<10)return;let i=Math.abs(n)>Math.abs(r)?n>0?`right`:`left`:r>0?`down`:`up`;i!==t.direction&&Y({type:`turn`,direction:i}),z.current={id:t.id,x:e.clientX,y:e.clientY,direction:i}}let Q=(0,P.jsxs)(oe,{"data-direction":S.direction,"data-playing":B,"aria-label":`Голова змейки`,role:`img`,children:[(0,P.jsx)(`span`,{}),(0,P.jsx)(`span`,{})]}),$={ready:`За шоколадками!`,paused:`Пауза`,lost:M,full:M,finished:M,playing:``}[S.status];return(0,P.jsxs)(ne,{children:[(0,P.jsx)(t,{title:s.snake.title,record:x||null,score:(0,P.jsxs)(`span`,{"data-completed":c,children:[c&&`✓ `,S.score,!c&&` / ${v}`]}),pauseRef:J,onPause:B?()=>Y({type:`pause`}):void 0}),(0,P.jsxs)(re,{ref:H,"aria-label":`Игровое поле`,onPointerDown:e=>{B&&e.isPrimary&&e.button===0&&(e.currentTarget.setPointerCapture(e.pointerId),z.current={id:e.pointerId,x:e.clientX,y:e.clientY})},onPointerMove:Z,onPointerUp:e=>{Z(e),z.current?.id===e.pointerId&&(z.current=null)},onLostPointerCapture:e=>{z.current?.id===e.pointerId&&(z.current=null)},children:[S.chocolate>=0&&(0,P.jsx)(O,{style:F(S.chocolate),children:(0,P.jsx)(`img`,{src:p,alt:`Kinder Pingui`})}),S.soap>=0&&(0,P.jsxs)(O,{style:F(S.soap),children:[(0,P.jsx)(`img`,{className:`soap`,src:g,alt:`Мыло`}),(B||S.status===`paused`)&&(0,P.jsx)(ae,{viewBox:`0 0 32 32`,role:`timer`,"aria-label":`До перемещения мыла: ${S.soapSeconds} с`,children:(0,P.jsx)(`circle`,{ref:K,cx:`16`,cy:`16`,r:`15`,pathLength:5,strokeDasharray:5})})]}),(0,P.jsxs)(ie,{viewBox:`0 0 12 12`,"aria-hidden":`true`,children:[(0,P.jsx)(`defs`,{children:(0,P.jsxs)(`pattern`,{id:`candy-stripes`,width:`0.7`,height:`0.7`,patternUnits:`userSpaceOnUse`,patternTransform:`rotate(28)`,children:[(0,P.jsx)(`rect`,{width:`0.7`,height:`0.7`,fill:`#f2debc`}),(0,P.jsx)(`rect`,{width:`0.32`,height:`0.7`,fill:`#ac404a`})]})}),(0,P.jsx)(`path`,{ref:U,stroke:`url(#candy-stripes)`,strokeWidth:`.62`,strokeLinecap:`round`,fill:`none`})]}),(0,P.jsx)(O,{ref:W,style:{top:0,left:0},children:Q}),(0,P.jsx)(O,{ref:G,style:{top:0,left:0},"aria-hidden":`true`,children:Q}),B&&E&&(0,P.jsxs)(se,{style:F(E.cell),"data-positive":E.points>0,"aria-hidden":`true`,onAnimationEnd:()=>D(null),children:[E.points>0?`+`:`−`,Math.abs(E.points)]},E.length),B&&k&&(0,P.jsx)(ce,{role:`status`,onAnimationEnd:()=>j(``),children:k}),S.status!==`playing`&&(0,P.jsxs)(le,{"data-status":S.status,"aria-label":$,children:[(0,P.jsx)(`h2`,{children:$}),S.status===`ready`&&(0,P.jsx)(`p`,{children:c?`Попробуй побить свой рекорд.`:`Собери ${v} очков, чтобы открыть открытку.`}),S.status===`lost`&&(0,P.jsx)(`p`,{children:`Змейка врезалась в хвост.`}),(S.status===`lost`||S.status===`full`||S.status===`finished`)&&(0,P.jsxs)(`p`,{children:[`Твой счёт — `,S.score]}),S.status===`ready`&&(0,P.jsx)(e,{role:o,difficulty:d,onChange:f}),(0,P.jsxs)(r,{phase:S.status,onPlay:de,onFinish:()=>Y({type:`finish`}),onPostcard:u,actionRef:q,completed:c,children:[(0,P.jsxs)(`p`,{children:[`Набери `,v,` очков. За каждую шоколадку Kinder Pingui ты получаешь `,10,` очков, а за мыло теряешь столько же.`]}),(0,P.jsx)(`p`,{children:`Проведи пальцем по полю или нажми стрелку, чтобы повернуть. Если переползёшь через край, появишься с противоположной стороны.`}),(0,P.jsx)(`p`,{children:`И шоколадка, и мыло удлиняют хвост. Не врежься в него! После победы можно продолжать игру на рекорд.`}),(0,P.jsxs)(A,{children:[(0,P.jsxs)(`span`,{children:[(0,P.jsx)(`img`,{src:p,alt:`Шоколадка`}),` +`,10]}),(0,P.jsxs)(`span`,{children:[(0,P.jsx)(`img`,{src:g,alt:`Мыло`}),` −`,10]})]})]})]})]})]})}export{I as default};