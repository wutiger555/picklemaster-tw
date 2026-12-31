import { useState } from 'react';
import { CourtLines, PickleBall } from '../board/CourtBoard';

/**
 * 點球場看規則。橫放、我方在左；座標單位是英尺（x 0-20、y 0-44，我方底線 y=44）。
 * 偶數區＝面對球網時的右手邊，兩邊球場互為對角，所以發球永遠是偶對偶、奇對奇。
 * 資料來源：USA Pickleball Official Rulebook
 */
type AreaId = 'kitchen' | 'even' | 'odd' | 'baseline' | 'sideline' | 'centerline';
type Rule = { ok?: boolean; text: string };

const AREAS: { id: AreaId; label: string; title: string; size: string; rules: Rule[] }[] = [
  {
    id: 'kitchen',
    label: '廚房',
    title: '廚房（非截擊區）',
    size: '球網兩側各 7 英尺（2.13 公尺）深',
    rules: [
      { ok: false, text: '人在裡面、或踩到廚房線時，不能截擊（球沒落地就打）' },
      { ok: false, text: '在外面截擊完，因為慣性踏進去也算犯規' },
      { ok: true, text: '球落地彈起來之後，可以進去打' },
      { text: '進去過的人，要雙腳都回到線外站好，才能再截擊' },
    ],
  },
  {
    id: 'even',
    label: '偶數發球區',
    title: '偶數發球區（右邊）',
    size: '長 15 英尺（4.57 公尺），寬 10 英尺（3.05 公尺）',
    rules: [
      { text: '發球方分數是 0、2、4、6… 時，從右邊發' },
      { text: '對角線發到對方的偶數區' },
      { ok: true, text: '壓到邊線、中線、底線都算進' },
      { ok: false, text: '落在廚房或壓到廚房線，就是發球失誤' },
    ],
  },
  {
    id: 'odd',
    label: '奇數發球區',
    title: '奇數發球區（左邊）',
    size: '長 15 英尺（4.57 公尺），寬 10 英尺（3.05 公尺）',
    rules: [
      { text: '發球方分數是 1、3、5、7… 時，從左邊發' },
      { text: '對角線發到對方的奇數區' },
      { ok: true, text: '壓到邊線、中線、底線都算進' },
      { ok: false, text: '落在廚房或壓到廚房線，就是發球失誤' },
    ],
  },
  {
    id: 'baseline',
    label: '底線',
    title: '底線',
    size: '寬 20 英尺（6.10 公尺）',
    rules: [
      { text: '站在底線後面發球，擊球時至少一隻腳著地' },
      { ok: false, text: '擊球時腳不能踩到底線或場內' },
      { ok: true, text: '對打時球壓到底線算界內' },
    ],
  },
  {
    id: 'sideline',
    label: '邊線',
    title: '邊線',
    size: '長 44 英尺（13.41 公尺），單打、雙打一樣寬',
    rules: [
      { ok: true, text: '球壓到邊線算界內' },
      { ok: false, text: '球的落點完全在線外才算出界' },
    ],
  },
  {
    id: 'centerline',
    label: '中線',
    title: '中線',
    size: '從底線畫到廚房線',
    rules: [{ text: '把後場分成偶數、奇數兩個發球區' }, { ok: true, text: '發球壓到中線算進' }, { text: '發球之後就只是一條線，不影響對打' }],
  },
];

const M = 4.6;
const rect = (x0: number, y0: number, x1: number, y1: number) => ({ x: (44 - y1 + M) * 10, y: (x0 + M) * 10, width: (y1 - y0) * 10, height: (x1 - x0) * 10 });
const T = 0.55; // 線的點擊寬度（半邊，英尺）
const SHAPES: Record<AreaId, ReturnType<typeof rect>[]> = {
  kitchen: [rect(0, 15, 20, 29)],
  even: [rect(10, 29, 20, 44), rect(0, 0, 10, 15)],
  odd: [rect(0, 29, 10, 44), rect(10, 0, 20, 15)],
  baseline: [rect(-0.2, 44 - T, 20.2, 44 + T), rect(-0.2, -T, 20.2, T)],
  sideline: [rect(-T, 0, T, 44), rect(20 - T, 0, 20 + T, 44)],
  centerline: [rect(10 - T, 29, 10 + T, 44), rect(10 - T, 0, 10 + T, 15)],
};
const SERVE: Partial<Record<AreaId, [number, number, number, number]>> = { even: [15, 45.4, 5, 5], odd: [5, 45.4, 15, 5] };
const px = (x: number, y: number): [number, number] => [(44 - y + M) * 10, (x + M) * 10];

