import type { Player, PlayerStats } from '../../data/playersData';

const AXES: [keyof PlayerStats, string][] = [
  ['power', '力量'],
  ['control', '控球'],
  ['speed', '速度'],
  ['strategy', '戰術'],
  ['experience', '經驗'],
];
const C = 150;
const R = 104;
/** 分數多半落在 70 到 100，從 60 開始畫才看得出差別 */
const LOW = 60;
const at = (i: number, k: number): [number, number] => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / AXES.length;
  return [C + Math.cos(a) * R * k, C + Math.sin(a) * R * k];
};
const poly = (f: (i: number) => number) => AXES.map((_, i) => at(i, f(i)).map((v) => v.toFixed(1)).join(',')).join(' ');

export const SIDE = ['#E4F03F', '#F26444'];

/** 五項能力的雷達圖，最多疊兩位選手 */
const StatRadar = ({ players }: { players: Player[] }) => (
  <svg viewBox="0 0 300 290" className="block w-full" role="img" aria-label={players.map((p) => `${p.name}：${AXES.map(([k, n]) => `${n} ${p.stats[k]}`).join('、')}`).join('；')}>
    {[0.33, 0.66, 1].map((k) => (
      <polygon key={k} points={poly(() => k)} fill="none" stroke="#fff" strokeOpacity={k === 1 ? 0.9 : 0.3} strokeWidth={k === 1 ? 2.5 : 1.2} />
    ))}
    {AXES.map(([k, n], i) => {
      const [x, y] = at(i, 1);
      const [tx, ty] = at(i, 1.2);
      return (
        <g key={k}>
          <line x1={C} y1={C} x2={x} y2={y} stroke="#fff" strokeOpacity={0.3} strokeWidth={1.2} />
          <text x={tx} y={ty + 5} textAnchor="middle" fontSize={15} fontWeight={700} fill="#fff">
            {n}
          </text>
        </g>
      );
    })}
    {players.map((p, n) => (
      <polygon
        key={p.slug}
        points={poly((i) => Math.max(0.05, (p.stats[AXES[i][0]] - LOW) / (100 - LOW)))}
        fill={SIDE[n]}
        fillOpacity={0.35}
        stroke={SIDE[n]}
        strokeWidth={4}
        strokeLinejoin="round"
      />
    ))}
  </svg>
);

export default StatRadar;
