import { useState } from 'react';
import CourtBoard from '../board/CourtBoard';
import RuleList, { type Rule } from '../common/RuleList';
import type { Board } from '../../data/boards';

/** 一分從發球到結束：一拍一拍看球路，旁邊是那一拍要守的規則 */
const BOARD: Board = {
  start: { you: [15, 45.6], mate: [5, 45], a: [5, -1.4], b: [14, 14] },
  steps: [
    { shot: { from: [15, 45], to: [5, 5], by: 'us', h: 0.4 }, note: '發球' },
    { shot: { from: [5, -0.6], to: [13, 39], by: 'them', h: 0.4 }, moves: [{ who: 'a', to: [6, 14] }], note: '接發球' },
    { shot: { from: [13.4, 43], to: [8, 18.4], by: 'us', h: 0.6 }, moves: [{ who: 'you', to: [14, 30] }, { who: 'mate', to: [6, 30] }], note: '第三球' },
    { shot: { from: [7.4, 15.6], to: [13.4, 29.6], by: 'them', h: 0.8 }, note: '對打' },
    { shot: { from: [13.4, 29.6], to: [17.6, 5], by: 'us', h: 0.1 }, note: '截擊得分' },
  ],
};

const TEXT: { title: string; rules: Rule[] }[] = [
  {
    title: '從底線後面，發到對角',
    rules: [
      { ok: true, text: '壓到對方發球區的邊線、中線、底線，都算進' },
      { ok: false, text: '落在廚房或壓到廚房線，發球失誤' },
      { ok: false, text: '擊球時腳踩到底線或場內' },
      { text: '不讓球落地直接發時，要由下往上揮，擊球點低於腰部' },
    ],
  },
  {
    title: '接發球，等球落地一次',
    rules: [
      { ok: false, text: '球還沒落地就打，馬上輸掉這一球' },
      { ok: true, text: '落地之後，打深、打短、打高都可以' },
      { text: '接完就往前跑，兩個人站上廚房線最有利' },
    ],
  },
  {
    title: '第三球，也要等落地一次',
    rules: [
      { text: '這兩次落地合起來叫「雙彈跳規則」' },
      { ok: false, text: '發球方太早衝到網前，球沒落地就碰到' },
      { ok: true, text: '輕輕放進對方廚房，趁球在飛，兩個人一起上網' },
    ],
  },
  {
    title: '之後，不用等落地了',
    rules: [
      { ok: true, text: '落地前打、落地後打都可以' },
      { ok: false, text: '在自己場內落地兩次才打' },
      { text: '對方這球打高了，機會來了' },
    ],
  },
  {
    title: '人在廚房外，直接截擊',
    rules: [
      { ok: false, text: '截擊時踩到廚房，或打完被慣性帶進去' },
      { ok: true, text: '發球方贏這一球得 1 分，換到另一邊繼續發' },
      { text: '接球方贏不加分，只換發球權' },
    ],
  },
];

const BallAnimation = () => {
  const [i, setI] = useState(0);
  const last = i === TEXT.length - 1;
  return (
    <div className="grid gap-7 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
      <div>
        <CourtBoard board={BOARD} layout="landscape" caption={false} pin={i} label={`第 ${i + 1} 拍：${TEXT[i].title}`} />
        <ol className="mt-4 grid grid-cols-5 gap-1.5">
          {BOARD.steps.map((s, k) => (
            <li key={s.note}>
              <button type="button" aria-pressed={i === k} onClick={() => setI(k)} className={`flex h-full min-h-[64px] w-full flex-col items-center justify-center px-1 text-center text-[15px] font-bold leading-tight ${i === k ? 'bg-ball' : k < i ? 'bg-kitchen-light hover:bg-ball' : 'bg-neutral-100 hover:bg-ball'}`}>
                <span className="font-round text-xl">{k + 1}</span>
                {s.note}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div aria-live="polite">
        <h2 className="font-round text-[28px] leading-tight">{TEXT[i].title}</h2>
        <RuleList rules={TEXT[i].rules} className="mt-5" />
        <button type="button" onClick={() => setI(last ? 0 : i + 1)} className="mt-7 h-12 rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
          {last ? '從頭再看一次' : '看下一拍'}
        </button>
        <p className="mt-6 text-[15px]">資料來源：USA Pickleball Official Rulebook。</p>
      </div>
    </div>
  );
};

export default BallAnimation;
