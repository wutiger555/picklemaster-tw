import { useMemo, useState } from 'react';
import { PADDLE_DATABASE, thicknessMm, weightOz, getThicknessClass, getWeightClass, getFaceNote, type FaceMaterial, type Paddle, type PaddleShape } from '../../data/paddleDatabase';
import RatingBars from './RatingBars';

const SHAPES: { v: PaddleShape; l: string; w: number; h: number; note: string }[] = [
  { v: '寬型 Widebody', l: '寬', w: 150, h: 180, note: '甜蜜點最大、最不怕打歪，但搆不到遠的球。' },
  { v: '混合 Hybrid', l: '中間', w: 138, h: 194, note: '長型和寬型的折衷。' },
  { v: '長型 Elongated', l: '長', w: 122, h: 210, note: '搆得比較遠，甜蜜點窄一點。' },
];
const FACES: { v: FaceMaterial; l: string; fill: string }[] = [
  { v: '玻璃纖維', l: '玻璃纖維', fill: '#F26444' },
  { v: 'T700 碳纖', l: '碳纖維', fill: '#26384D' },
  { v: 'Kevlar 編織', l: 'Kevlar', fill: '#C3D021' },
];
const near = (p: Paddle, mm: number, oz: number, shape: PaddleShape, face: string) =>
  Math.abs(thicknessMm(p) - mm) * 1.1 + Math.abs(weightOz(p) - oz) * 4 + (p.shape === shape ? 0 : 1.6) + (p.face.includes(face.slice(0, 2)) || (face.includes('碳纖') && p.face.includes('Carbon')) ? 0 : 2);

