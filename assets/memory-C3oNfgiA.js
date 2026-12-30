import{a as e,i as t,n,r,t as i}from"./useGamePause-oYfMuqri.js";import{t as a}from"./records-u9emz3vJ.js";import{b as o,d as s,l as c,m as l,p as u,y as d}from"./index-Bob_IpsX.js";import{t as f}from"./time-C1GWSuSZ.js";import{n as p,t as m}from"./boardStyles-CBx9A3LJ.js";var h=`/liza_advent_2026/assets/castle-couple-rjWgeXai.jpg`,g=`/liza_advent_2026/assets/castle-DY38YEIr.jpg`,_=`/liza_advent_2026/assets/cat-CzwgrGU5.jpg`,v=`/liza_advent_2026/assets/chihuahua-tbhV-q7Q.jpg`,y=`/liza_advent_2026/assets/dog-portrait-k4YO6B-r.jpg`,b=`/liza_advent_2026/assets/fan-C2ppgy66.jpg`,x=`/liza_advent_2026/assets/festive-hats-3XodZw8y.jpg`,S=`/liza_advent_2026/assets/lake-CNzSF24d.jpg`,C=`/liza_advent_2026/assets/pineapple-UjJNSYTB.jpg`,w=`/liza_advent_2026/assets/sunglasses-BjJk6Da4.jpg`,T=`/liza_advent_2026/assets/sunhat-B_T20Lhd.jpg`,E=`/liza_advent_2026/assets/tower-CUAcpqJb.jpg`,D=o(d(),1),O=l.div`
  position: relative;
  display: grid;
  --rows: ${({$columns:e})=>e===2?2:6};
  grid-template-columns: repeat(${({$columns:e})=>e}, minmax(0, 1fr));
  gap: 5px;
  padding: 5px;
  border: 3px double #b28e58;
  border-radius: 6px;
  background: #192b22;
`,k=u`
  45% { transform: translateY(-5px) scale(1.035); }
`,A=l.button`
  position: relative;
  --tile-frame: #302319;
  width: 100%;
  aspect-ratio: 1;
  max-height: max(44px, calc((100svh - 234px) / var(--rows)));
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--gold);
  font-size: clamp(24px, 6vmin, 42px);
  line-height: 1;
  perspective: 480px;
  touch-action: manipulation;

  &::before, > span {
    display: grid;
    place-items: center;
    position: absolute;
    inset: 0;
    border: 1px solid #ac925e;
    border-radius: inherit;
    backface-visibility: hidden;
  }
  &::before { content: '✧'; background: #294435; }
  > span img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  &:enabled:hover::before { background: #345441; }
  > span { overflow: hidden; background: var(--tile-frame); border: 2px solid var(--tile-frame); transform: rotateY(-180deg); }
  &[data-open='true']::before { transform: rotateY(180deg); }
  &[data-open='true'] > span { transform: rotateY(0); }

  @media (prefers-reduced-motion: no-preference) {
    &::before, > span { transition: transform 280ms ease-in-out; }
    [data-won='true'] > & { animation: ${k} 350ms ease-in-out; }
  }
`,j=c(),M=[[`chihuahua`,`чихуахуа`],[`cat`,`серый кот`],[`fan`,`девушка с веером`],[`castle`,`девушка в шляпе с ушками`],[`castle-couple`,`пара у замка`],[`sunglasses`,`пара в тёмных очках`],[`sunhat`,`девушка в панаме`],[`dog-portrait`,`мужчина с чихуахуа`],[`festive-hats`,`пара в праздничных шапках`],[`lake`,`пара у озера`],[`tower`,`мужчина на фоне башни`],[`pineapple`,`мужчина с напитком в ананасе`]].map(([e,t])=>({name:t,src:new URL(Object.assign({"./assets/castle-couple.jpg":h,"./assets/castle.jpg":g,"./assets/cat.jpg":_,"./assets/chihuahua.jpg":v,"./assets/dog-portrait.jpg":y,"./assets/fan.jpg":b,"./assets/festive-hats.jpg":x,"./assets/lake.jpg":S,"./assets/pineapple.jpg":C,"./assets/sunglasses.jpg":w,"./assets/sunhat.jpg":T,"./assets/tower.jpg":E})[`./assets/${e}.jpg`],import.meta.url).href}));function N(e){let t=M.slice(0,e),n=[...t,...t];for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1)),r=n[e];n[e]=n[t],n[t]=r}return{deck:n,selected:[],matched:[],hideAt:0}}var P={easy:2,normal:M.length};function F({role:o,completed:c,onWin:l,onPostcard:u}){let[d,h]=(0,D.useState)(o===`admin`?`easy`:`normal`),g=d===`easy`?2:4,_=P[d],[v,y]=(0,D.useState)(()=>N(_)),[b,x]=(0,D.useState)(`ready`),[S,C]=(0,D.useState)(0),[w,T]=(0,D.useState)(()=>a.memory.read(d)),[E,k]=(0,D.useState)(``),M=(0,D.useRef)(0),{deck:F,selected:I,matched:L,hideAt:R}=v;function z(e){h(e),y(N(P[e])),T(a.memory.read(e))}function B(){C(performance.now()-M.current),x(`paused`)}(0,D.useEffect)(()=>{if(b!==`playing`)return;let e=window.setInterval(()=>C(performance.now()-M.current),100);return()=>window.clearInterval(e)},[b]),(0,D.useEffect)(()=>{if(b!==`playing`||!R)return;let e=window.setTimeout(()=>{y(e=>({...e,selected:[],hideAt:0}))},R-(performance.now()-M.current));return()=>window.clearTimeout(e)},[b,R]),i(b===`playing`,B);function V(){(b===`won`||b===`finished`)&&y(N(_));let e=b===`paused`?S:0;M.current=performance.now()-e,C(e),x(`playing`)}function H(e,t){if(b!==`playing`||R||I.includes(e)||L.includes(e))return;let r=t-M.current,[i]=I;if(i===void 0||F[i]!==F[e]){y({...v,selected:[...I,e],hideAt:i===void 0?0:r+650});return}let o=[...L,i,e];if(y({...v,selected:[],matched:o}),o.length===F.length){let e=a.memory.save(Math.floor(r/100),d);T(e.best),k(n({replay:c,won:!0,improved:e.improved})),C(r),x(`won`),l()}}return(0,j.jsxs)(m,{children:[(0,j.jsx)(t,{title:s.memory.title,scoreLabel:`Пары`,score:`${L.length/2} / ${_}`,record:w===null?null:f(w,`tenths`),extra:{label:`Время`,value:f(Math.floor(S/100))},onPause:b===`playing`?B:void 0}),(0,j.jsxs)(O,{$columns:g,"data-won":b===`won`,children:[F.map(({src:e,name:t},n)=>{let r=L.includes(n),i=r||I.includes(n);return(0,j.jsx)(A,{"data-open":i,"data-matched":r,style:b===`won`?{animationDelay:`${180+Math.floor(n/g)*55}ms`}:void 0,"aria-label":i?`Карточка ${n+1}: ${t}`:`Открыть карточку ${n+1}`,disabled:b!==`playing`||i||!!R,onClick:e=>H(n,e.timeStamp),children:(0,j.jsx)(`span`,{"aria-hidden":`true`,children:(0,j.jsx)(`img`,{src:e,alt:``,draggable:!1})})},n)}),b!==`playing`&&(0,j.jsxs)(p,{children:[(b===`won`||b===`finished`)&&(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`h2`,{children:b===`won`?E:n({replay:c,won:!1})}),(0,j.jsxs)(`p`,{children:[`Твоё время — `,f(Math.floor(S/100))]})]}),b===`paused`&&(0,j.jsx)(`h2`,{children:`Пауза`}),b===`ready`&&(0,j.jsx)(e,{role:o,difficulty:d,onChange:z}),(0,j.jsxs)(r,{phase:b,onPlay:V,onFinish:()=>x(`finished`),onPostcard:u,completed:c,children:[(0,j.jsxs)(`p`,{children:[`Найди все пары одинаковых картинок. На поле `,_===2?`две пары`:`${_} пар`,`.`]}),(0,j.jsx)(`p`,{children:`Открой две плитки подряд. Если картинки совпадут, они останутся открытыми. Если нет, запомни их места, пока плитки не перевернулись обратно.`}),(0,j.jsx)(`p`,{children:`Собери все пары как можно быстрее. Время на паузе не учитывается.`})]})]})]})]})}export{F as default};