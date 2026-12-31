import { useState } from 'react';
import SideCourt from './SideCourt';
import { toPath, type Pt } from './sideCourt.geometry';

/** 過三點的拋物線：出手、最高點高度、落點 */
const arc = (x0: number, y0: number, x1: number, top: number): Pt[] => {
  const k = Math.sqrt(top - y0) / (Math.sqrt(top - y0) + Math.sqrt(top));
  const peak = x0 + (x1 - x0) * k;
  const a = -top / (x1 - peak) ** 2;
  return Array.from({ length: 61 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / 60;
    return { x, y: Math.max(0, top + a * (x - peak) ** 2) };
  });
};

const SHOTS = [
  { id: '丁克', pts: arc(14, 1.6, 26.5, 3.9), color: '#1F5FAE', what: '在網前輕輕送過去，剛好過網就往下掉，落在對方的廚房區。', why: '球太低，對方沒辦法往下打，只能再往上撈給你。' },
  { id: '抽球', pts: arc(0, 2.5, 39, 4.6), color: '#D9502F', what: '從底線平平地用力打，貼著網子過去，落在對方底線附近。', why: '球快，對方反應的時間短，回球容易彈高。' },
  { id: '高吊球', pts: arc(8, 2, 41, 15), color: '#2C7A57', what: '高高越過對方頭頂，落在他們後面。', why: '對方都擠在網前時用，逼他們往後跑，你就能搶到網前。' },
];

const ShotArcs = () => {
  const [i, setI] = useState(0);
  const s = SHOTS[i];
  return (
    <div>
      <SideCourt label={`${s.id}的路線：${s.what}`} floor="#2C7A57" end={s.pts[s.pts.length - 1]}>
        {SHOTS.map((x, k) => k !== i && <path key={x.id} d={toPath(x.pts)} fill="none" stroke="#B9C2CC" strokeWidth={4} strokeLinecap="round" strokeDasharray="1 12" />)}
        <path key={s.id} d={toPath(s.pts)} pathLength={1} className="arc-draw" fill="none" stroke={s.color} strokeWidth={8} strokeLinecap="round" />
      </SideCourt>
      <div className="mt-6 grid gap-x-12 gap-y-5 md:grid-cols-[auto_1fr]">
        <div className="flex gap-2 self-start" role="group" aria-label="球種">
          {SHOTS.map((x, k) => (
            <button key={x.id} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`h-12 rounded-full px-6 text-[17px] font-bold ${k === i ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}>
              {x.id}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="text-[19px] leading-[1.75]">
          {s.what}
          <br />
          {s.why}
        </p>
      </div>
    </div>
  );
};

export default ShotArcs;
