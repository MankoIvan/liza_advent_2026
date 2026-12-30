import{b as e,d as t,f as n,l as r,m as i,y as a}from"./index-Bob_IpsX.js";import{a as o,i as s,n as c,r as l,t as u}from"./useGamePause-oYfMuqri.js";import{n as d,r as f,t as p}from"./boardStyles-CBx9A3LJ.js";import{t as m}from"./records-u9emz3vJ.js";import{t as h}from"./upper-Ddda4uLd.js";import{t as g}from"./shuffled-781Vx6lG.js";var _=e(a(),1),ee=`/liza_advent_2026/assets/idle-CbAt6qhc.png`,te=`/liza_advent_2026/assets/lower-9kkGLlB4.png`,v=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <g stroke="#541e10" stroke-width="3" stroke-linejoin="round">
    <path fill="var(--box, #ed3922)" d="M7 26h50v34H7z"/>
    <path fill="var(--shade, #ad1b16)" stroke="none" d="M9 30h46v28H9v-5q32 0 38-17H9z"/>
    <path fill="var(--lid, #ff5832)" d="M3 18h58v13H3z"/>
    <path fill="#ffbf39" d="M26 18h12v42H26zM32 18C-6 20 11-15 32 18 53-15 70 20 32 18Z"/>
    <path fill="#a64a10" stroke="none" d="M26 15Q12 4 14 12q1 4 12 3M38 15Q52 4 50 12q-1 4-12 3"/>
    <circle fill="#ffdb69" cx="32" cy="15" r="6"/>
    <path stroke="#fff6ae" stroke-width="2" d="M30 24v31M8 22h13"/>
    <path stroke="none" fill="#fff6ae" d="m17 37 2 5 4 1-4 1-2 5-2-5-4-1 4-1z"/>
  </g>
</svg>
`,y=`/liza_advent_2026/assets/confluence-BPxc8GBh.png`,b=`/liza_advent_2026/assets/task-CYPdIM8W.png`,x={normal:{seconds:40,target:7,taskLimit:2,pace:4/3},easy:{seconds:5,target:1,taskLimit:1,pace:1}},S=[{left:!0,upper:!0,label:`Слева сверху`},{left:!1,upper:!0,label:`Справа сверху`},{left:!0,upper:!1,label:`Слева снизу`},{left:!1,upper:!1,label:`Справа снизу`}];function ne(e){let t=[],n=g([`Блин!`,`Ой!`,`Упс!`,`Ай!`,`Эх!`,`Ой-ой!`]),r=g([`red`,`green`,`purple`]),i=0,{pace:a}=x[e],o=e===`easy`?1700:2e3,s=e===`easy`?850:1e3;for(let c=0;c<(e===`easy`?1:7);c++){let e=g([{gift:!0,variant:r[i++%r.length]},{gift:!0,variant:r[i++%r.length]},{gift:!1,variant:`jira`},{gift:!1,variant:`confluence`}]);g([0,1,2,3]).forEach((r,i)=>{let c=Math.round((o+t.length*s)*a);t.push({lane:r,...e[i],due:c,reaction:n[t.length%n.length]})})}return t}function C(e){return e.gift?1780:1990}function re(e,t){let{left:n,upper:r}=S[e.lane],i=1+Math.min(0,t+400)/(C(e)-400),a=270*i,o=a*Math.PI/180,s=Math.abs(Math.sin(o)),c=Math.abs(Math.cos(o)),l=e.variant===`jira`?5*Math.max(s,c):4.8*(s+c),u=25.3+7.15*i-l/Math.cos(Math.PI/10),d=(r?0:22)+u,f=41-u,p=Math.sqrt((87-d)/f),m=Math.min(p,Math.max(0,1+t/400)),h=5+22*i+6*m,g=d+f*m**2,_=(n?1:-1)*(18+a+72*m);return{left:(n?h:100-h)+`%`,top:g+`%`,rotation:_,sinceLanding:t-(p-1)*400}}var w=`/liza_advent_2026/assets/room-r7ovG4PF.svg`,ie=i(p)`
  width: min(100%, max(310px, 100svh - 215px), 560px);
  header dl { gap: clamp(6px, 2vw, 14px); }
  header dt { font-size: 12px; }
  header button { padding-inline: 8px; }
