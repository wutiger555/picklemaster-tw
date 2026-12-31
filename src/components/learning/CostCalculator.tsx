import { useState } from 'react';

const TIERS = [
  { name: '先玩玩看', paddle: 1500, ball: 300, court: 0, desc: '入門拍，打免費的公園球場。' },
  { name: '每週固定打', paddle: 4000, ball: 600, court: 200, desc: '碳纖維球拍，常租室內場。' },
  { name: '準備比賽', paddle: 7500, ball: 1000, court: 500, desc: '職業選手等級的球拍，常去付費球館和比賽。' },
];
const PARTS = [
  { id: 'paddle', name: '球拍', color: '#E4F03F' },
  { id: 'ball', name: '球', color: '#F26444' },
  { id: 'court', name: '場地', color: '#7CC0E6' },
] as const;

/** 球拍買一次，球算每月，場地算每次；加總成第一年 */
const CostCalculator = () => {
  const [i, setI] = useState(1);
  const [days, setDays] = useState(2);
  const t = TIERS[i];
  const cost = { paddle: t.paddle, ball: t.ball * 12, court: t.court * days * 52 };
  const total = cost.paddle + cost.ball + cost.court;

  return (
    <div className="grid gap-x-14 gap-y-8 lg:grid-cols-[360px_1fr]">
      <div>
        <div className="grid gap-1" role="group" aria-label="打法">
          {TIERS.map((x, k) => (
            <button key={x.name} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`px-5 py-4 text-left ${k === i ? 'bg-ball' : 'bg-neutral-100 hover:bg-kitchen-light'}`}>
              <span className="block font-round text-[24px] leading-tight">{x.name}</span>
              <span className="mt-0.5 block">{x.desc}</span>
            </button>
          ))}
        </div>
        <label className="mt-6 block">
          <span className="font-round text-[22px]">一週打 {days} 次</span>
          <input type="range" min={1} max={7} value={days} onChange={(e) => setDays(+e.target.value)} className="ball-range w-full" />
        </label>
      </div>
      <div className="self-end">
        <p aria-live="polite" className="font-round text-[clamp(52px,14vw,112px)] leading-none tabular-nums tracking-[-0.02em]">
          {total.toLocaleString()} <span className="text-[0.4em]">元</span>
        </p>
        <div className="mt-6 flex h-[76px] border-[4px] border-ink" aria-hidden>
          {PARTS.map((p) => (
            <span key={p.id} className="h-full transition-[flex-grow] duration-300" style={{ background: p.color, flexGrow: cost[p.id], flexBasis: 0 }} />
          ))}
        </div>
        <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          {PARTS.map((p) => (
            <div key={p.id} className="flex items-center gap-2.5">
              <dt className="flex items-center gap-2.5 text-[17px]">
                <span aria-hidden className="h-5 w-5 rounded-full border-[3px] border-ink" style={{ background: p.color }} />
                {p.name}
              </dt>
              <dd className="text-[17px] font-bold tabular-nums">{cost[p.id] ? `${cost[p.id].toLocaleString()} 元` : '免費'}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-[15px]">概算：球拍用一年，場地一次 {t.court || 0} 元。大部分人花最多的是場地，找免費球場最省。</p>
      </div>
    </div>
  );
};

export default CostCalculator;
