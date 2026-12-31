import { useState } from 'react';
import { PickleBall } from '../../board/CourtBoard';

/** 俯視的球場，單位公分十分之一；藍隊在下、紅隊在上 */
const CASES = [
  {
    q: '藍隊發球，球還沒落地就打到紅隊隊友。',
    a: '藍',
    why: '接發球的人要等球落地才能打。落地前碰到紅隊任何一個人，都算紅隊失誤。',
    from: [150, 320],
    via: null,
    to: [92, 150],
    red: [
      [205, 40],
      [92, 138],
    ],
  },
  {
    q: '藍隊打太大力，球要飛出界了，卻打到站在界外的紅隊。',
    a: '藍',
    why: '球沒落地就不算出界。人站在哪裡都一樣，被打到就是失誤，所以快出界的球要閃開。',
    from: [100, 300],
    via: null,
    to: [266, 60],
    red: [
      [266, 48],
      [90, 100],
    ],
  },
  {
    q: '藍隊的球從網柱外面繞過去，落在紅隊場內。',
    a: '藍',
    why: '這叫繞柱球。只要落在界內就算，不用從網子上面過，球比網子低也沒關係。',
    from: [22, 262],
    via: [14, 170],
    to: [84, 88],
    red: [
      [205, 100],
      [150, 60],
    ],
  },
  {
    q: '藍隊在廚房區裡，球沒落地就打回去。',
    a: '紅',
    why: '站在廚房區裡不能打還沒落地的球，踩到線也算。先讓球彈一下就可以打。',
    from: [180, 40],
    via: null,
    to: [150, 212],
    red: [
      [180, 30],
      [90, 100],
    ],
    blue: [
      [150, 226],
      [90, 300],
    ],
  },
] as const;

const Man = ({ x, y, c }: { x: number; y: number; c: string }) => (
  <g>
    <circle cx={x} cy={y} r={14} fill={c} stroke="#10263D" strokeWidth={4} />
    <circle cx={x} cy={y} r={5} fill="#fff" />
  </g>
);

const WhoScores = () => {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const c = CASES[i];
  const blue: readonly (readonly [number, number])[] = 'blue' in c ? c.blue : [c.from, [c.from[0] > 120 ? 90 : 190, 300]];
  const path = c.via ? `M${c.from[0]} ${c.from[1]}Q${c.via[0]} ${c.via[1]} ${c.to[0]} ${c.to[1]}` : `M${c.from[0]} ${c.from[1]}L${c.to[0]} ${c.to[1]}`;
  const go = (n: number) => {
    setI(n);
    setPick(null);
  };

  return (
    <div className="grid items-center gap-x-14 gap-y-8 md:grid-cols-[380px_1fr]">
      <svg key={i} viewBox="0 0 296 344" className="mx-auto block w-full max-w-[380px]" role="img" aria-label={c.q}>
        <rect width={296} height={344} fill="#2C7A57" />
        <rect x={48} y={16} width={200} height={312} fill="#1F5FAE" stroke="#fff" strokeWidth={5} />
        <rect x={48} y={123} width={200} height={98} fill="#7CC0E6" stroke="#fff" strokeWidth={5} />
        <path d="M148 16V123M148 221V328" stroke="#fff" strokeWidth={5} />
        <path d="M34 172H262" stroke="#10263D" strokeWidth={7} />
        <circle cx={34} cy={172} r={7} fill="#10263D" />
        <circle cx={262} cy={172} r={7} fill="#10263D" />
        {c.red.map(([x, y], k) => (
          <Man key={k} x={x} y={y} c="#F26444" />
        ))}
        {blue.map(([x, y], k) => (
          <Man key={k} x={x} y={y} c="#A9D8F2" />
        ))}
        <path d={path} pathLength={1} className="arc-draw" fill="none" stroke="#E4F03F" strokeWidth={6} strokeLinecap="round" />
        <PickleBall x={c.to[0]} y={c.to[1]} r={10} />
      </svg>

      <div>
        <p>
          第 {i + 1} 題，共 {CASES.length} 題
        </p>
        <h3 className="mt-2 max-w-[16em] font-round text-[28px] leading-snug md:text-[38px]">{c.q}</h3>
        <div className="mt-6 flex gap-3">
          {[
            { id: '藍', cls: 'bg-kitchen' },
            { id: '紅', cls: 'bg-rally' },
          ].map((b) => (
            <button key={b.id} type="button" disabled={!!pick} onClick={() => setPick(b.id)} className={`h-14 flex-1 border-[3px] border-ink text-lg font-bold md:max-w-[190px] ${b.cls} ${pick && c.a !== b.id ? 'opacity-30' : ''} ${pick ? '' : 'hover:bg-ball'}`}>
              {b.id}隊贏
            </button>
          ))}
        </div>
        <div aria-live="polite" className="min-h-[170px]">
          {pick && (
            <>
              <p className="mt-6 max-w-[32em] text-[19px] leading-[1.75]">
                <strong>{pick === c.a ? '答對了。' : `不對，是${c.a}隊贏。`}</strong>
                {c.why}
              </p>
              <button type="button" onClick={() => go((i + 1) % CASES.length)} className="mt-5 h-12 rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
                {i + 1 < CASES.length ? '下一題' : '從頭再來'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default WhoScores;
