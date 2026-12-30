import{b as e,d as t,i as n,l as r,m as i,n as a,o,p as s,v as c,y as l}from"./index-Bob_IpsX.js";import{t as u}from"./shuffled-781Vx6lG.js";import{a as d,i as ee,n as f,r as te,t as ne}from"./useGamePause-oYfMuqri.js";import{n as re,t as ie}from"./boardStyles-CBx9A3LJ.js";var p=e(l(),1),ae=c(),m=[0,1,2,3,4,5,6],h={pots:[0,1,2,3,0,1,2],plants:[1,3,0,2,1,2,0]},g=[{example:{pots:m,plants:m},solved:({pots:e,plants:t})=>e.every((n,r)=>n===t[r]&&n===(e[0]===0?r:6-r))},{example:{pots:m,plants:m.toReversed()},solved:({pots:e,plants:t})=>e.every((e,n)=>e+t[n]===6)},{example:{pots:[1,0,2,3,6,4,5],plants:[4,6,5,1,3,2,0]},solved:({pots:e,plants:t})=>e.every((n,r)=>h.pots[n]===h.plants[t[r]]&&h.pots[n]===h.pots[e[6-r]])}],_={pots:m,plants:[0,1,2,4,3,5,6]};function v(){let e={pots:u(m),plants:u(m)};return g.some(t=>t.solved(e))?_:e}function y(e,{kind:t,index:n},r){if(r===n||r<0||r>=m.length)return e;function i(e){let t=e.slice();return t.splice(n,1),t.splice(r,0,e[n]),t}return{plants:i(e.plants),pots:t===`pots`?i(e.pots):e.pots}}var b=i.div`
  display: flex;
  gap: 5px;
  margin-top: 18px;
  button {
    flex: 1;
    min-height: 44px;
    border: 1px solid #c9ab7d;
    border-bottom: 0;
    border-radius: 9px 9px 0 0;
    color: #705039;
    background: #e7d5b5;
    font: 23px Georgia, serif;
  }
  [aria-selected=true] { background: #fff6e4; box-shadow: inset 0 3px #8b4728; }
  [data-done=true] { color: #efb52d; -webkit-text-stroke: 1px #874312; }
`,x=i.div`
  position: relative;
  aspect-ratio: 740 / 492;
  border: 1px solid #c9ab7d;
  background: #fff6e4;
  border-radius: 0 0 6px 6px;
  svg { display: block; width: 100%; }
`,S=r(),C=[`#ba4227`,`#326493`,`#b7790b`,`#895087`],w=[`M0 0 Q-44 -22 -27 -48 Q-14 -57 0 -46 Q14 -57 27 -48 Q44 -22 0 0Z`,`M0 0 Q-16 -23 0 -64 Q17 -24 0 0Z`,`M0 0 C-58 -37 -20 -65 0 -43 C22 -66 55 -35 0 0Z`,`M0 0 Q-39 -27 0 -63 Q39 -27 0 0Z`];function T(e){return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`path`,{d:w[e]}),(0,S.jsx)(`path`,{d:`M0 0Q-2 -18 0 -42`}),e===0&&(0,S.jsx)(`path`,{d:`M-26 -25L-9 -22M26 -25L9 -22M-29 -38L-8 -33M29 -38L8 -33`})]})}function E(e,t){if(e===1)return(0,S.jsx)(`g`,{fill:`#fff6e4`,children:[-1,1,0].map(n=>(0,S.jsx)(`g`,{transform:`scale(1 ${t/160}) rotate(${n*17}) scale(1.12 ${n?2:2.5})`,children:T(e)},n))});let n=t-[52,64,49,63][e];return(0,S.jsxs)(`g`,{fill:`#fff6e4`,children:[(0,S.jsx)(`path`,{d:`M0 0Q-4 ${-t/2} 0 ${-n-8}`}),[0,1,2,3,4].map(t=>(0,S.jsx)(`g`,{transform:`translate(0 ${-12-t*(n-12)/4}) rotate(${t===4?0:t%2?47:-47}) scale(${t===4?1:.8})`,children:T(e)},t))]})}function D({index:e,foliage:t}){let{pots:n,plants:r}=g[e].example;return(0,S.jsxs)(`svg`,{viewBox:`0 0 740 492`,role:`img`,"aria-label":`Эскиз композиции ${e+1}`,children:[(0,S.jsxs)(`defs`,{children:[(0,S.jsx)(`pattern`,{id:`hatch`,width:`8`,height:`9`,patternUnits:`userSpaceOnUse`,children:(0,S.jsx)(`path`,{d:`M-1 8L9 1`,stroke:`#675540`,strokeWidth:`1.5`,opacity:`.45`})}),(0,S.jsxs)(`filter`,{id:`graphite`,x:`-5%`,y:`-5%`,width:`110%`,height:`110%`,children:[(0,S.jsx)(`feTurbulence`,{type:`fractalNoise`,baseFrequency:`.12`,numOctaves:`2`,result:`grain`}),(0,S.jsx)(`feDisplacementMap`,{in:`SourceGraphic`,in2:`grain`,scale:`4`,xChannelSelector:`R`,yChannelSelector:`G`})]})]}),(0,S.jsxs)(`g`,{filter:`url(#graphite)`,stroke:`#55483b`,fill:`none`,strokeWidth:`3`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,S.jsx)(`path`,{d:`M9 451Q404 448 729 451M21 455L700 454M29 463Q380 466 717 461`,opacity:`.7`}),m.map(i=>{let a=82+n[i]*16,o=156+r[i]*16,s=h.plants[r[i]],c=e===2&&!t?C[s]:`#55483b`;return(0,S.jsxs)(`g`,{transform:`translate(${70+100*i} ${448-a})`,children:[(0,S.jsx)(`ellipse`,{cy:a,rx:`39`,ry:`5`,fill:`url(#hatch)`,stroke:`none`}),(0,S.jsx)(`path`,{d:`M-43 0L-31 ${a-5}Q-2 ${a+4} 31 ${a-5}L43 0M-42 10Q0 24 42 10`,stroke:c}),(0,S.jsx)(`path`,{d:`M42 9L30 ${a-5}L12 ${a}L26 13Z`,fill:`url(#hatch)`,stroke:`none`}),(0,S.jsx)(`ellipse`,{rx:`43`,ry:`9`,stroke:c,fill:`url(#hatch)`}),t?(0,S.jsx)(`g`,{transform:`translate(0 ${a*.77}) scale(.65)`,children:T(s)}):(0,S.jsx)(`path`,{d:`M-35 ${a-20}q35 10 70 0m-70 6q35 10 70 0`,stroke:c}),t?E(s,o):(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`path`,{d:`M0 0Q-6 ${-o/2} 0 ${42-o}`}),[0,1,2,3].map(e=>(0,S.jsx)(`g`,{transform:`translate(0 ${-15-e*(o-104)/4}) rotate(${e%2?52:-52}) scale(.56 .76)`,fill:`#fff6e4`,children:T(3)},e)),(0,S.jsxs)(`g`,{transform:`translate(0 ${42-o})`,stroke:c,children:[Array.from({length:10},(e,t)=>(0,S.jsx)(`ellipse`,{cy:`-24`,rx:`10`,ry:`18`,transform:`rotate(${t*36})`},t)),(0,S.jsx)(`circle`,{r:`11`,fill:`url(#hatch)`})]})]})]},i)})]})]})}function oe({found:e,foliage:t}){let[n,r]=(0,p.useState)(0),[i,a]=(0,p.useState)([]),s=i.includes(n);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`h2`,{id:`dialog-title`,children:`Подсказки`}),(0,S.jsx)(b,{role:`tablist`,"aria-label":`Композиции`,children:g.map((t,i)=>{let a=e.includes(i);return(0,S.jsx)(`button`,{role:`tab`,id:`clue-${i}`,"aria-selected":n===i,"aria-controls":`sketch`,tabIndex:n===i?0:-1,"data-done":a,"aria-label":`Композиция ${i+1}${a?`, собрана`:``}`,onClick:()=>r(i),onKeyDown:e=>{let t=e.key===`ArrowLeft`?-1:+(e.key===`ArrowRight`);if(!t)return;e.preventDefault();let n=(i+t+g.length)%g.length;r(n),document.getElementById(`clue-${n}`)?.focus()},children:a?`★`:i+1},i)})}),(0,S.jsx)(x,{role:`tabpanel`,"aria-labelledby":`clue-${n}`,id:`sketch`,children:s?(0,S.jsx)(D,{index:n,foliage:t}):(0,S.jsx)(o,{"aria-label":`Показать подсказку ${n+1}`,onClick:()=>a([...i,n])})}),(0,S.jsx)(`p`,{style:{visibility:s?`hidden`:`visible`},children:`Коснись точек, чтобы увидеть эскиз.`})]})}var O=`/liza_advent_2026/assets/garden-BTOI5MC4.png`,k=`/liza_advent_2026/assets/leaves-DzyzeOZc.png`,se=i.div`
  container-type: inline-size;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  border: 2px solid #99502c;
  border-radius: 16px;
  background:
    radial-gradient(ellipse at 44% 15%, #fff3c9, transparent 70%),
    repeating-linear-gradient(90deg, #fff1 0 5%, transparent 5% 10%),
    #e7a369;
  &[data-won=true] > section { animation-delay: 1450ms; }
  box-shadow: inset 0 0 28px #84391445;
`,ce=i.div`
  display: flex;
  container-type: inline-size;
  position: relative;
  margin: max(44px, 12cqw) 2% max(55px, 14cqw);
  height: max(235px, 69cqw);
  &::after {
    content: '';
    position: absolute;
    top: 100%;
    inset-inline: -3%;
    height: 4cqw;
    background: linear-gradient(#ffcc81 20%, #c37b44 24%, #ac5832);
    border-block: 2px solid #693821;
    box-shadow: 0 9px 8px #62241155;
  }
`,le=i.div`
  width: calc(100% / 7);

  border-radius: 40px 40px 0 0;
  background: radial-gradient(ellipse 50% 4px at bottom, #54230d99, transparent);
  &[data-target=true] { background-color: #fff4bf99; }
`,A=s`
  0%, 100% { translate: 0 0; }
  30% { translate: 0 -4cqw; }
  65% { translate: 0 0; }
  80% { translate: 0 -0.8cqw; }
`,j=s`
  0% { opacity: 0; scale: .2; rotate: -25deg; }
  30% { opacity: 1; scale: 1.2; rotate: 8deg; }
  55% { opacity: 1; scale: 1; rotate: 0deg; }
  100% { opacity: 0; scale: .65; translate: 0 -4cqw; }
`,ue=i.span`
  position: absolute;
  z-index: 2;
  top: 4%;
  left: 50%;
  transform: translateX(-50%);
  transform-origin: left center;
  pointer-events: none;
  color: #ffcf38;
  font-size: 15cqw;
  line-height: 1;
  -webkit-text-stroke: 2px #8f4617;
  filter: drop-shadow(0 0 10px #fffac0);
  opacity: 0;
  &::before, &::after {
    content: '✦';
    font-size: 6cqw;
    color: #fffbc7;
    position: absolute;
    top: 30%;
    left: -80%;
    text-shadow: -8cqw -2cqw #fff3a5, -14cqw 4cqw #ffd154;
    -webkit-text-stroke: 0;
  }
  &::after { left: 135%; transform: scaleX(-1); }
  animation: ${j} 1150ms 220ms ease-out both;
  &[data-paused=true] { animation-play-state: paused; }
  /* Сохраняем событие окончания для возврата полки без движения. */
  @media (prefers-reduced-motion: reduce) {
    animation-duration: 0s;
    animation-delay: 0s;
  }
`,M=i.svg`
  position: absolute;
  top: 97%;
  left: 18%;
  width: 64%;
  opacity: 0;
  transform-origin: center top;
  [data-bare=true] & { opacity: 1; }
  @media (prefers-reduced-motion: no-preference) {
    transition: opacity 120ms;
    [data-bare=true] & { transition-delay: 65ms; }
  }
`,N=i.span`
  position: absolute;
  inset: 0;
  background-repeat: no-repeat;
`,P=i.span`
  position: absolute;
  inset: 0;
  pointer-events: none;
  transform-origin: center bottom;
  [data-raised=true] & { filter: drop-shadow(0 5px 3px #51260755); }
  @media (prefers-reduced-motion: no-preference) {
    transition: rotate 250ms ease, filter 200ms;
    [data-bare=true] & { rotate: -5deg; }
  }
`,de=i.button`
  position: absolute;
  left: 0;
  width: calc(100% / 7);
  padding: 0;
  border: none;
  background: transparent;
  touch-action: none;
  user-select: none;
  cursor: grab;
  &[data-held=true] { cursor: grabbing; }
  @media (prefers-reduced-motion: no-preference) {
    transition: transform 320ms cubic-bezier(.2,.8,.24,1), bottom 340ms cubic-bezier(.24,.86,.35,1.08);
    &[data-held=true] { transition-duration: 0s, 240ms; }
    [data-solved=true] & { animation: ${A} 540ms ease-in-out; }
    [data-paused=true] & { animation-play-state: paused; }
  }
`,fe=i.fieldset`
  display: flex;
  width: min(100%, 290px);
  margin: 0;
  padding: 0;
  border: none;
  gap: 6px;

  label {
    display: flex;
    position: relative;
    align-items: center;
    justify-content: center;
    flex: 1;
    gap: 8px;
    min-height: 48px;
    border: 1px solid #a68f62;
    border-radius: 5px;
    background: #19281e;
    color: #f3dfb5;
    cursor: pointer;
  }
  label:has(:checked) {
    background: #f5deab;
    color: #312111;
    border-color: #fff3c8;
  }
  label:focus-within { outline: 2px solid var(--gold); outline-offset: 2px; }
  input { position: absolute; opacity: 0; width: 1px; height: 1px; }
  label > span { position: relative; width: 20px; height: 38px; }
`,F={flowers:{label:`Цветы`,image:O,names:[`коралловый`,`голубой`,`жёлтый`,`сиреневый`],plants:{edges:[6,239,458,668,888,1105,1312,1533],top:43,height:514},pots:{edges:[10,230,449,666,881,1098,1315,1535],top:631,height:346}},foliage:{label:`Растения`,image:k,names:[`монстера`,`сансевиерия`,`золотистая лиана`,`бордовый фикус`],plants:{edges:[3,206,436,656,872,1080,1295,1535],top:40,height:526},pots:{edges:[3,224,445,661,875,1093,1313,1534],top:640,height:320}}},I=100/m.length,L=e=>.82+e*.16,R=[[[6,43],[6,557]],[[239,43],[239,557]],[[465,43],[465,175],[451,215],[451,250],[455,557]],[[674,43],[674,180],[658,220],[658,240],[673,260],[673,380],[661,410],[661,557]],[[892,43],[892,180],[880,220],[880,255],[885,290],[885,350],[878,390],[878,557]],[[1110,43],[1110,175],[1094,220],[1094,280],[1085,315],[1085,335],[1110,360],[1110,378],[1093,403],[1093,557]],[[1316,43],[1316,190],[1310,218],[1310,244],[1298,290],[1298,375],[1315,415],[1315,557]],[[1533,43],[1533,557]]],z=m.map(e=>({left:Math.min(...R[e].map(([e])=>e)),right:Math.max(...R[e+1].map(([e])=>e)),outline:[...R[e],...R[e+1].toReversed()]})),B={1:{left:202,right:448,outline:[[202,40],[430,40],[430,153],[442,178],[440,215],[424,270],[424,296],[448,335],[448,373],[425,422],[425,566],[213,566],[213,296],[202,268]]},2:{left:426,right:661,outline:[[426,40],[651,40],[651,305],[661,331],[661,566],[432,566],[432,418],[447,382],[447,334],[426,302],[426,263],[443,211],[443,178],[426,160]]}};function V({kind:e,size:t,mode:n}){let r=F[n],{edges:i,top:a,height:o}=r[e],s=e===`plants`?(n===`foliage`?B:z)[t]:void 0,c=s?.left??i[t],l=(s?.right??i[t+1])-c,u=s?.outline.map(([e,t])=>`${100*(e-c)/l}% ${100*(t-a)/o}%`);return(0,S.jsxs)(P,{"aria-hidden":`true`,children:[(0,S.jsx)(N,{style:{backgroundImage:`url(${r.image})`,backgroundSize:`${153600/l}% ${102400/o}%`,backgroundPosition:`${100*c/(1536-l)}% ${100*a/(1024-o)}%`,clipPath:u&&`polygon(${u.join(`,`)})`}}),e===`plants`&&(0,S.jsxs)(M,{viewBox:`0 0 60 42`,children:[(0,S.jsx)(`path`,{d:`M29 0Q29 8 21 9T17 19L26 24L34 22L42 14Q46 8 32 6L31 0Z`,fill:`#88502b`,stroke:`#4e2c1a`,strokeWidth:`2`}),(0,S.jsxs)(`g`,{fill:`none`,stroke:`#64341b`,strokeWidth:`2.4`,strokeLinecap:`round`,children:[(0,S.jsx)(`path`,{d:`M29 8Q23 18 29 25T26 40M23 15Q11 18 14 27L9 33M33 14Q34 22 41 25T44 36M28 27L20 33M39 24L48 24`}),(0,S.jsx)(`path`,{d:`M28 7L22 14L24 19M32 9Q39 13 32 18`,stroke:`#e4a354`})]})]})]})}function H({role:e,completed:r,onWin:i,onPostcard:o}){let[s,c]=(0,p.useState)(e===`admin`?`easy`:`normal`),[l,u]=(0,p.useState)(`flowers`),[b,x]=(0,p.useState)(`flowers`),[C,w]=(0,p.useState)(`ready`),[T,E]=(0,p.useState)(v),D=(0,p.useRef)(T),[O,k]=(0,p.useState)([]),[A,j]=(0,p.useState)(null),[M,N]=(0,p.useState)(!1),[P,R]=(0,p.useState)(null),[z,B]=(0,p.useState)(null),[H,U]=(0,p.useState)(``),W=(0,p.useRef)(!1),G=(0,p.useRef)(null),K=z?.moving?z:P,q=z?y(T,z,z.target):T,J=C===`ready`?b:l,Y=J===`foliage`,X=s===`easy`,Z=X?1:g.length,Q=O.length,$=C===`playing`;function pe(){N(!1),B(null),R(null),w(`paused`)}ne($,pe,!M);function me(){u(b),k([]),j(null),D.current=X?_:v(),E(D.current),w(`playing`)}function he(e,t){R(null);let n=y(T,e,t);if(n===T)return;E(n);let a=g.findIndex((e,t)=>!O.includes(t)&&e.solved(n));j(a<0?null:a),a<0||(k([...O,a]),Q+1===Z&&(U(f({replay:r,won:!0})),w(`won`),i()))}function ge(){Q<Z&&(E(D.current),j(null))}function _e(e){P?.kind===e.kind?he(P,e.index):R(e)}function ve(e){let t=G.current.getBoundingClientRect();return Math.floor((e.clientX-t.left)*m.length/t.width)}return(0,S.jsxs)(ie,{children:[(0,S.jsx)(ee,{title:t.plants.title,scoreLabel:`Звёзды`,score:`★`.repeat(Q)+`☆`.repeat(Z-Q),onPause:$?pe:void 0}),(0,S.jsxs)(se,{"data-won":C===`won`,children:[A!==null&&(0,S.jsx)(ue,{onAnimationEnd:ge,"aria-hidden":`true`,"data-paused":C===`paused`,children:`★`},A),(0,S.jsxs)(ce,{ref:G,"data-solved":A!==null,"data-paused":C===`paused`,onPointerMove:e=>{if(z?.pointer!==e.pointerId)return;let t=e.clientX-z.x,n=z.moving||Math.hypot(t,e.clientY-z.y)>=5;n&&B({...z,dx:t,moving:n,target:ve(e)})},onPointerUp:e=>{z?.pointer===e.pointerId&&(B(null),W.current=z.moving||Math.abs(e.clientX-z.x)>=5,W.current&&he(z,ve(e)))},onLostPointerCapture:e=>{z?.pointer===e.pointerId&&B(null)},children:[m.map(e=>(0,S.jsx)(le,{"data-target":z?.target===e&&z.index!==e},e)),m.flatMap(e=>[`plants`,`pots`].map(t=>{let n=T[t].indexOf(e),r=q[t].indexOf(e),i=t===`plants`,a=i?Y?`Растение`:`Цветок`:`Горшок`,o=F[J].names[h[t][e]],s=z?.index===n&&(z.kind===`pots`||i),c=K?.index===n&&(K.kind===`pots`||i),l=c&&K.kind===`plants`,u=i?L(q.pots[r]):0,d=l?L(6)+.62:u+(c?.22:0),ee=A===2?Math.abs(3-n):A===1?0:n;return(0,S.jsx)(de,{disabled:!$||A!==null,"aria-label":`${a} ${n+1}, ${o}, рост ${e+1}`,"aria-pressed":P?.kind===t&&P.index===n,"data-held":s,"data-bare":l,"data-raised":c,style:{height:(i?1.56+e*.16:L(e)/.89)*I+`cqw`,bottom:d*I+`cqw`,transform:s?`translateX(calc(${n*100}% + ${z.dx}px))`:`translateX(${r*100}%)`,zIndex:(c?3:0)+Number(i),animationDelay:300+ee*75+`ms`},onClick:e=>{e.detail&&W.current||_e({kind:t,index:n})},onPointerDown:e=>{e.isPrimary&&e.button===0&&!z&&(W.current=!1,e.currentTarget.setPointerCapture(e.pointerId),B({kind:t,index:n,pointer:e.pointerId,dx:0,x:e.clientX,y:e.clientY,moving:!1,target:n}))},children:(0,S.jsx)(V,{kind:t,size:e,mode:J})},t+e)}))]},C===`ready`?`preview`:`shelf`),!$&&(0,S.jsxs)(re,{children:[C===`ready`&&(0,S.jsx)(d,{role:e,difficulty:s,onChange:c}),C===`paused`&&(0,S.jsx)(`h2`,{children:`Пауза`}),(C===`won`||C===`finished`)&&(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`h2`,{children:H}),(0,S.jsxs)(`p`,{children:[`Звёзд собрано — `,Q,` из `,Z]})]}),C!==`paused`&&(0,S.jsx)(fe,{"aria-label":`Режим игры`,children:[`flowers`,`foliage`].map(e=>(0,S.jsxs)(`label`,{children:[(0,S.jsx)(`input`,{type:`radio`,name:`plants-mode`,checked:b===e,onChange:()=>x(e)}),(0,S.jsx)(`span`,{children:(0,S.jsx)(V,{kind:`plants`,size:2,mode:e})}),F[e].label]},e))}),(0,S.jsxs)(te,{phase:C,completed:r,onPostcard:o,onPlay:()=>C===`paused`?w(`playing`):me(),onFinish:()=>{U(f({replay:r,won:!1})),w(`finished`)},children:[(0,S.jsxs)(`p`,{children:[`Выбери цветы или комнатные растения. `,X?`Для победы достаточно одной звезды за любую из трёх композиций.`:`Собери три звезды в одном режиме, чтобы открыть открытку.`]}),(0,S.jsx)(`p`,{children:`Потяни за горшок, чтобы перенести его вместе с растением. Потяни за само растение, чтобы пересадить его. Соседи сдвинутся и освободят место.`}),(0,S.jsx)(`p`,{children:`Можно и двумя касаниями. Выбери растение, затем коснись растения на нужном месте. С горшками так же.`}),!X&&(0,S.jsx)(`p`,{children:`На одной полке спрятаны три разных способа навести порядок. Ищи их в любом порядке. За каждое новое решение получишь звезду. После первых двух звёзд растения и горшки вернутся на исходные места.`}),X&&(0,S.jsx)(`p`,{children:`В лёгком режиме до победы остался один ход.`})]})]})]}),$&&(0,S.jsx)(a,{"aria-haspopup":`dialog`,onClick:()=>N(!0),children:`Подсказки`}),M&&(0,ae.createPortal)((0,S.jsx)(n,{screen:`rules`,onClose:()=>N(!1),children:(0,S.jsx)(oe,{found:O,foliage:Y})}),document.body)]})}export{H as default};