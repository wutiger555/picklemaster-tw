import { useMemo, useState } from 'react';
import SideCourt from './SideCourt';
import { NET, px, py, toPath, type Pt } from './sideCourt.geometry';

const G = 32.2;
const SPEED = 45;
const HIT = 2.5;

/** 拋物線，不算旋轉和空氣阻力；球往拍面朝的方向飛 */
const fly = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  const vx = SPEED * Math.cos(a);
  const vy = SPEED * Math.sin(a);
  const pts: Pt[] = [];
  for (let t = 0; ; t += 0.012) {
    const x = vx * t;
    const y = HIT + vy * t - (G / 2) * t * t;
    if (x >= 22 && pts.length && pts[pts.length - 1].x < 22 && y < NET + 0.12) return { pts: [...pts, { x: 22, y: Math.max(y, 0) }], result: 'net' as const };
    if (y <= 0) return { pts: [...pts, { x, y: 0 }], result: x < 22 ? ('short' as const) : x > 44 ? ('out' as const) : ('in' as const) };
    pts.push({ x, y });
  }
};
const TEXT = { net: '掛網', short: '還沒到網子就落地', out: '出界', in: '進了' };

const AngleLab = () => {
  const [deg, setDeg] = useState(28);
  const { pts, result } = useMemo(() => fly(deg), [deg]);
  const good = result === 'in';
  return (
    <div>
      <div className="overflow-hidden">
        <SideCourt label={`拍面仰 ${deg} 度，${TEXT[result]}`} floor="#2C7A57" end={pts[pts.length - 1]}>
          <path d={toPath(pts)} fill="none" stroke={good ? '#1D5A3F' : '#B93A1E'} strokeWidth={6} strokeLinecap="round" strokeDasharray="2 13" />
          <g transform={`translate(${px(0)} ${py(HIT)}) rotate(${-deg})`}>
            <rect x={-7} y={-36} width={12} height={62} rx={6} fill="#E4F03F" stroke="#10263D" strokeWidth={4} />
            <rect x={-5} y={24} width={8} height={26} rx={3} fill="#10263D" />
          </g>
        </SideCourt>
      </div>
      <div className="mt-6 grid items-end gap-x-12 gap-y-4 md:grid-cols-[1fr_auto]">
        <label className="block">
          <span className="font-round text-[22px]">拍面往上仰 {deg} 度</span>
          <input type="range" min={-10} max={45} value={deg} onChange={(e) => setDeg(+e.target.value)} className="ball-range mt-1 w-full" />
        </label>
        <p aria-live="polite" className="font-round text-[44px] leading-none md:min-w-[270px] md:text-right md:text-[56px]">
          {result === 'short' ? '沒過網' : TEXT[result]}
        </p>
      </div>
      <p className="mt-4 text-[15px]">用固定球速算的簡化結果，沒算旋轉和風。實際上揮拍越快，拍面就要越直。</p>
    </div>
  );
};

export default AngleLab;