const InteractiveCourt = () => {
  const [id, setId] = useState<AreaId>('kitchen');
  const a = AREAS.find((x) => x.id === id)!;
  const serve = SERVE[id];

  return (
    <div className="grid gap-7 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
      <div>
        <svg viewBox="0 0 532 292" className="block w-full" role="img" aria-label={`球場俯視圖，標出${a.title}`}>
          <rect width="532" height="292" className="fill-turf" />
          <CourtLines layout="landscape" />
          {AREAS.map((x) => (
            <g key={x.id} onClick={() => setId(x.id)} className="cursor-pointer">
              {SHAPES[x.id].map((r, i) => (
                <rect key={i} {...r} className={`transition-colors duration-150 ${id === x.id ? 'fill-ball' : 'fill-transparent hover:fill-ball/40'}`} stroke={id === x.id ? '#10263D' : 'none'} strokeWidth={1.5} />
              ))}
            </g>
          ))}
          <g className="pointer-events-none" fontSize={15} fontWeight={800} textAnchor="middle">
            {(
              [
                ['even', 15, 36.5, '偶數'],
                ['odd', 5, 36.5, '奇數'],
                ['even', 5, 7.5, '偶數'],
                ['odd', 15, 7.5, '奇數'],
                ['kitchen', 10, 25.5, '廚房'],
                ['kitchen', 10, 18.5, '廚房'],
              ] as [AreaId, number, number, string][]
            ).map(([k, x, y, t]) => (
              <text key={`${k}${x}${y}`} x={px(x, y)[0]} y={px(x, y)[1] + 5} fill={k === id || k === 'kitchen' ? '#10263D' : '#fff'}>
                {t}
              </text>
            ))}
            <text x={px(-2.4, 36.5)[0]} y={px(-2.4, 36.5)[1] + 5} fill="#fff">
              15 英尺
            </text>
            <text x={px(-2.4, 25.5)[0]} y={px(-2.4, 25.5)[1] + 5} fill="#fff">
              7 英尺
            </text>
            <text x={px(22.4, 33)[0]} y={px(22.4, 33)[1] + 5} fill="#fff">
              你這邊
            </text>
            <text x={px(22.4, 11)[0]} y={px(22.4, 11)[1] + 5} fill="#fff">
              對面
            </text>
          </g>
          {/* 球網要蓋在色塊上面 */}
          <line x1={266} x2={266} y1={36} y2={256} stroke="#10263D" strokeWidth={5} className="pointer-events-none" />
          {serve && (
            <g className="pointer-events-none">
              <path
                d={`M${px(serve[0], serve[1]).join(',')}L${px(serve[2], serve[3]).join(',')}`}
                stroke="#F26444"
                strokeWidth={4}
                strokeDasharray="2 9"
                strokeLinecap="round"
              />
              <PickleBall x={px(serve[2], serve[3])[0]} y={px(serve[2], serve[3])[1]} r={9} />
              <circle cx={px(serve[0], serve[1])[0]} cy={px(serve[0], serve[1])[1]} r={11} fill="#fff" stroke="#10263D" strokeWidth={2.5} />
            </g>
          )}
        </svg>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="選一個區域">
          {AREAS.map((x) => (
            <button key={x.id} type="button" aria-pressed={id === x.id} onClick={() => setId(x.id)} className={`h-10 rounded-full px-4 text-[15px] font-bold transition-colors ${id === x.id ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}>
              {x.label}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite">
        <h2 className="font-round text-[28px] leading-tight">{a.title}</h2>
        <p className="mt-1 text-neutral-600">{a.size}</p>
        <ul className="mt-5 space-y-3.5">
          {a.rules.map((r) => (
            <li key={r.text} className="flex gap-3 text-[17px] leading-relaxed">
              {r.ok === undefined ? (
                <span aria-hidden className="mx-1 mt-1.5 h-4 w-4 shrink-0 rounded-full border-2 border-ink bg-ball" />
              ) : (
                <svg viewBox="0 0 24 24" className={`mt-0.5 h-6 w-6 shrink-0 ${r.ok ? 'text-turf' : 'text-rally'}`} fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={r.ok ? 'M5 12.5l5 5L19.5 7' : 'M6 6l12 12M18 6L6 18'} />
                </svg>
              )}
              {r.text}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-neutral-600">資料來源：USA Pickleball Official Rulebook。球網中央高 34 吋（86 公分），兩側 36 吋（91 公分）。</p>
      </div>
    </div>
  );
};

export default InteractiveCourt;
