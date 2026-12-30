import{b as e,f as t,i as n,l as r,m as i,y as a}from"./index-Bob_IpsX.js";import{a as o,i as s,n as c,r as l,t as u}from"./useGamePause-oYfMuqri.js";import{n as d}from"./boardStyles-CBx9A3LJ.js";import{t as f}from"./records-u9emz3vJ.js";var p=e(a(),1),m=[`Крошка`,`Персик`,`Уголёк`,`Пятнышко`,`Батон`,`Булочка`,`Пельмень`,`Барон`,`Его Величество`],h=[14,19,24,30,37,45,55,67,82],g=[0,2,5,10,20,40,80,160,320],_=1/120,v=(e,t)=>Math.max(t,Math.min(340-t,e)),y=.28;function b(e,t,n){return{level:e,x:t,y:n,r:h[e],vx:0,vy:0,angle:0,landed:!1,squish:0,spring:0,axis:0,merging:!1}}function x(e,t,n){if(t<85)return;let r=Math.min(5.5,t/95);r<=e.spring||(e.axis=n,e.spring=r)}var S=class{pairs=[];cats=[];effects=[];current=0;next=0;aim=170;cooldown=0;danger=0;score=0;combo=0;highest=0;banner=0;goal;constructor(e){this.goal=e?4:6}move(e){this.aim=v(e,h[this.current])}drop(){this.cooldown>0||this.danger>=3||(this.cats.push(b(this.current,this.aim,38)),this.current=this.next,this.next=Math.floor(Math.random()*Math.min(this.highest+1,4)),this.move(this.aim),this.cooldown=.48,this.combo=0)}merge(e,t){let n=e.level+1,r=b(n,(e.x+t.x)/2,(e.y+t.y)/2);r.landed=!0,r.vy=-105,r.angle=e.angle+Math.atan2(Math.sin(t.angle-e.angle),Math.cos(t.angle-e.angle))/2,x(r,440,0),this.cats=this.cats.filter(n=>n!==e&&n!==t),this.cats.push(r);let i=g[n]*++this.combo;this.score+=i,n===this.goal&&this.highest<n&&(this.banner=1.8),this.highest=Math.max(this.highest,n),this.effects.push({x:r.x,y:r.y,age:0,text:this.combo>1?`×`+this.combo+`  +`+i:`+`+i})}tick(){this.cooldown-=_,this.banner-=_,this.effects=this.effects.filter(e=>(e.age+=_)<.78);for(let e of this.cats)e.spring-=(780*e.squish+18*e.spring)*_,e.squish+=e.spring*_,e.vy+=1060*_,e.vx*=.994,e.x+=e.vx*_,e.y+=e.vy*_,Math.abs(e.vx)>1&&(e.angle+=e.vx*_/e.r);this.pairs=this.pairs.filter(e=>(e.remaining-=_,e.remaining>0||(this.merge(e.a,e.b),!1)));for(let e=0;e<6;e++){for(let e of this.cats)(e.x<e.r||e.x>340-e.r)&&(e.x=v(e.x,e.r),(e.x===e.r&&e.vx<0||e.x===340-e.r&&e.vx>0)&&(x(e,Math.abs(e.vx),Math.PI/2),e.vx*=-.6)),e.y+e.r>=468&&(e.y=468-e.r,x(e,e.vy,0),e.vy=e.vy>45?-e.vy*.46:Math.min(0,e.vy),e.vx*=.93,e.landed=!0);this.contacts();for(let{a:e,b:t,remaining:n}of this.pairs){let r=t.x-e.x,i=t.y-e.y,a=Math.hypot(r,i),o=(e.r+t.r)*(.84+.16*n/y);if(a>o){let n=(a-o)/(2*a);e.x+=r*n,e.y+=i*n,t.x-=r*n,t.y-=i*n}}}this.danger=this.cats.some(e=>e.landed&&e.y-e.r<94)?this.danger+_:0}contacts(){for(let e=0;e<this.cats.length;e++){let t=this.cats[e];for(let n=e+1;n<this.cats.length;n++){let e=this.cats[n],r=e.x-t.x,i=e.y-t.y,a=t.r+e.r;if(r*r+i*i>a*a)continue;if(t.level===e.level&&t.level<h.length-1&&!t.merging&&!e.merging){t.merging=e.merging=!0,this.pairs.push({a:t,b:e,remaining:y}),t.vx=e.vx=(t.vx+e.vx)/2,t.vy=e.vy=(t.vy+e.vy)/2;let n=Math.atan2(-r,i);x(t,360,n),x(e,360,n)}if(t.merging&&e.merging&&this.pairs.some(n=>n.a===t&&n.b===e))continue;(t.landed||e.landed)&&(t.landed=e.landed=!0);let o=Math.hypot(r,i),s=o?r/o:1,c=o?i/o:0,l=e.r**2/(t.r**2+e.r**2),u=a-o;t.x-=s*u*l,t.y-=c*u*l,e.x+=s*u*(1-l),e.y+=c*u*(1-l);let d=(t.vx-e.vx)*s+(t.vy-e.vy)*c;if(d<=0)continue;if(d>85){let n=Math.atan2(-r,i);x(t,d,n),x(e,d,n)}let f=d*(d>55?1.52:1);t.vx-=s*f*l,t.vy-=c*f*l,e.vx+=s*f*(1-l),e.vy+=c*f*(1-l)}}}},C=[{story:`Однажды спряталась в варежке и уснула. Во второй варежке с тех пор хранит запасы на зиму.`,verdict:`Характер нежный. Запасов на троих.`},{story:`Весь день передвигается вслед за солнечным пятном. В пасмурную погоду сам ложится на пол и светит.`,verdict:`Характер тёплый. Зимой особенно ценен.`},{story:`Любит играть в прятки. В темноте закрывает глаза и становится невидимым. Через секунду подглядывает.`,verdict:`Прячется отлично. Любопытство подводит.`},{story:`Случайно наступила в акварель. Пока бежала мыть лапу, нарисовала сорок две незабудки.`,verdict:`Талант налицо. Выставка в коридоре.`},{story:`В совершенстве освоил позу хлебушка. Однажды так хорошо подобрал под себя лапы, что спросонья сам их искал.`,verdict:`Характер мягкий. Лапы на месте.`},{story:`Каждую ночь старательно месит лапками одеяло. Под утро заворачивается в него и даёт тесту подойти.`,verdict:`Встаёт поздно. Подходит медленно.`},{story:`Утверждает, что помещается в любую коробку. По его расчётам, если влезли все четыре лапы, остальное можно свесить.`,verdict:`В себе уверен. В коробке частично.`},{story:`Перед сном долго причёсывает кисточки на ушах. Спит исключительно на голове. Утром начинает сначала.`,verdict:`Манеры изысканные. Причёска смелая.`},{story:`Нашёл корону в новогодней хлопушке. Первым указом объявил тихий час. Второй указ пока некому подписать.`,verdict:`Правит лёжа. Во сне мурчит.`}],w=`/liza_advent_2026/assets/profiles-DFP3YGS-.jpg`,T=[[420,166,102],[968,167,103],[1521,167,103],[418,461,104],[967,462,104],[1521,464,105],[415,777,107],[967,777,109],[1520,777,105]];function E(e,[t,n,r]){let i=document.createElement(`canvas`);i.width=i.height=272;let a=i.getContext(`2d`);a.drawImage(e,t-136,n-136,272,272,0,0,272,272);let o=a.getImageData(0,0,272,272),s=o.data,c=[];function l(e){!s[e+3]||s[e+1]<130||(s[e+3]=0,c.push(e))}l(0);for(let e of c)l(e-4),l(e+4),l(e-1088),l(e+1088);return a.putImageData(o,0,0),{face:i,scale:272/(2*r)}}async function D(){let e=new Image;e.src=w,await e.decode();let t=T.map(t=>E(e,t));return{faces:t,icons:t.map(({face:e})=>e.toDataURL(`image/webp`,.9))}}var O=D();function k(e,t,n,r){e.setTransform(e.canvas.width/340,0,0,e.canvas.height/468,0,0),e.clearRect(0,0,340,468),e.setLineDash([6,6]),e.strokeStyle=t.danger?`#cb3034`:`#bc564b99`,e.lineWidth=t.danger?3:1.6,e.beginPath(),e.moveTo(0,94),e.lineTo(340,94),e.stroke(),e.setLineDash([]);function i(t,i,a,o=0,s=0,c=0){e.save(),e.translate(i,a);let l=h[t]*r[t].scale;n||(e.rotate(c),e.scale(1+s,1/(1+s)),e.rotate(o-c)),e.drawImage(r[t].face,-l,-l,l*2,l*2),e.restore()}t.cooldown<=0&&(e.strokeStyle=`#744b3870`,e.lineWidth=2,e.setLineDash([2,6]),e.beginPath(),e.moveTo(t.aim,38),e.lineTo(t.aim,468),e.stroke(),e.setLineDash([]),i(t.current,t.aim,38));for(let e of t.cats)i(e.level,e.x,e.y,e.angle,e.squish,e.axis);e.textAlign=`center`;for(let r of t.effects){e.globalAlpha=Math.min(1,(.78-r.age)*4);let t=r.y-32-(n?0:r.age*99),i=Math.max(42,Math.min(298,r.x));e.font=`bold 20px system-ui`,e.lineWidth=5,e.strokeStyle=`#fff7e3`,e.strokeText(r.text,i,t),e.fillStyle=`#aa392e`,e.fillText(r.text,i,t),e.globalAlpha=1}(t.danger||t.banner>0)&&(e.fillStyle=t.danger?`#a73735`:`#18554a`,e.beginPath(),e.roundRect(56,58,228,32,16),e.fill(),e.fillStyle=`white`,e.font=`bold 15px system-ui`,e.fillText(t.danger?`Тесновато!  `+Math.ceil(3-t.danger):`Цель достигнута!  ♥`,170,80))}var A=i.section`
  width: min(100%, 430px, max(244px, calc((100dvh - 232px) * 0.7265)));
  user-select: none;
  -webkit-user-select: none;
  header {
    gap: 0;
    position: relative;
  }
  header h1 {
    font-size: clamp(28px, 4.6dvh, 38px);
    text-align: left;
  }
  header button {
    position: absolute;
    right: 0;
    top: 0;
    min-height: 36px;
    font-size: 14px;
  }
  dl {
    width: 100%;
    justify-content: space-between;
    align-items: center;
    gap: 4px;
  }
  dl div {
    display: flex;
    gap: 4px;
    align-items: center;
  }
  @media (max-width: 360px), (max-height: 700px) {
    dl div {
      display: grid;
      gap: 0;
    }
    dd img {
      width: 26px;
    }
  }
  dd img {
    display: block;
    width: 39px;
  }
  footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 10px 0 5px;
  }
  footer button {
    width: 11.11%;
    padding: 0;
    border: 0;
    background: transparent;
    border-radius: 50%;
  }
  footer button:disabled {
    cursor: default;
  }
  footer img {
    display: block;
    width: 96%;
    margin: auto;
    border-radius: 50%;
    padding: 1px;
  }
  footer [data-goal='true'] {
    outline: 2px solid var(--gold);
    background: #ffd48345;
  }
  footer [data-hidden='true'] {
    filter: brightness(0.32);
    opacity: 0.64;
  }
  small {
    display: block;
    text-align: center;
    color: #ffebc1;
    font-size: 13px;
  }
  @media (max-height: 700px) {
    dl div {
      gap: 3px;
    }
    dt {
      font-size: 11px;
    }
  }
`,j=i.div`
  position: relative;
  & > section {
    overflow: auto;
    align-content: safe center;
    gap: 6px;
  }
  border: 5px solid #d69857;
  border-top: 0;
  background:
    linear-gradient(#fff5dc50, #ce894633),
    radial-gradient(#a3653324 1px, transparent 1.4px) 0 0/14px 14px,
    #ffeac0;
  border-radius: 14px 14px 22px 22px;
  box-shadow:
    inset 0 -7px 20px #99441635,
    0 5px #9a5c36,
    0 12px 25px #102e2944;
  overflow: hidden;
  canvas {
    width: 100%;
    display: block;
    touch-action: none;
    cursor: crosshair;
  }
  &::before {
    content: '✦';
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: #b5774021;
    font: 100px Georgia;
    pointer-events: none;
  }
`,M=i.article`
  text-align: left;
  color: #281e18;
  & > div {
    display: grid;
    grid-template-columns: 55% minmax(0, 1fr);
    align-items: center;
    gap: 4%;
    margin: 8px 0 18px;
  }
  [role='img'] {
    aspect-ratio: 16/9;
    background: url(${w}) no-repeat;
    background-size: 300% 300%;
    outline: 1px solid #34271b;
    box-shadow: 2px 3px 0 #52331235;
    transform: rotate(-2deg);
  }
  && h2 {
    margin: 0;
    font:
      900 clamp(17px, 5.2vw, 27px) / 1.02 Georgia,
      serif;
    text-transform: uppercase;
    text-align: center;
    transform: scaleX(0.86) rotate(2deg);
    margin-inline: -8%;
    overflow-wrap: anywhere;
  }
  && p {
    font:
      600 clamp(14px, 4vw, 18px) / 1.35 'Arial Narrow',
      'Helvetica Neue',
      sans-serif;
    text-transform: uppercase;
    text-wrap: pretty;
  }
  && p + p {
    margin: 12px 0 20px;
  }
  span {
    display: inline-block;
    border: 3px double currentColor;
    padding: 5px 8px;
    color: #923e2c;
    font: bold 15px monospace;
    text-transform: uppercase;
    transform: rotate(-6deg);
  }
  button {
    margin: 0 0 0 12px;
    float: right;
  }
  &::after {
    display: block;
    content: '';
    clear: both;
  }
  @media (max-width: 380px) {
    padding-top: 12px;
    & > div {
      grid-template-columns: 1fr;
      gap: 12px;
    }
    [role='img'] {
      width: 90%;
      margin: auto;
    }
    && h2 {
      font-size: 23px;
    }
  }
`,N=r();function P(e){return{score:e.score,next:e.next,highest:e.highest}}function F({role:e,completed:r,onPostcard:i,onWin:a}){let{faces:h,icons:g}=(0,p.use)(O),[v,y]=(0,p.useState)(`ready`),[b,x]=(0,p.useState)(e===`admin`?`easy`:`normal`),w=b===`easy`,[T,E]=(0,p.useState)(()=>f.catfall.read(b)),[D,F]=(0,p.useState)({replay:r,previous:T}),[I,L]=(0,p.useState)(()=>new S(w)),[R,z]=(0,p.useState)(()=>P(I)),B=(0,p.useRef)(null),[V,H]=(0,p.useState)(null),U=(0,p.useRef)(null),W=w?4:6,G=R.highest>=W,K=v===`playing`&&V===null;function q(){U.current=null,y(`paused`)}u(v===`playing`,q,V===null);function J(){if(v!==`paused`){let e=new S(w);F({replay:r,previous:T}),L(e),z(P(e))}U.current=null,y(`playing`)}let Y=(0,p.useEffectEvent)(e=>{e.score>(T??0)&&E(f.catfall.save(e.score,b).best),!r&&e.highest>=e.goal&&a()});(0,p.useEffect)(()=>{let e=B.current.getContext(`2d`),t=matchMedia(`(prefers-reduced-motion: reduce)`).matches;if(k(e,I,t,h),!K)return;let n=0,r=performance.now(),i=0,a=P(I);function o(s){for(i+=Math.min(.08,(s-r)/1e3),r=s;i>=.008333333333333333&&I.danger<3;)I.tick(),i-=_;k(e,I,t,h),(I.score!==a.score||I.highest!==a.highest||I.next!==a.next)&&(I.score!==a.score&&Y(I),a=P(I),z(a)),I.danger>=3?y(`finished`):n=requestAnimationFrame(o)}return n=requestAnimationFrame(o),()=>cancelAnimationFrame(n)},[I,K,h]),(0,p.useEffect)(()=>{if(!K)return;function e(e){(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(e.preventDefault(),I.move(I.aim+(e.key===`ArrowLeft`?-10:10))),e.code===`Space`&&!(e.target instanceof HTMLButtonElement)&&(e.preventDefault(),e.repeat||I.drop())}return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[K,I]);function X(e){let t=B.current.getBoundingClientRect();I.move((e-t.left)*340/t.width)}let Z=D.previous!==null&&R.score>D.previous;return(0,N.jsxs)(A,{children:[(0,N.jsx)(s,{title:`Котопад`,score:R.score,record:T,extra:{label:`Далее`,value:(0,N.jsx)(`img`,{src:g[R.next],alt:m[R.next]})},onPause:K?q:void 0}),(0,N.jsxs)(j,{children:[(0,N.jsx)(`canvas`,{ref:B,width:1020,height:1404,"aria-label":`Коробка с котами`,onPointerDown:e=>{K&&e.isPrimary&&e.button===0&&(e.currentTarget.setPointerCapture(e.pointerId),U.current=e.pointerId,X(e.clientX))},onPointerMove:e=>{K&&e.isPrimary&&(e.pointerType===`mouse`||U.current===e.pointerId)&&X(e.clientX)},onPointerUp:e=>{K&&U.current===e.pointerId&&(U.current=null,X(e.clientX),I.drop())},onPointerCancel:()=>{U.current=null}}),v!==`playing`&&(0,N.jsxs)(d,{children:[v===`paused`&&(0,N.jsx)(`h2`,{children:`Пауза`}),v===`finished`&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`h2`,{children:c({won:G,replay:D.replay,improved:Z})}),(0,N.jsxs)(`p`,{children:[`Очки — `,R.score]})]}),v===`ready`&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`img`,{width:`58`,height:`58`,src:g[W],alt:m[W]}),(0,N.jsx)(o,{role:e,difficulty:b,onChange:e=>{x(e),E(f.catfall.read(e))}})]}),(0,N.jsxs)(l,{phase:v,onPlay:J,onFinish:()=>y(`finished`),completed:r,onPostcard:i,children:[(0,N.jsxs)(`p`,{children:[`Твоя цель — `,m[W],`, кот `,W+1,`-го уровня в золотом кружке. Собери его, чтобы открыть открытку, и продолжай играть на рекорд.`]}),(0,N.jsx)(`p`,{children:`Веди пальцем и отпусти, чтобы сбросить котика. На компьютере используй мышь или стрелки и пробел. Сначала падает только Крошка. Из первых четырёх видов могут выпасть лишь те, которых ты уже собрала в этой партии.`}),(0,N.jsx)(`p`,{children:`Два одинаковых кота соединятся в одного побольше. Каждое следующее слияние до нового броска увеличивает множитель очков.`}),(0,N.jsx)(`p`,{children:`Нажми на открытый портрет в ряду под коробкой, чтобы прочитать досье. Пока читаешь, игра ждёт.`}),(0,N.jsx)(`p`,{children:`Если коты после приземления останутся выше красной линии три секунды подряд, игра закончится.`})]})]})]}),(0,N.jsx)(`footer`,{children:g.map((e,t)=>(0,N.jsx)(`button`,{type:`button`,disabled:t>R.highest||v===`ready`,"aria-label":t<=R.highest?`Досье — `+m[t]:`Уровень `+(t+1)+` пока закрыт`,onClick:()=>{U.current=null,H(t)},children:(0,N.jsx)(`img`,{src:e,alt:``,"data-goal":t===W,"data-hidden":t!==W&&t>R.highest})},t))}),(0,N.jsx)(`small`,{role:`status`,children:G?`Цель достигнута! Продолжай собирать котиков`:K?`Досье открываются по нажатию на портреты внизу`:`Цель — `+m[W]+` · `+(W+1)+`-й уровень`}),V!==null&&(0,N.jsx)(n,{screen:`profile`,onClose:()=>H(null),children:(0,N.jsxs)(M,{children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{role:`img`,"aria-label":m[V]+` в профиль и анфас`,style:{backgroundPosition:V%3*50+`% `+Math.floor(V/3)*50+`%`}}),(0,N.jsx)(`h2`,{id:`dialog-title`,children:m[V]})]}),(0,N.jsx)(`p`,{children:C[V].story}),(0,N.jsx)(`p`,{children:C[V].verdict}),(0,N.jsxs)(`span`,{children:[`Досье № `,String(V+1).padStart(2,`0`)]}),(0,N.jsx)(t,{type:`button`,"data-initial-focus":!0,onClick:()=>H(null),children:`К игре`})]})})]})}export{F as default};