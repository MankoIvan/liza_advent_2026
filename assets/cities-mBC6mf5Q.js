import{a as e,i as t,n,r,t as i}from"./useGamePause-oYfMuqri.js";import{t as a}from"./records-u9emz3vJ.js";import{b as o,d as s,l as c,m as l,p as u,y as d}from"./index-Bob_IpsX.js";import{n as f,t as p}from"./boardStyles-CBx9A3LJ.js";import{t as m}from"./shuffled-781Vx6lG.js";var h=o(d(),1),g=`/liza_advent_2026/assets/01-CJC5lZQn.jpg`,_=`/liza_advent_2026/assets/02-Co32D6Yn.jpg`,v=`/liza_advent_2026/assets/03-o2HacxXX.jpg`,y=`/liza_advent_2026/assets/04-Cvc1l65t.jpg`,b=`/liza_advent_2026/assets/05-wQu_iH5O.jpg`,x=`/liza_advent_2026/assets/06-D9RJ2IsQ.jpg`,S=`/liza_advent_2026/assets/07-B2PUYLFC.jpg`,C=`/liza_advent_2026/assets/08-D7AIe6UA.jpg`,w=`/liza_advent_2026/assets/09-CQTpL06b.jpg`,T=`/liza_advent_2026/assets/10-CMp6uGoo.jpg`,E=`/liza_advent_2026/assets/postcard-D-PycFj8.jpg`,D=`/liza_advent_2026/assets/preview-BLqdg02n.jpg`,O=[[`Москва`,`Казань`,`Тула`,`Ярославль`,`Красные стены, башня с часами и разноцветные купола`],[`Санкт-Петербург`,`Вена`,`Хельсинки`,`Рига`,`Собор с полукруглой колоннадой и стеклянный купол с глобусом`],[`Липецк`,`Тамбов`,`Воронеж`,`Курск`,`Памятник на площади перед жёлтой колокольней с часами`],[`Оренбург`,`Самара`,`Уфа`,`Пермь`,`Красная кабинка канатной дороги над пешеходным мостом и пляжем`],[`Токио`,`Осака`,`Сеул`,`Тайбэй`,`Оранжевая телебашня на фоне заснеженного вулкана`],[`Шанхай`,`Гонконг`,`Сингапур`,`Шэньчжэнь`,`Башня с розовыми шарами и небоскрёбы за стальным мостом`],[`Стамбул`,`Лиссабон`,`Измир`,`Неаполь`,`Круглая каменная башня с конической крышей над бухтой с паромами`],[`Дубай`,`Абу-Даби`,`Доха`,`Эр-Рияд`,`Ступенчатый небоскрёб с длинным шпилем над развязками дорог`],[`Нижний Новгород`,`Великий Новгород`,`Казань`,`Смоленск`,`Кремль и длинная лестница на зелёном склоне над рекой`],[`Деревня Скрытого Листа`,`Деревня Скрытого Песка`,`Деревня Скрытого Тумана`,`Деревня Скрытого Облака`,`Над круглыми крышами в скале высечены лица`]].map(([e,t,n,r,i],a)=>{let o=String(a+1).padStart(2,`0`);return{city:e,alt:i,options:[e,t,n,r],src:new URL(Object.assign({"./assets/01.jpg":g,"./assets/02.jpg":_,"./assets/03.jpg":v,"./assets/04.jpg":y,"./assets/05.jpg":b,"./assets/06.jpg":x,"./assets/07.jpg":S,"./assets/08.jpg":C,"./assets/09.jpg":w,"./assets/10.jpg":T,"./assets/postcard.jpg":E,"./assets/preview.jpg":D})[`./assets/${o}.jpg`],import.meta.url).href}});function k(e){return m(O).slice(0,e?1:O.length).map(e=>({...e,options:m(e.options)}))}var A=l.div`
  position: relative;
  width: min(100%, max(280px, (100svh - 380px) * 4 / 3));
  justify-self: center;
  padding: 6px;
  border: 1px solid #b58c52;
  border-radius: 10px;
  background: #412c1c;
  overflow: hidden;

  @media (prefers-reduced-motion: no-preference) {
    &&[data-won='true'] > section { animation-delay: 1650ms; }
  }

  > img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    border-radius: 5px;
  }
`,j=l.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-auto-rows: 1fr;
  gap: 6px;
  margin-top: 6px;

  button {
    min-height: 58px;
    padding: 6px;
    border: 1px solid #d7ad70;
    border-radius: 5px;
    background: #ffedc8;
    color: #402214;
    font: bold clamp(15px, 4vw, 19px)/1.15 Georgia, serif;
    text-wrap: balance;
    touch-action: manipulation;
    &:focus-visible { outline: 2px solid white; }
  }
