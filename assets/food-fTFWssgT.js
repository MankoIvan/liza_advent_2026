import{a as e,i as t,n,r,t as i}from"./useGamePause-oYfMuqri.js";import{t as a}from"./pointer-cMGRp-W6.js";import{t as o}from"./records-u9emz3vJ.js";import{b as s,d as c,l,m as u,y as d}from"./index-Bob_IpsX.js";import{n as f,r as p,t as ee}from"./boardStyles-CBx9A3LJ.js";import{n as m,t as h}from"./audio-B9L4o7tU.js";var g=`/liza_advent_2026/assets/borsch-BNzTiuYX.png`,_=`/liza_advent_2026/assets/burger-CsOCDaLg.png`,v=`/liza_advent_2026/assets/candy-3paGVHB0.png`,y=`/liza_advent_2026/assets/cola-C0AWVQ0j.png`,b=`/liza_advent_2026/assets/cutlets-fME0YPrs.png`,x=`/liza_advent_2026/assets/finished-BNWczzsv.png`,S=`/liza_advent_2026/assets/fish-DgkICRD7.png`,C=`/liza_advent_2026/assets/idle-MzmqllV4.png`,w=`/liza_advent_2026/assets/pasta-qUBF6Gtg.png`,T=`/liza_advent_2026/assets/pie-CF1vLL6k.png`,E=`/liza_advent_2026/assets/pizza-CWQZ6lkc.png`,D=`/liza_advent_2026/assets/sad-CRtyANfs.png`,O=`/liza_advent_2026/assets/salad-OImN64L3.png`,k=`/liza_advent_2026/assets/step-one-Do2bn9Xg.png`,A=`/liza_advent_2026/assets/step-two-FGLvFCto.png`,j=`/liza_advent_2026/assets/tom-yum-B9qVf3u-.png`,M=`/liza_advent_2026/assets/zucchini-B7EAalJh.png`,N=s(d(),1),te={normal:150,easy:10},P=[[`cutlets`,`Котлеты`],[`pasta`,`Паста`],[`burger`,`Бургер`],[`pie`,`Пирог`],[`pizza`,`Пицца`],[`salad`,`Салат`],[`borsch`,`Борщ`],[`cola`,`Кола`],[`candy`,`Конфеты`],[`fish`,`Рыба`],[`zucchini`,`Кабачки`],[`tom-yum`,`Том ям`]];function F(e){return e>=9}var I=92;function L(e){return{x:50,direction:1,lastStep:-90,sad:0,misses:0,replyLeft:0,replyX:50,time:0,nextDrop:0,drops:[],score:0,lives:e}}function R(e,t,n,r=Math.random){let i=Math.max(0,e.replyLeft-t);if(e.lives===0)return{...e,replyLeft:i};let a=Math.max(9,Math.min(91,n)),o=e.time+t,{score:s,lives:c,nextDrop:l,misses:u,replyX:d}=e,f=.033*(1+Math.min(e.score/1e3,.25)),p=[];for(let n of e.drops){let e=n.y+t*f,r=F(n.kind);n.y<76&&e>=76&&Math.abs(a-n.x)<=10?r?(c--,i=0):s+=10:!r&&e>=I?(c-=.5,u++,d=n.x,i=850):e<110&&p.push({...n,y:e})}return c>0&&o>=l&&(p.push({id:l,kind:Math.floor(r()*P.length),x:9+r()*82,y:-5}),l+=1050),{x:a,time:o,drops:p,nextDrop:l,score:s,misses:u,replyLeft:i,replyX:d,lives:Math.max(0,c),sad:c<e.lives?700:Math.max(0,e.sad-t),direction:a===e.x?e.direction:Math.sign(a-e.x),lastStep:a===e.x?e.lastStep:o}}var z=u.span`
  display: inline-block;
  -webkit-text-stroke: 1px currentColor;
  &[data-fill='empty'] { -webkit-text-fill-color: transparent; }
  &[data-fill='half'] {
    background: linear-gradient(to right, currentColor 50%, transparent 50%);
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`,B=u.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  max-height: max(300px, calc(100svh - 185px));
  overflow: hidden;
  isolation: isolate;
  border: 3px double #b28e58;
  border-radius: 8px;
  background: linear-gradient(0deg, #ac8058 0 3%, transparent 3%),
    repeating-linear-gradient(90deg, #ffedcd 0 10%, #f9e3be 10% 20%);
  touch-action: none;
  user-select: none;
  &::before {
    content: '';
    position: absolute;
    inset-inline: 0;
    top: ${76}%;
    border-top: 1px dashed #80432199;
    pointer-events: none;
  }
  > img { position: absolute; object-fit: contain; pointer-events: none; }
`,V=u.img`
  &[data-bad='true'] { filter: drop-shadow(0 0 3px #f21b29) drop-shadow(0 0 7px #ed1726); }
  object-position: center bottom;
  width: 13%;
  height: 10%;
  transform: translate(-50%, -50%);
`,H=u.img`
  bottom: 2%;
  height: 26%;
  width: 19%;
  object-position: center bottom;
`,U=u(p)`
  top: 91%;
  white-space: nowrap;
  pointer-events: none;
`,ne=u.strong`
  position: absolute;
  top: 12%;
  inset-inline: 5%;
  color: #582821;
  text-shadow: 0 1px #fff;
`,re=u.img`
  width: min(45%, 180px);
  height: min(18svh, 145px);
  object-fit: contain;
`,W=l(),G=[`Ой-ой!`,`Мой обед!`,`Ну блииин!`,`Мимо рта!`,`Вернись!`,`Эх, Лиза!`],K=Object.assign({"./assets/borsch.png":g,"./assets/burger.png":_,"./assets/candy.png":v,"./assets/cola.png":y,"./assets/cutlets.png":b,"./assets/finished.png":x,"./assets/fish.png":S,"./assets/idle.png":C,"./assets/pasta.png":w,"./assets/pie.png":T,"./assets/pizza.png":E,"./assets/sad.png":D,"./assets/salad.png":O,"./assets/step-one.png":k,"./assets/step-two.png":A,"./assets/tom-yum.png":j,"./assets/zucchini.png":M}),q=e=>K[`./assets/${e}.png`];function J({role:s,completed:l,onWin:u,onPostcard:d}){let[p,g]=(0,N.useState)(s===`admin`?`easy`:`normal`),_=te[p],v=p===`easy`?1:3,[y,b]=(0,N.useState)(()=>L(v)),[x,S]=(0,N.useState)(`ready`),[C,w]=(0,N.useState)(()=>o.food.read()),[{initialBest:T,replay:E},D]=(0,N.useState)({initialBest:C,replay:l}),O=(0,N.useRef)(y),k=(0,N.useRef)(null),A=(0,N.useRef)(new Set),[j,M]=(0,N.useState)(null),I=(0,N.useRef)(null),K=(0,N.useRef)(null),[J,Y]=(0,N.useState)(``),X=x===`playing`;(0,N.useEffect)(()=>()=>{k.current?.close().catch(()=>{})},[]),(0,N.useEffect)(()=>{if(!J)return;let e=window.setTimeout(()=>Y(``),1800);return()=>window.clearTimeout(e)},[J]),(0,N.useEffect)(()=>{y.score>=_&&!l&&u()},[y.score,l,u,_]),(0,N.useEffect)(()=>{if(!X)return;let e=k.current&&m(k.current,`food`),t,n=performance.now(),r=A.current;function i(e){let a=Math.min(64,Math.max(0,e-n));n=e;let s=O.current,c=Number(r.has(`ArrowRight`))-Number(r.has(`ArrowLeft`)),l=R(s,a,K.current??I.current?.target??s.x+c*a*.085);K.current=null,O.current=l,b(l),l.score>s.score&&h(k.current,`good`),l.lives<s.lives&&h(k.current,`bad`),l.score>s.score&&w(o.food.save(l.score).best),!E&&s.score<_&&l.score>=_&&Y(`Открытка твоя!`),E&&T!==null&&s.score<=T&&l.score>T&&Y(`Новый рекорд!`),l.lives===0&&!l.replyLeft?S(`finished`):t=requestAnimationFrame(i)}function a(e){e.altKey||e.metaKey||e.ctrlKey||(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(e.preventDefault(),e.type===`keydown`?(M(null),r.add(e.key)):r.delete(e.key))}function s(){S(`paused`)}return t=requestAnimationFrame(i),window.addEventListener(`keydown`,a),window.addEventListener(`keyup`,a),window.addEventListener(`blur`,s),()=>{e?.(),cancelAnimationFrame(t),r.clear(),I.current=null,K.current=null,window.removeEventListener(`keydown`,a),window.removeEventListener(`keyup`,a),window.removeEventListener(`blur`,s)}},[X,_,E,T]),i(X,()=>S(`paused`));function ie(){try{k.current??=new AudioContext,k.current.resume().catch(()=>{})}catch{}x!==`paused`&&(O.current=L(v),b(O.current),D({replay:l,initialBest:o.food.read()})),M(0),Y(``),S(`playing`)}let ae=y.time-y.lastStep<90?y.direction:0,Z=X&&!y.sad?j??ae:0,oe=y.sad?`sad`:Z?Math.floor(y.lastStep/145)%2?`step-one`:`step-two`:`idle`,Q=1-y.replyLeft/850,$=x===`ready`?v:y.lives;return(0,W.jsxs)(ee,{children:[(0,W.jsx)(t,{title:c.food.title,score:(0,W.jsx)(`span`,{"data-completed":l,children:l?`✓ ${y.score}`:`${y.score} / ${_}`}),record:C||null,extra:{label:`Жизни`,value:(0,W.jsx)(`span`,{role:`img`,"aria-label":`Жизни: ${$.toLocaleString(`ru-RU`)}`,children:Array.from({length:v},(e,t)=>(0,W.jsx)(z,{"data-fill":$>=t+1?`full`:$>t?`half`:`empty`,children:`♥`},t))})},onPause:X?()=>S(`paused`):void 0}),(0,W.jsxs)(B,{"aria-label":`Игровое поле`,onPointerDown:e=>{X&&e.isPrimary&&e.button===0&&(e.currentTarget.setPointerCapture(e.pointerId),M(0),I.current={id:e.pointerId,origin:e.clientX,lastX:e.clientX,x:O.current.x,target:O.current.x})},onPointerMove:e=>{let t=I.current;t?.id===e.pointerId&&a(t.lastX,e.clientX)&&(M(Math.sign(e.clientX-t.lastX)),t.lastX=e.clientX,t.target=t.x+(e.clientX-t.origin)*100/e.currentTarget.clientWidth,K.current=t.target)},onLostPointerCapture:e=>{I.current?.id===e.pointerId&&(I.current=null,M(0))},children:[y.drops.map(e=>(0,W.jsx)(V,{"data-bad":F(e.kind),src:q(P[e.kind][0]),alt:P[e.kind][1],style:{left:e.x+`%`,top:e.y+`%`,opacity:e.y>=76?.7:1}},e.id)),x!==`finished`&&(0,W.jsx)(H,{src:q(oe),alt:`Персонаж`,style:{left:y.x+`%`,transform:`translateX(-50%) scaleX(${Z||1})`}}),y.replyLeft>0&&(0,W.jsx)(U,{role:`status`,style:{left:`clamp(3.3em, ${y.replyX}%, 100% - 3.3em)`,translate:`0 ${-150*Q}%`,opacity:Math.min(1,(1-Q)*4)},children:G[(y.misses-1)%G.length]}),J&&X&&(0,W.jsx)(ne,{role:`status`,children:J}),!X&&(0,W.jsxs)(f,{children:[x===`paused`&&(0,W.jsx)(`h2`,{children:`Пауза`}),x===`finished`&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(re,{src:q(`finished`),alt:`Сытый и довольный после обеда`}),(0,W.jsx)(`h2`,{children:n({replay:E,won:y.score>=_,improved:T!==null&&y.score>T})}),(0,W.jsxs)(`p`,{children:[`Твой счёт — `,y.score,`.`]})]}),x===`ready`&&(0,W.jsx)(e,{role:s,difficulty:p,onChange:g}),(0,W.jsxs)(r,{phase:x,onPlay:ie,onFinish:()=>S(`finished`),onPostcard:d,completed:l,children:[(0,W.jsxs)(`p`,{children:[`Набери `,_,` очков. Води пальцем по полю или нажимай стрелки ← и →, чтобы подвести меня под падающее блюдо. Лови его, когда центр блюда пересечёт пунктир.`]}),(0,W.jsx)(`p`,{children:`Поймаешь любимое блюдо — получишь 10 очков, а еда начнёт падать чуть быстрее. Если любимое блюдо упадёт на пол, потеряешь половинку сердечка.`}),(0,W.jsx)(`p`,{children:`Уворачивайся от блюд с красным сиянием. За каждое пойманное потеряешь целое сердечко.`}),(0,W.jsxs)(`p`,{children:[`У тебя `,v===1?`одна жизнь`:`три жизни`,`. После победы можно набирать очки, пока есть жизни.`]})]})]})]})]})}export{J as default};