import{a as e,i as t,n,r,t as i}from"./useGamePause-oYfMuqri.js";import{t as a}from"./records-u9emz3vJ.js";import{b as o,c as s,d as c,l,m as u,s as d,y as f}from"./index-Bob_IpsX.js";import{n as p,t as m}from"./boardStyles-CBx9A3LJ.js";var h=o(f(),1),g=u.div`
  justify-self: center;
  width: min(100%, 410px);
  padding: clamp(14px, 4vw, 24px);
  position: relative;
  overflow: hidden;
  border: 1px solid #aa8555;
  border-radius: 14px;
  background: radial-gradient(ellipse at top, #483629, #261e18);
  text-align: center;
  p { margin: 14px 0 0; min-height: 1.4em; }
`,_=u.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 7px;
  aspect-ratio: 1;
  button {
    border: 1px solid #e6cb9460;
    color: #fff7de;
    font: bold clamp(22px, 6vw, 36px) Georgia, serif;
    text-shadow: 0 1px 3px #331e16;
    touch-action: manipulation;
  }
  button:nth-child(1) { border-radius: 100% 8px 8px 8px; background: #a63e44; }
  button:nth-child(2) { border-radius: 8px 100% 8px 8px; background: #397454; }
  button:nth-child(3) { border-radius: 8px 8px 8px 100%; background: #bf9239; color: #362715; text-shadow: none; }
  button:nth-child(4) { border-radius: 8px 8px 100% 8px; background: #38678a; }
  button:disabled { opacity: 1; }
  button[data-lit='true'], button:enabled:active {
    filter: brightness(1.65);
    box-shadow: inset 0 0 0 5px #fff3cc;
  }
  button:focus-visible { outline: 3px solid white; outline-offset: -6px; }
`,v=u.strong`
  position: absolute;
  top: 12%;
  left: 50%;
  transform: translateX(-50%);
  padding: 5px 12px;
  border-radius: 6px;
  background: #fff3d4;
  color: #582821;
  pointer-events: none;
  white-space: nowrap;
`,y=l(),b=[`Красный`,`Зелёный`,`Жёлтый`,`Синий`];function x({role:o,completed:l,onWin:u,onPostcard:f}){let[x,S]=(0,h.useState)(o===`admin`?`easy`:`normal`),[C,w]=(0,h.useState)(`ready`),[T,E]=(0,h.useState)(`lead`),[D,O]=(0,h.useState)(1),[k,A]=(0,h.useState)(0),[j,M]=(0,h.useState)(()=>a.melody.read(x)),[N,P]=(0,h.useState)({replay:l,best:j}),[F,I]=(0,h.useState)(!1),[L,R]=(0,h.useState)(0),z=(0,h.useRef)(null),B=(0,h.useRef)(null),V=C===`playing`,H=x===`easy`?3:10,U=s.beat*s.beats[k],W=s.sectors[k];(0,h.useEffect)(()=>{if(!F)return;let e=window.setTimeout(()=>I(!1),1800);return()=>clearTimeout(e)},[F]),(0,h.useEffect)(()=>()=>{z.current?.close()},[]);function G(){z.current?.suspend(),w(`paused`)}i(V,G),(0,h.useEffect)(()=>{if(!V||T===`input`)return;let e=T===`lead`?650:U*(T===`note`?750:250),t=B.current??e,n=performance.now()+t;T===`note`&&B.current===null&&d(z.current,s.pitches[k],e/1e3);let r=!1,i=window.setTimeout(()=>{r=!0,B.current=null,T===`note`?E(`gap`):T===`lead`?E(`note`):k+1===D?(A(0),E(`input`)):(A(k+1),E(`note`))},t);return()=>{clearTimeout(i),r||(B.current=Math.max(0,n-performance.now()))}},[V,T,U,k,D]);function K(){z.current?.close().catch(()=>{}),z.current=null,w(`finished`)}function q(){!z.current&&window.AudioContext&&(z.current=new AudioContext),z.current?.resume().catch(()=>{}),C!==`paused`&&(B.current=null,P({replay:l,best:j}),I(!1),O(1),R(0),A(0),E(`lead`)),w(`playing`)}function J(e){V&&T===`input`&&(e===W?(d(z.current,s.pitches[k],Math.max(.15,s.beat*s.beats[k]*.75)),k+1<D?A(k+1):(R(D),(j===null||D>j)&&M(a.melody.save(D,x).best),D===H&&!l&&(I(!0),u()),D===s.pitches.length?w(`finished`):(A(0),O(D+1),E(`lead`)))):w(`finished`))}return(0,y.jsxs)(m,{children:[(0,y.jsx)(t,{title:c.melody.title,scoreLabel:`Раунд`,score:D,record:j||null,extra:{label:`Собрано нот`,value:L},onPause:V?G:void 0}),(0,y.jsxs)(g,{children:[(0,y.jsx)(_,{role:`group`,"aria-label":`Музыкальные секторы`,children:b.map((e,t)=>(0,y.jsx)(`button`,{"aria-label":e,"data-lit":V&&T===`note`&&W===String(t+1),disabled:!V||T!==`input`,onClick:()=>J(String(t+1)),children:t+1},e))}),(0,y.jsx)(`p`,{role:`status`,children:V&&(T===`input`?`Твой ход`:`Запомни последовательность`)}),V&&F&&(0,y.jsx)(v,{role:`status`,children:`Открытка твоя!`}),!V&&(0,y.jsxs)(p,{children:[C===`ready`&&(0,y.jsx)(e,{role:o,difficulty:x,onChange:e=>{S(e),M(a.melody.read(e))}}),C===`paused`&&(0,y.jsx)(`h2`,{children:`Пауза`}),C===`finished`&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(`h2`,{children:n({replay:N.replay,won:L>=H,improved:N.best!==null&&L>N.best})}),(0,y.jsxs)(`p`,{children:[s.title,` · Собрано нот — `,L,` из `,s.pitches.length]})]}),(0,y.jsxs)(r,{phase:C,onPlay:q,onFinish:K,onPostcard:f,completed:l,children:[(0,y.jsx)(`p`,{children:`Послушай мелодию и запомни, в каком порядке загораются цветные секторы. Когда увидишь «Твой ход», нажми на них в том же порядке.`}),(0,y.jsx)(`p`,{children:`В каждом раунде добавляется одна нота. Повторяй всю цепочку с самого начала.`}),(0,y.jsxs)(`p`,{children:[`Для победы повтори цепочку из `,H,` нот. Потом можешь доиграть мелодию до конца. Первая ошибка завершит попытку.`]})]})]})]})]})}export{x as default};