`,M=u`
  from { offset-distance: 0%; }
  85% { opacity: 1; }
  to { offset-distance: 100%; opacity: 0; }
`,N=u`
  from { transform: scale(0) rotate(-35deg); }
  65% { transform: scale(1.2) rotate(8deg); }
  to { transform: scale(1); }
`,P=l.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: #10231d99;
  color: #ffda75;
  fill: currentColor;
  pointer-events: none;
  @media (prefers-reduced-motion: reduce) { display: none; }

  path, circle { filter: drop-shadow(0 2px 2px #382008); }
  .plane {
    fill: #fff9dc;
    animation: ${M} 1300ms ease-in-out both;
  }
  .star {
    transform-box: fill-box;
    transform-origin: center;
    animation: ${N} 420ms ease-out 1180ms both;
  }
`,F=c(),I=`M22 170C78 175 162 95 119 79S98 169 180 124S227 48 284 42`;function L({role:o,completed:c,onWin:l,onPostcard:u}){let[d,m]=(0,h.useState)(o===`admin`?`easy`:`normal`),[g,_]=(0,h.useState)(()=>k(d===`easy`)),[v,y]=(0,h.useState)(0),[b,x]=(0,h.useState)(0),[S,C]=(0,h.useState)(`ready`),[w,T]=(0,h.useState)(()=>a.cities.read(d)),[E,D]=(0,h.useState)(``),O=g[v],M=S===`finished`&&b===g.length,N=S===`playing`;function L(e){let t=k(e===`easy`);m(e),_(t),T(a.cities.read(e))}function R(){C(`paused`)}i(N,R);function z(){(S===`finished`||S===`stopped`)&&(_(k(d===`easy`)),y(0),x(0)),C(`playing`)}function B(e){if(!N)return;let t=b+Number(e===O.city);if(x(t),v+1<g.length){y(v+1);return}let r=a.cities.save(t,d);T(r.best);let i=t===g.length;D(n({replay:c,won:i,improved:r.improved})),C(`finished`),i&&l()}return(0,F.jsxs)(p,{children:[(0,F.jsx)(t,{title:s.cities.title,scoreLabel:`Вопрос`,score:`${v+1} из ${g.length}`,record:w,onPause:N?R:void 0}),(0,F.jsxs)(A,{"data-won":M,children:[(0,F.jsx)(`img`,{src:O.src,alt:O.alt},O.src),(0,F.jsx)(j,{role:`group`,"aria-label":`Варианты ответа`,children:O.options.map(e=>(0,F.jsx)(`button`,{disabled:!N,onClick:()=>B(e),children:e},e))}),M&&(0,F.jsxs)(P,{viewBox:`0 0 320 220`,"aria-hidden":`true`,children:[(0,F.jsx)(`circle`,{cx:`22`,cy:`170`,r:`5`}),(0,F.jsx)(`path`,{d:I,fill:`none`,stroke:`currentColor`,strokeWidth:`3`,strokeDasharray:`5 7`,strokeLinecap:`round`}),(0,F.jsx)(`path`,{className:`plane`,style:{offsetPath:`path('${I}')`},d:`M22 0Q21 -3 15 -3L5 -3 -7 -18H-12L-6 -3 -15 -2 -20 -8H-23L-21 0 -23 8H-20L-15 2 -6 3 -12 18H-7L5 3 15 3Q21 3 22 0`,stroke:`#78421c`,strokeLinejoin:`round`}),(0,F.jsx)(`path`,{className:`star`,d:`M284 20L290 35 307 36 294 47 298 63 284 54 270 63 274 47 261 36 278 35Z`,stroke:`#fff4c9`,strokeWidth:`2`})]}),!N&&(0,F.jsxs)(f,{children:[S===`paused`&&(0,F.jsx)(`h2`,{children:`Пауза`}),S===`stopped`&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`h2`,{children:n({replay:c,won:!1})}),(0,F.jsxs)(`p`,{children:[`Отвечено — `,v,` из `,g.length,`. Верных ответов — `,b]})]}),S===`finished`&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`h2`,{children:E}),(0,F.jsxs)(`p`,{children:[`Верных ответов — `,b,` из `,g.length]})]}),S===`ready`&&(0,F.jsx)(e,{role:o,difficulty:d,onChange:L}),(0,F.jsxs)(r,{phase:S,onPlay:z,onFinish:()=>C(`stopped`),onPostcard:u,completed:c,children:[(0,F.jsxs)(`p`,{children:[g.length===1?`Угадай место по рисунку.`:`Угадай все ${g.length} мест по рисункам.`,` Присмотрись к зданиям и пейзажу, а затем выбери один из четырёх ответов.`]}),(0,F.jsx)(`p`,{children:`Изменить ответ уже не получится. Итог узнаешь в конце. Для победы нужно ответить без ошибок.`})]})]})]})]})}export{L as default};