`,ae=i.div`
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 40% 60%;
  aspect-ratio: 1;
  min-height: 326px;
  width: 100%;
  overflow: hidden;
  border: 2px solid #c49854;
  border-radius: 14px;
  background: #87432c;
  user-select: none;
  touch-action: manipulation;
`,oe=i.div`
  position: absolute;
  width: 100%;
  aspect-ratio: 1;
  top: 50%;
  transform: translateY(-50%);
  background: url('${w}') center / cover;
  pointer-events: none;
`,se=i.div`
  position: absolute;
  left: ${e=>e.$left?`-2%`:`72%`};
  top: ${e=>e.$upper?`28%`:`50%`};
  width: 30%;
  height: 4%;
  transform: scaleX(${e=>e.$left?1:-1}) rotate(18deg);
  background: linear-gradient(#ffcd83 25%, #c3723c 26% 55%, #89401f 56%);
  border: 2px solid #532614;
  border-radius: 5px;
  box-shadow: 0 5px 4px #51231555;
  ${e=>e.$active&&`border-color: #fff7af; box-shadow: 0 0 14px 4px #ffbb40;`}
`,ce=i.img`
  position: absolute;
  bottom: 5%;
  left: 50%;
  width: 57%;
  max-width: none;
  transform: translateX(-50%) scaleX(${e=>e.$left?-1:1});
  &:nth-of-type(2) {
    width: 70%;
    left: ${e=>e.$left?47:53}%;
    /* Hide the accent marks above the raised hands in both orientations. */
    clip-path: polygon(0 0, 69% 0, 69% 18.7%, 100% 18.7%, 100% 100%, 0 100%);
  }
  &:nth-of-type(3) { width: 92%; left: ${e=>e.$left?48:52}%; }
`,le=i.div`
  position: absolute;
  transform: translate(-50%, -50%);
  width: 11%;
  display: grid;
  place-items: center;
  color: #fffccd;
  font: bold 26px Georgia, serif;
  filter: drop-shadow(0 2px 2px #54211299);
  ${e=>e.$hit&&`text-shadow: 0 0 4px #6c2400, 0 0 12px #ffae13;`}
  img { width: 100%; }
  img[data-variant="jira"] { width: 164%; max-width: none; }
`,ue=i.button`
  position: relative;
  background: transparent;
  border: 0;
  -webkit-tap-highlight-color: transparent;
  &:focus-visible { outline: 3px solid white; outline-offset: -4px; }
`,de=i.dl`
  display: grid;
  grid-template-columns: max-content 1fr;
  align-items: center;
  gap: 8px 16px;
  margin: 14px 0;
  dd { display: flex; gap: 8px; margin: 0; }
  img { width: 28px; height: 28px; object-fit: cover; }
`,fe=i.s`
  color: #dec8a4;
  text-decoration: line-through 3px #ff7666;
`,pe=i.div`
  position: absolute;
  inset: 0;
  display: grid;
  justify-items: center;
  img {
    position: absolute;
    width: 11%;
    height: 11%;
    margin: -5.5%;
    object-fit: cover;
    @media (prefers-reduced-motion: reduce) { display: none; }
  }
  span {
    position: absolute;
    top: 4%;
    white-space: nowrap;
    color: #fff3bd;
    font: bold clamp(16px, 4.5vw, 22px) Georgia, serif;
    background: #204535;
    border: 1px solid #ffdc8c;
    padding: 5px 10px;
    border-radius: 12px;
  }
`,T=r();function E(e){let t=v.replace(`<svg `,`<svg style="${e}" `);return`data:image/svg+xml,`+encodeURIComponent(t)}var D={jira:b,confluence:y,red:E(``),green:E(`--box:#14a76b;--shade:#086747;--lid:#39d490`),purple:E(`--box:#9747dd;--shade:#6421a3;--lid:#c17bff`)},O=[`На январь!`,`Отказываюсь!`,`После праздников!`,`Я в отпуске!`];function k({role:e,completed:r,onWin:i,onPostcard:a}){let[p,g]=(0,_.useState)(e===`admin`?`easy`:`normal`),{seconds:v,target:y,pace:b,taskLimit:w}=x[p],[E,k]=(0,_.useState)(`ready`),[A,j]=(0,_.useState)(()=>m.work.read(p)),[M,me]=(0,_.useState)({replay:r,best:A}),[N,he]=(0,_.useState)([]),[P,F]=(0,_.useState)(0),[I,L]=(0,_.useState)(-1),[R,z]=(0,_.useState)([]),[ge,B]=(0,_.useState)([]),V=(0,_.useRef)(0),H=E===`playing`,U=R.filter(e=>e.gift).length,W=R.length-U,G=U>=y,K=W>=w||G,q=`${W} / ${y}`,J=y===1?`один подарок`:`7 подарков`,_e=M.best!==null&&U>M.best,Y=S[I];function X(){(E===`ready`||E===`finished`)&&(me({replay:r,best:A}),he(ne(p)),F(0),z([]),B([]),L(-1)),V.current=performance.now()-(E===`paused`||E===`break`?P:0),k(`playing`)}function Z(){let e=Math.min(performance.now()-V.current,v*1e3),t=[],n=U,a=W;for(let o of N)if(!(o.due<=P||o.due>e||o.lane!==I)){if(!o.gift&&(a>=w||n>=y))B(e=>[...e,o]);else if(t.push(o),o.gift)n++,j(m.work.save(n,p).best),!r&&n===y&&i();else if(++a===w)return z([...R,...t]),F(o.due),k(`break`),!1}return t.length&&z([...R,...t]),F(e),e>=v*1e3&&k(`finished`),e<v*1e3}function Q(){Z()&&k(`paused`)}u(H,Q);let ve=(0,_.useEffectEvent)(Z);(0,_.useEffect)(()=>{if(!H)return;let e;function t(){ve()&&(e=requestAnimationFrame(t))}return e=requestAnimationFrame(t),()=>cancelAnimationFrame(e)},[H]);function $(e){H&&Z()&&L(e)}return(0,T.jsxs)(ie,{children:[(0,T.jsx)(s,{title:t.work.title,scoreLabel:`Подарки`,score:(0,T.jsxs)(`span`,{"data-completed":G,children:[U,` / `,y]}),secondary:{label:`Задачи`,value:K?(0,T.jsx)(fe,{children:q}):q},record:A,extra:{label:`Время`,value:`${v-Math.floor(P/1e3)} с`},onPause:H?Q:void 0}),(0,T.jsxs)(ae,{children:[(0,T.jsxs)(oe,{"aria-hidden":`true`,children:[S.map(({left:e,upper:t,label:n},r)=>(0,T.jsx)(se,{$left:e,$upper:t,$active:I===r},n)),[ee,h,te].map((e,t)=>(0,T.jsx)(ce,{src:e,alt:``,$left:Y?.left,hidden:t!==(Y?Y.upper?1:2:0)},e)),N.map(e=>{let t=(P-e.due)/b;if(t<-C(e)||t>1200)return null;let n=R.includes(e),r=ge.indexOf(e);if(r>=0){let{left:t,upper:n}=S[e.lane],i=(P-e.due)/850;return i>=1?null:(0,T.jsxs)(pe,{style:{opacity:Math.min(1,(1-i)*4)},children:[(0,T.jsx)(`img`,{src:D[e.variant],alt:``,"data-variant":e.variant,style:{left:t?`33%`:`67%`,top:n?`41%`:`63%`,translate:`${(t?-1:1)*380*i}% ${i*(640*i-650)}%`,rotate:`${i*400}deg`}}),(0,T.jsx)(`span`,{children:O[r%O.length]})]},e.due)}if(n&&t>450)return null;let{rotation:i,sinceLanding:a,...o}=re(e,n?0:t);if(a>=0){if(!e.gift&&K)return null;let t=a/700;return t>=1?null:(0,T.jsx)(f,{style:{...o,translate:`0 ${-t*180}%`,opacity:Math.min(1,(1-t)*2)},children:e.reaction},e.due)}return(0,T.jsx)(le,{$hit:n,style:o,children:n?`+1`:(0,T.jsx)(`img`,{style:{rotate:i+`deg`},"data-task":!e.gift,"data-variant":e.variant,src:D[e.variant],alt:``})},e.due)})]}),H&&S.map(({label:e},t)=>(0,T.jsx)(ue,{"aria-label":e,"aria-pressed":I===t,onPointerDown:()=>$(t),onClick:e=>{e.detail||$(t)}},e)),E===`break`?(0,T.jsxs)(d,{role:`dialog`,"aria-labelledby":`break-title`,children:[(0,T.jsx)(`h2`,{id:`break-title`,children:`Лиза, ты чего?`}),(0,T.jsx)(`p`,{children:`Уже декабрь! Хватит работать!`}),(0,T.jsxs)(`p`,{children:[`Задачи переносим на январь.`,(0,T.jsx)(`br`,{}),`Теперь лови только подарки.`]}),(0,T.jsxs)(`strong`,{children:[`Подарки · `,U,` / `,y]}),(0,T.jsx)(n,{autoFocus:!0,onClick:X,children:`Ловить подарки`})]}):!H&&(0,T.jsxs)(d,{children:[E===`paused`&&(0,T.jsx)(`h2`,{children:`Пауза`}),E===`finished`&&(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`h2`,{children:c({replay:M.replay,won:G,improved:_e})}),(0,T.jsxs)(`p`,{children:[`Подарков — `,U,`. Задачи подождут до января!`,(0,T.jsx)(`br`,{}),G?`Пора отдыхать!`:`Для победы нужно поймать ${J}.`]})]}),E===`ready`&&(0,T.jsx)(o,{role:e,difficulty:p,onChange:e=>{g(e),j(m.work.read(e))}}),(0,T.jsxs)(l,{phase:E,onPlay:X,onFinish:()=>k(`finished`),onPostcard:a,completed:r,children:[K||E===`finished`?(0,T.jsxs)(`p`,{children:[`Задачи подождут до января! Для победы поймай `,J,` за `,v,` секунд.`]}):(0,T.jsxs)(`p`,{children:[`За `,v,` секунд поймай `,J,` и `,y===1?`одну задачу`:`7 задач`,`.`]}),(0,T.jsxs)(de,{children:[(0,T.jsx)(`dt`,{children:`Подарки`}),(0,T.jsxs)(`dd`,{children:[(0,T.jsx)(`img`,{src:D.red,alt:`Красный подарок`}),(0,T.jsx)(`img`,{src:D.green,alt:`Зелёный подарок`}),(0,T.jsx)(`img`,{src:D.purple,alt:`Фиолетовый подарок`})]}),(0,T.jsx)(`dt`,{children:`Задачи`}),(0,T.jsxs)(`dd`,{children:[(0,T.jsx)(`img`,{src:D.jira,alt:`Jira`}),(0,T.jsx)(`img`,{src:D.confluence,alt:`Confluence`})]})]}),(0,T.jsx)(`p`,{children:`Нажми на полку, пока предмет с неё не упал. Лиза подставит руки и будет ждать, пока ты не выберешь другую полку.`}),(0,T.jsx)(`p`,{children:`Можно нажать и на сам предмет. За промахи очки не снимаются.`})]})]})]}),H&&(0,T.jsx)(`strong`,{role:`status`,children:G?`Открытка твоя! Задачи подождут до января.`:K?`Лови только подарки!`:`Нажми на нужную полку`})]})}export{k as default};