/** 自己調一支拍：厚度、重量、形狀、拍面一改，拍子和分數一起變 */
const PaddleLab = () => {
  const [mm, setMm] = useState(16);
  const [oz, setOz] = useState(7.9);
  const [shape, setShape] = useState(1);
  const [face, setFace] = useState(1);
  const s = SHAPES[shape];
  const f = FACES[face];

  // 分數取資料庫裡規格最接近的六支平均，不另外編數字
  const like = useMemo(() => [...PADDLE_DATABASE].sort((a, b) => near(a, mm, oz, s.v, f.v) - near(b, mm, oz, s.v, f.v)).slice(0, 6), [mm, oz, s.v, f.v]);
  const mean = (k: keyof Paddle['rating']) => like.reduce((t, p) => t + p.rating[k], 0) / like.length;
  const fake = { thickness: `${mm}mm`, weight: `${oz} oz`, face: f.v } as Paddle;
  const cx = 130;
  const top = 26;
  const neck = top + s.h;

  const pill = (on: boolean) => `h-11 rounded-full px-5 font-bold ${on ? 'bg-ink text-white' : 'bg-white hover:bg-ball'}`;
  return (
    <div className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-[1fr_1fr]">
      <svg viewBox="0 0 420 340" className="mx-auto block w-full max-w-[560px]" role="img" aria-label={`${s.l}形、${mm} 公釐厚、${oz} 盎司、${f.l}拍面的球拍`}>
        <path d="M0 300H420" stroke="#fff" strokeWidth={6} />
        {/* 正面 */}
        <g>
          <path d={`M${cx - 14} ${neck - 22}h28l-3 40h-22z`} fill={f.fill} stroke="#10263D" strokeWidth={5} strokeLinejoin="round" />
          <rect x={cx - s.w / 2} y={top} width={s.w} height={s.h} rx={44} fill={f.fill} stroke="#10263D" strokeWidth={7} style={{ transition: 'all .25s' }} />
          <ellipse cx={cx} cy={top + s.h * 0.46} rx={s.w * 0.29 + (mm - 13) * 1.6} ry={s.h * 0.25 + (mm - 13) * 1.6} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="3 8" strokeLinecap="round" style={{ transition: 'all .25s' }} />
          <text x={cx} y={top + s.h * 0.46 + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill="#fff" stroke="#10263D" strokeWidth={4} paintOrder="stroke">
            甜蜜點
          </text>
          <rect x={cx - 12} y={neck + 14} width={24} height={300 - neck - 17} rx={6} fill="#10263D" />
        </g>
        {/* 側面：厚度照比例放大三倍 */}
        <g>
          <rect x={320 - (mm * 3) / 2} y={top} width={mm * 3} height={s.h} rx={7} fill="#fff" stroke="#10263D" strokeWidth={5} style={{ transition: 'all .25s' }} />
          <path d={Array.from({ length: Math.floor((s.h - 16) / 13) }, (_, i) => `M${320 - (mm * 3) / 2 + 5} ${top + 14 + i * 13}h${mm * 3 - 10}`).join('')} stroke="#7CC0E6" strokeWidth={3} />
          <path d={`M${320 - (mm * 3) / 2 + 3} ${top + 6}v${s.h - 12}M${320 + (mm * 3) / 2 - 3} ${top + 6}v${s.h - 12}`} stroke={f.fill} strokeWidth={6} />
          <rect x={310} y={neck + 2} width={20} height={300 - neck - 5} rx={5} fill="#10263D" />
          <text x={320} y={330} textAnchor="middle" fontSize={17} fontWeight={700} fill="#10263D">
            從側面看
          </text>
        </g>
      </svg>

      <div className="space-y-6">
        <label className="block">
          <span className="flex items-baseline justify-between">
            <span className="font-round text-[22px]">厚度</span>
            <span className="font-round text-[26px] tabular-nums">{mm} 公釐</span>
          </span>
          <input type="range" min={13} max={20} step={1} value={mm} onChange={(e) => setMm(+e.target.value)} className="ball-range mt-1 w-full" />
          <span className="block leading-relaxed">{getThicknessClass(fake).note}</span>
        </label>
        <label className="block">
          <span className="flex items-baseline justify-between">
            <span className="font-round text-[22px]">重量</span>
            <span className="font-round text-[26px] tabular-nums">{Math.round(oz * 28.35)} 公克</span>
          </span>
          <input type="range" min={7.4} max={8.4} step={0.1} value={oz} onChange={(e) => setOz(Math.round(+e.target.value * 10) / 10)} className="ball-range mt-1 w-full" />
          <span className="block leading-relaxed">{getWeightClass(fake).note}</span>
        </label>
        <div className="grid gap-6 sm:grid-cols-2">
          <div role="group" aria-label="形狀">
            <p className="mb-2 font-round text-[22px]">形狀</p>
            <div className="flex flex-wrap gap-1.5">
              {SHAPES.map((x, i) => (
                <button key={x.v} type="button" aria-pressed={i === shape} onClick={() => setShape(i)} className={pill(i === shape)}>
                  {x.l}
                </button>
              ))}
            </div>
            <p className="mt-2 leading-relaxed">{s.note}</p>
          </div>
          <div role="group" aria-label="拍面">
            <p className="mb-2 font-round text-[22px]">拍面</p>
            <div className="flex flex-wrap gap-1.5">
              {FACES.map((x, i) => (
                <button key={x.v} type="button" aria-pressed={i === face} onClick={() => setFace(i)} className={pill(i === face)}>
                  {x.l}
                </button>
              ))}
            </div>
            <p className="mt-2 leading-relaxed">{getFaceNote(fake)}</p>
          </div>
        </div>
        <div className="border-t-[3px] border-ink pt-5" aria-live="polite">
          <RatingBars rating={{ power: mean('power'), control: mean('control'), spin: mean('spin'), forgiveness: mean('forgiveness') }} />
          <p className="mt-3 text-[15px] leading-relaxed">分數是資料庫裡規格最接近的六支平均，最像的是 {like[0].brand} {like[0].model}。</p>
        </div>
      </div>
    </div>
  );
};

export default PaddleLab;
