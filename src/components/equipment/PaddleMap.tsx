import { getArchetype, PADDLE_ARCHETYPES, type Paddle, type PaddleArchetype } from '../../data/paddleDatabase';

export const ARCH_COLOR: Record<PaddleArchetype, string> = { 爆發型: '#D9502F', 控制型: '#E4F03F', 旋轉型: '#FFFFFF', 全能型: '#7CC0E6' };
const HI = 100;
const LOX = 80;
const LOY = 72;
const X0 = 54;
const Y0 = 24;
const W = 560;
const H = 400;
const x = (v: number) => X0 + ((Math.max(LOX, v) - LOX) / (HI - LOX)) * W;
const y = (v: number) => Y0 + H - ((Math.max(LOY, v) - LOY) / (HI - LOY)) * H;

/** 把整個資料庫攤在一面球場上：越右越好控，越上越有力 */
const PaddleMap = ({ all, shown, picked, onPick }: { all: Paddle[]; shown: Set<string>; picked: string; onPick: (slug: string) => void }) => {
  // 分數相同的球拍會疊在一起，往旁邊錯開
  const seen = new Map<string, number>();
  const dots = all.map((p) => {
    const k = `${p.rating.control}-${p.rating.power}`;
    const n = seen.get(k) ?? 0;
    seen.set(k, n + 1);
    const a = n * 2.4;
    const r = n ? 15 : 0;
    return { p, cx: x(p.rating.control) + Math.cos(a) * r, cy: y(p.rating.power) + Math.sin(a) * r };
  });
  const ordered = [...dots].sort((a, b) => Number(shown.has(a.p.slug)) - Number(shown.has(b.p.slug)) || Number(a.p.slug === picked) - Number(b.p.slug === picked));

  return (
    <div>
      <svg viewBox="0 0 640 470" className="block w-full select-none" role="group" aria-label="球拍地圖：橫軸控球，縱軸力量">
        <rect x={X0 - 26} y={Y0 - 22} width={W + 52} height={H + 44} fill="#1F5FAE" stroke="#fff" strokeWidth={5} />
        <rect x={X0 - 26 + (W + 52) * 0.34} y={Y0 - 22} width={(W + 52) * 0.32} height={H + 44} fill="#2C6FBF" />
        <path d={`M${X0 + W / 2} ${Y0 - 22}V${Y0 + H + 22}M${X0 - 26} ${Y0 + H / 2}H${X0 + W + 26}`} stroke="#fff" strokeOpacity={0.45} strokeWidth={2.5} />
        {ordered.map(({ p, cx, cy }) => {
          const on = shown.has(p.slug);
          const sel = p.slug === picked;
          return (
            <g
              key={p.slug}
              role="button"
              tabIndex={on ? 0 : -1}
              aria-pressed={sel}
              aria-label={`${p.brand} ${p.model}，力量 ${p.rating.power}，控球 ${p.rating.control}`}
              onClick={() => on && onPick(p.slug)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return;
                e.preventDefault();
                onPick(p.slug);
              }}
              className={`outline-none [&:focus-visible>circle:last-of-type]:stroke-white ${on ? 'cursor-pointer' : 'pointer-events-none'}`}
              style={{ transition: 'opacity .25s', opacity: on ? 1 : 0.16 }}
            >
              <circle cx={cx} cy={cy} r={18} fill="transparent" />
              {sel && <circle cx={cx} cy={cy} r={19} fill="none" stroke="#fff" strokeWidth={4} />}
              <circle cx={cx} cy={cy} r={sel ? 13 : 9} fill={ARCH_COLOR[getArchetype(p)]} stroke="#10263D" strokeWidth={2.5} />
            </g>
          );
        })}
        <g fontSize={19} fontWeight={700} fill="#fff" className="pointer-events-none">
          <text x={X0 - 12} y={Y0 + 6}>
            有力
          </text>
          <text x={X0 + W + 12} y={Y0 + H + 8} textAnchor="end">
            好控
          </text>
        </g>
      </svg>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-bold">
        {PADDLE_ARCHETYPES.map((a) => (
          <li key={a} className="flex items-center gap-1.5">
            <span aria-hidden className="h-4 w-4 rounded-full border-2 border-ink" style={{ background: ARCH_COLOR[a] }} />
            {a}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PaddleMap;
