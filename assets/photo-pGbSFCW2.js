import{a as e,i as t,n,r,t as i}from"./useGamePause-oYfMuqri.js";import{b as a,d as o,l as s,m as c,p as l,y as u}from"./index-Bob_IpsX.js";import{n as d,t as f}from"./boardStyles-CBx9A3LJ.js";import{t as p}from"./records-u9emz3vJ.js";var m=a(u(),1),h=`/liza_advent_2026/assets/cats-bXM_IIsb.png`,g=`/liza_advent_2026/assets/cats2-HrgxtrcX.png`,_={normal:{seconds:30,target:10},easy:{seconds:5,target:1}},v=[[14,21,14],[30,26,13],[50,33,12],[73,34,13],[7.5,56,14],[35,53,13],[52,57,12],[77,57,14],[21.5,66,14],[43,74,16],[63,72,15],[92,70,15],[28,93,18],[51,96,19],[73,92,18],[91,98,16]];function y(e){return e[Math.floor(Math.random()*e.length)]}function b(e,t){let n=y(v.map((e,t)=>t).filter(n=>n!==t?.spot&&e.every(e=>e.spot!==n))),r=y(Array.from({length:10},(e,t)=>t).filter(n=>n!==t?.sprite&&e.every(e=>e.sprite!==n)));return[...e,{spot:n,sprite:r}]}function x(){let e=[];for(;e.length<3;)e=b(e);return e}function S(){return 1e3+Math.floor(Math.random()*1e3)}function C(e,t){let n=e.filter(e=>e!==t);return n.length<3?b(n,t):n}var w=c.div`
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border: 1px solid #c49854;
  border-radius: 12px;
  background: #593329 url(${`/liza_advent_2026/assets/city-CYS7f7dl.jpg`}) center / cover;
  touch-action: manipulation;
  user-select: none;
  cursor: crosshair;
`,T=l`
  from { opacity: .2; transform: translateY(3%) scale(.94); }
`,E=c.button`
  position: absolute;
  transform: translate(-50%, -100%);
  padding: 0;
  border: 0;
  background: transparent;
  cursor: crosshair;
  -webkit-tap-highlight-color: transparent;

  display: flex;
  align-items: end;
  justify-content: center;
  svg {
    display: block;
    width: 100%;
    height: 100%;
    overflow: hidden;
    pointer-events: none;
    filter: drop-shadow(0 2px 2px #28110699);
    transform-origin: bottom;
    @media (prefers-reduced-motion: no-preference) {
      animation: ${T} 340ms ease-out;
    }
  }
`,D=l`
  from { opacity: 1; transform: translate(-50%, -50%) scale(.7); }
  to { opacity: 0; transform: translate(-50%, -50%) scale(1.25); }
`,O=c.div`
  position: absolute;
  pointer-events: none;
  width: 20%;
  aspect-ratio: 1;
  border: 2px solid white;
  border-radius: 8%;
  box-shadow: 0 0 12px #fff9;
  transform: translate(-50%, -50%);
  @media (prefers-reduced-motion: no-preference) {
    background: radial-gradient(white, #fff8da99 45%, transparent 72%);
    animation: ${D} 280ms ease-out forwards;
  }
`,k=s(),A=[[h,`72 40 430 470`,`polygon(0 0,100% 0,100% 60%,90% 100%,0 100%)`],[h,`470 110 570 395`,`polygon(10% 0,100% 0,100% 100%,0 100%,0 55%)`],[h,`1065 25 400 480`],[h,`35 515 420 490`],[h,`540 520 385 470`],[h,`980 530 510 470`],[g,`210 30 580 505`],[g,`855 30 450 520`],[g,`110 550 575 460`],[g,`730 570 715 420`]];function j({role:a,completed:s,onWin:c,onPostcard:l}){let[u,h]=(0,m.useState)(a===`admin`?`easy`:`normal`),{seconds:g,target:y}=_[u],[T,D]=(0,m.useState)(`ready`),[j,M]=(0,m.useState)(x),[N,P]=(0,m.useState)(0),[F,I]=(0,m.useState)(()=>p.photo.read(u)),[L,R]=(0,m.useState)({replay:s,best:F}),[z,B]=(0,m.useState)(0),[V,H]=(0,m.useState)(null),U=L.best!==null&&N>L.best,W=N>=y,G=L.replay?U?`Новый рекорд!`:``:W?`Открытка твоя!`:``,K=(0,m.useRef)(0),q=(0,m.useRef)(j),J=(0,m.useRef)(1/0),Y=T===`playing`,X=g*1e3;function Z(e){q.current=e,M(e)}function Q(){T!==`paused`&&(Z(x()),J.current=S(),R({replay:s,best:F}),P(0),B(0)),K.current=performance.now()-(T===`paused`?z:0),D(`playing`)}function $(){let e=performance.now()-K.current;B(Math.min(e,X)),D(e>=X?`finished`:`paused`),H(null)}i(Y,$),(0,m.useEffect)(()=>{if(!Y)return;let e;function t(){let n=performance.now()-K.current;if(B(Math.min(n,X)),n>=X){D(`finished`);return}if(n>=J.current){let e=b(q.current);Z(e),J.current=e.length===5?1/0:n+S()}let r=Math.min(1e3-n%1e3,J.current-n);e=window.setTimeout(t,Math.ceil(r))}return e=window.setTimeout(t,0),()=>window.clearTimeout(e)},[Y,X]),(0,m.useEffect)(()=>{if(!V)return;let e=window.setTimeout(()=>H(null),280);return()=>window.clearTimeout(e)},[V]);function ee(e,t){if(!Y||t-K.current>=X)return;let n=N+1;P(n),q.current.length===5&&(J.current=t-K.current+S()),Z(C(q.current,e)),I(p.photo.save(n,u).best),n===y&&!s&&c()}return(0,k.jsxs)(f,{children:[(0,k.jsx)(t,{title:o.photo.title,scoreLabel:`Снимки`,score:N,record:F,extra:{label:`Осталось`,value:`${g-Math.floor(z/1e3)} с`},onPause:Y?$:void 0}),(0,k.jsxs)(w,{onClick:e=>{if(!Y)return;let t=e.currentTarget.getBoundingClientRect(),n=e.target.closest(`button`)?.getBoundingClientRect(),r=n?n.left+n.width/2:e.clientX,i=n?n.top+n.height/2:e.clientY;H({id:e.timeStamp,left:r-t.left+`px`,top:i-t.top+`px`})},children:[j.map(e=>{let[t,n,r]=v[e.spot],[i,a,o]=A[e.sprite],[,,s,c]=a.split(` `).map(Number),l=100/Math.max(s,c);return(0,k.jsx)(E,{disabled:!Y,"aria-label":`Сфотографировать кота ${e.sprite+1}`,style:{left:t+`%`,top:n+`%`,width:r+`%`,height:r+`%`},onClick:()=>ee(e,performance.now()),children:(0,k.jsx)(`svg`,{viewBox:a,style:{clipPath:o,width:s*l+`%`,height:c*l+`%`},"aria-hidden":`true`,children:(0,k.jsx)(`image`,{href:i,width:`1536`,height:`1024`})})},e.spot)}),Y&&V&&(0,k.jsx)(O,{style:{left:V.left,top:V.top}},V.id),!Y&&(0,k.jsxs)(d,{children:[T===`paused`&&(0,k.jsx)(`h2`,{children:`Пауза`}),T===`finished`&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`h2`,{children:n({replay:L.replay,won:W,improved:U})}),(0,k.jsxs)(`p`,{children:[`Удачных снимков — `,N]})]}),T===`ready`&&(0,k.jsx)(e,{role:a,difficulty:u,onChange:e=>{h(e),I(p.photo.read(e))}}),(0,k.jsxs)(r,{phase:T,onPlay:Q,onFinish:()=>D(`finished`),onPostcard:l,completed:s,children:[(0,k.jsxs)(`p`,{children:[`За `,g,` секунд сфотографируй `,y===1?`хотя бы одного кота`:`хотя бы ${y} котов`,`.`]}),(0,k.jsx)(`p`,{children:`Нажми прямо на котика. Он исчезнет с поля, а ты получишь одно очко. За промах очки не снимаются.`}),(0,k.jsx)(`p`,{children:`Ищи новых котов на улицах города. После победы продолжай снимать до конца таймера, чтобы улучшить рекорд.`})]})]})]}),Y&&G&&(0,k.jsx)(`strong`,{role:`status`,children:G})]})}export{j as default};