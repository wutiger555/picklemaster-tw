import { useState } from 'react';

/** 握把底部看過去的八角形，第 1 面在正上方，順時針數（右手） */
const GRIPS = [
  { id: '大陸式', bevel: 2, how: '像拿鐵鎚，用拍框去敲釘子。', use: '正拍反拍都不用換握法，網前、發球、殺球都行。很多人整場只用這一種。' },
  { id: '東方式', bevel: 3, how: '像跟球拍握手。手掌先貼著拍面，再往下滑到握把。', use: '正拍最順手，新手最容易上手。' },
  { id: '西方式', bevel: 5, how: '球拍平放在地上，直接從上面抓起來。', use: '正拍容易打出上旋，但是反拍和低球很難處理。' },
];
const R = 92;
const C = 170;
const at = (deg: number, r: number) => [C + r * Math.sin((deg * Math.PI) / 180), C - r * Math.cos((deg * Math.PI) / 180)] as const;
const OCT = Array.from({ length: 8 }, (_, i) => at(i * 45 + 22.5, R).join(',')).join(' ');

const GripDial = () => {
  const [i, setI] = useState(1);
  const g = GRIPS[i];
  const deg = (g.bevel - 1) * 45;
  return (
    <div className="grid items-center gap-x-14 gap-y-8 md:grid-cols-[400px_1fr]">
      <svg viewBox="0 0 340 340" className="mx-auto block w-full max-w-[400px]" role="img" aria-label={`${g.id}：虎口對到第 ${g.bevel} 面`}>
        {/* 拍面在後方，從底部看只剩一條直線 */}
        <rect x={C - 9} y={6} width={18} height={328} rx={9} fill="#fff" stroke="#10263D" strokeWidth={5} />
        <polygon points={OCT} fill="#10263D" />
        <polygon points={OCT} fill="none" stroke="#fff" strokeWidth={4} transform={`translate(${C} ${C}) scale(.84) translate(${-C} ${-C})`} />
        {Array.from({ length: 8 }, (_, k) => {
          const [x, y] = at(k * 45, 60);
          const on = k + 1 === g.bevel;
          return (
            <text key={k} x={x} y={y + 8} textAnchor="middle" fontSize={22} fontWeight={700} fill={on ? '#E4F03F' : '#fff'}>
              {k + 1}
            </text>
          );
        })}
        <g style={{ transform: `rotate(${deg}deg)`, transformOrigin: `${C}px ${C}px`, transition: 'transform .35s cubic-bezier(.2,.8,.3,1.1)' }}>
          <path d={`M${C - 40} ${C - R - 26}L${C} ${C - R + 2}L${C + 40} ${C - R - 26}`} fill="none" stroke="#10263D" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M${C - 40} ${C - R - 26}L${C} ${C - R + 2}L${C + 40} ${C - R - 26}`} fill="none" stroke="#F26444" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
      <div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="握法">
          {GRIPS.map((x, k) => (
            <button key={x.id} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`h-12 rounded-full px-6 text-[17px] font-bold ${k === i ? 'bg-ink text-white' : 'bg-white hover:bg-kitchen-light'}`}>
              {x.id}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <p className="mt-7 max-w-[15em] font-round text-[30px] leading-snug md:text-[36px]">{g.how}</p>
          <p className="mt-4 max-w-[30em] text-[17px] leading-[1.8]">{g.use}</p>
        </div>
        <p className="mt-6 max-w-[30em] border-t-[3px] border-ink pt-4 text-[17px] leading-relaxed">紅色的 V 是虎口。左撇子左右相反。握的力道大概用三分就好，握太緊手腕會動不了。</p>
      </div>
    </div>
  );
};

export default GripDial;
