import{b as e,f as t,i as n,l as r,m as i,n as a,r as o,v as s,y as c}from"./index-Bob_IpsX.js";var l=i.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 36px;
  padding-inline: 8px;
  color: var(--paper);
  cursor: pointer;

  input {
    width: 18px;
    height: 18px;
    margin: 0;
    accent-color: var(--gold);
  }

  input:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
`,u=r();function d({role:e,difficulty:t,onChange:n}){return e===`admin`?(0,u.jsxs)(l,{children:[(0,u.jsx)(`input`,{type:`checkbox`,checked:t===`easy`,onChange:e=>n(e.currentTarget.checked?`easy`:`normal`)}),`Легкий режим`]}):null}var f=i.header`
  display: grid;
  gap: 6px;
  h1 { font-size: clamp(32px, 6vw, 46px); }
`,p=i.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
  min-height: 48px;
  text-align: left;
  dl { display: flex; flex-wrap: wrap; gap: 5px clamp(10px, 3vw, 22px); margin: 0; }
  dt { color: #e4d5b0; font-size: 13px; }
  dd { margin: 0; color: var(--gold); font: 400 clamp(18px, 4vw, 22px)/1.2 Georgia, serif; font-variant-numeric: tabular-nums; }
  [data-completed="true"] { color: #a6e7b6; }
`;function m({title:e,scoreLabel:t=`Очки`,score:n,secondary:r,record:i,extra:s,onPause:c,pauseRef:l}){return(0,u.jsxs)(f,{children:[(0,u.jsx)(o,{id:`game-page-title`,children:e}),(0,u.jsxs)(p,{children:[(0,u.jsxs)(`dl`,{children:[(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`dt`,{children:t}),(0,u.jsx)(`dd`,{children:(0,u.jsx)(`output`,{"aria-label":t,children:n})})]}),r&&(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`dt`,{children:r.label}),(0,u.jsx)(`dd`,{children:(0,u.jsx)(`output`,{"aria-label":r.label,children:r.value})})]}),i!==void 0&&(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`dt`,{children:`Рекорд`}),(0,u.jsx)(`dd`,{children:i??`—`})]}),s&&(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`dt`,{children:s.label}),(0,u.jsx)(`dd`,{children:s.value})]})]}),c&&(0,u.jsx)(a,{type:`button`,ref:l,onClick:c,children:`Пауза`})]})]})}var h=e(c(),1),g=s(),_=i.div`
  display: grid;
  width: min(100%, 290px);
  gap: 8px;
  && > button { min-width: 0; padding-inline: 8px; }
`,v=i.div`
  text-align: left;
  text-wrap: pretty;
  p + p { margin-top: 14px; }
`,y=i(a)`
  position: relative;
  margin-top: 12px;
  img {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  &:disabled { cursor: default; }
`,b=i(a)`
  justify-self: center;
  width: min(158px, 100%);
  margin-top: 2px;
`;function x({phase:e,onPlay:r,onFinish:i,onPostcard:o,actionRef:s,completed:c,children:l}){let[d,f]=(0,h.useState)(e===`ready`&&!c),p=()=>f(!1);return(0,u.jsxs)(_,{children:[(0,u.jsx)(a,{type:`button`,ref:s,onClick:r,children:e===`ready`?`Начать игру`:e===`paused`?`Продолжить`:`Сыграть ещё`}),(0,u.jsx)(a,{type:`button`,"aria-haspopup":`dialog`,onClick:()=>f(!0),children:`Правила`}),(0,u.jsxs)(y,{type:`button`,disabled:!o,onClick:o,children:[`Открыть открытку`,!o&&(0,u.jsx)(`img`,{src:`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2028%2036'%20width='24'%20height='31'%20fill='none'%3e%3cpath%20d='M7%2016V10a7%207%200%200%201%2014%200v6'%20stroke='%23654528'%20stroke-width='4'%20/%3e%3cpath%20d='M7%2014v-4a7%207%200%200%201%2013-3.6'%20stroke='%23e7c68b'%20stroke-width='1.4'%20/%3e%3cpath%20d='M3%2015q11-4%2022%200v13q0%204-11%206Q3%2032%203%2028Z'%20fill='%23bd9051'%20stroke='%23674326'%20stroke-width='1.5'%20/%3e%3cpath%20d='M5%2016q9-3%2018%200M5%2027q0%203%209%205'%20stroke='%23f6d99a'%20stroke-linecap='round'%20/%3e%3cpath%20d='M12.8%2023.4a2.6%202.6%200%201%201%202.4%200l1%204.2h-4.4Z'%20fill='%2350351f'%20/%3e%3c/svg%3e`,alt:``,width:`24`,height:`31`})]}),e===`paused`&&(0,u.jsx)(b,{type:`button`,onClick:i,children:`Завершить игру`}),d&&(0,g.createPortal)((0,u.jsxs)(n,{screen:`rules`,onClose:p,children:[(0,u.jsx)(`h2`,{id:`dialog-title`,children:`Правила`}),(0,u.jsx)(v,{children:l}),(0,u.jsx)(t,{type:`button`,onClick:p,children:`Понятно`})]}),document.body)]})}function S({replay:e,won:t,improved:n=!1}){return e?n?`Новый рекорд!`:`Игра окончена`:t?`Ты победила!`:`Игра окончена`}function C(e,t,n=!0){let r=(0,h.useEffectEvent)(t);(0,h.useEffect)(()=>{if(!e)return;function t(e){n&&e.key===`Escape`&&(e.preventDefault(),r())}function i(){document.hidden&&r()}function a(){r()}return window.addEventListener(`keydown`,t),window.addEventListener(`popstate`,a),document.addEventListener(`visibilitychange`,i),i(),()=>{window.removeEventListener(`keydown`,t),window.removeEventListener(`popstate`,a),document.removeEventListener(`visibilitychange`,i)}},[e,n])}export{d as a,m as i,S as n,x as r,C as t};