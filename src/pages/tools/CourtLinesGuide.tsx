import { useState } from 'react';
import PageHero from '../../components/layout/PageHero';
import SEOHead from '../../components/common/SEOHead';

type Dim = 'length' | 'width' | 'nvz' | 'box' | 'half' | 'line' | 'safe' | 'netEnd' | 'netMid';

const DIMENSIONS: { id: Dim; label: string; m: string; ft: string; note: string }[] = [
  { id: 'length', label: '全長', m: '13.41 公尺', ft: '44 英尺', note: '從底線外緣量到另一邊底線外緣。' },
  { id: 'width', label: '全寬', m: '6.10 公尺', ft: '20 英尺', note: '跟羽球雙打場一樣寬，單打雙打都用這個寬度。' },
  { id: 'nvz', label: '廚房深度', m: '2.13 公尺', ft: '7 英尺', note: '球網兩側各一塊，從網子量到廚房線。' },
  { id: 'box', label: '發球區長度', m: '4.57 公尺', ft: '15 英尺', note: '從廚房線到底線。' },
  { id: 'half', label: '發球區寬度', m: '3.05 公尺', ft: '10 英尺', note: '中線把後場分成左右兩半。' },
  { id: 'line', label: '線寬', m: '5 公分', ft: '2 英寸', note: '用白色，或跟地面對比明顯的顏色。' },
  { id: 'safe', label: '四周空間', m: '3.05 公尺', ft: '10 英尺', note: '建議留的空間，追球才不會撞牆。' },
  { id: 'netEnd', label: '網高，兩端', m: '91.4 公分', ft: '36 英寸', note: '在邊線的位置量。' },
  { id: 'netMid', label: '網高，中間', m: '86.4 公分', ft: '34 英寸', note: '中間比兩端低 5 公分。' },
];

/** 1 英尺 = 10 單位，照比例畫 */
function CourtDrawing({ dim }: { dim: Dim }) {
  const hot = '#E4F03F';
  const line = dim === 'line' ? hot : '#fff';
  const text = { fill: '#10263D', fontSize: 28, fontWeight: 700, textAnchor: 'middle' as const };
  if (dim === 'netEnd' || dim === 'netMid') {
    const mid = dim === 'netMid';
    return (
      <svg viewBox="-110 -110 660 420" className="w-full" role="img" aria-label="球網正面圖">
        <rect x={-110} y={-110} width={660} height={420} fill="#7CC0E6" />
        <rect x={-110} y={210} width={660} height={100} fill="#1F5FAE" />
        <defs><pattern id="mesh" width={12} height={12} patternUnits="userSpaceOnUse"><path d="M0 0h12M0 0v12" stroke="#10263D" strokeWidth={2} opacity={0.55} /></pattern></defs>
        <path d="M20 50Q220 74 420 50V210H20z" fill="url(#mesh)" />
        <path d="M20 50Q220 74 420 50" fill="none" stroke="#fff" strokeWidth={14} />
        <path d="M20 40V210M420 40V210" stroke="#10263D" strokeWidth={12} strokeLinecap="round" />
        <g stroke={hot} strokeWidth={8}>
          {(mid ? [220] : [20, 420]).map((x) => <path key={x} d={`M${x} ${mid ? 62 : 50}V210M${x - 16} ${mid ? 62 : 50}h32M${x - 16} 210h32`} />)}
        </g>
        {(mid ? [220] : [76, 364]).map((x) => (
          <g key={x}><rect x={x - 66} y={-20} width={132} height={44} fill={hot} /><text x={x} y={12} {...text}>{mid ? '86.4' : '91.4'}</text></g>
        ))}
      </svg>
    );
  }
  const tag = (x: number, y: number, s: string) => (
    <g><rect x={x - 58} y={y - 22} width={116} height={44} fill={hot} /><text x={x} y={y + 10} {...text}>{s}</text></g>
  );
  return (
    <svg viewBox="-110 -110 660 420" className="w-full" role="img" aria-label="球場俯視圖">
      <rect x={-110} y={-110} width={660} height={420} fill={dim === 'safe' ? '#7CC0E6' : '#2C7A57'} />
      <rect width={440} height={200} fill="#1F5FAE" />
      <rect x={150} width={140} height={200} fill={dim === 'nvz' ? hot : '#7CC0E6'} />
      {dim === 'box' && <rect width={150} height={200} fill={hot} />}
      {dim === 'half' && <rect width={150} height={100} fill={hot} />}
      <g fill="none" stroke={line} strokeWidth={dim === 'line' ? 9 : 5}>
        <rect width={440} height={200} />
        <path d="M150 0v200M290 0v200M0 100h150M290 100h150" />
      </g>
      <path d="M220-14v228" stroke="#10263D" strokeWidth={8} />
      <g stroke={hot} strokeWidth={6} fill="none">
        {dim === 'length' && <path d="M0 245h440M0 230v30M440 230v30" />}
        {dim === 'width' && <path d="M-45 0v200M-60 0h30M-60 200h30" />}
        {dim === 'nvz' && <path d="M150 230h70M150 218v24M220 218v24" />}
        {dim === 'box' && <path d="M0 230h150M0 218v24M150 218v24" />}
        {dim === 'half' && <path d="M-30 0v100M-42 0h24M-42 100h24" />}
        {dim === 'safe' && <path stroke="#10263D" d="M440 60h105M440 46v28M545 46v28M80-105V0M66-105h28M66 0h28" />}
      </g>
      {dim === 'length' && tag(220, 270, '13.41')}
      {dim === 'width' && tag(-50, 100, '6.10')}
      {dim === 'nvz' && tag(185, 270, '2.13')}
      {dim === 'box' && tag(75, 270, '4.57')}
      {dim === 'half' && tag(-50, 50, '3.05')}
      {dim === 'safe' && tag(490, 106, '3.05')}
      {dim === 'line' && tag(75, 50, '5 公分')}
    </svg>
  );
}

const STEPS = [
  { t: '外框直接用', d: '羽球雙打場和匹克球場一樣大，都是 13.41 × 6.10 公尺。' },
  { t: '貼兩條廚房線', d: '離球網 2.13 公尺各貼一條。羽球的短發球線在 1.98 公尺，差 15 公分，別拿來代替。' },
  { t: '中線沿用', d: '羽球原本的中線位置一樣，從廚房線到底線這段就是左右發球區的分界。' },
  { t: '把網子放低', d: '中間降到 86.4 公分，兩端 91.4 公分。' },
];

function Convert({ step }: { step: number }) {
  const old = '#8FA3B5';
  const on = '#E4F03F';
  return (
    <svg viewBox="-20 -30 480 260" className="w-full" role="img" aria-label={STEPS[step].t}>
      <rect x={-20} y={-30} width={480} height={260} fill="#2C7A57" />
      <rect width={440} height={200} fill="#1F5FAE" />
      {step >= 1 && <rect x={150} width={140} height={200} fill="#7CC0E6" />}
      <g fill="none" stroke={old} strokeWidth={3}>
        <path d="M0 15h440M0 185h440M25 0v200M415 0v200M155 0v200M285 0v200" />
      </g>
      <g fill="none" strokeWidth={7}>
        <rect width={440} height={200} stroke={step === 0 ? on : '#fff'} />
        {step >= 1 && <path d="M150 0v200M290 0v200" stroke={step === 1 ? on : '#fff'} />}
        <path d="M0 100h150M290 100h150" stroke={step === 2 ? on : step > 2 ? '#fff' : old} strokeWidth={step >= 2 ? 7 : 3} />
      </g>
      <path d="M220-18v236" stroke={step === 3 ? on : '#10263D'} strokeWidth={step === 3 ? 14 : 8} />
    </svg>
  );
}

const MATERIALS = [
  { name: '水泥、柏油', desc: '最省，戶外公園常見', cost: 1 },
  { name: '木地板', desc: '室內館常見，球速偏快', cost: 2 },
  { name: '塑膠拼接地墊', desc: '快閃場、臨時改造用', cost: 2 },
  { name: 'PU 彈性地墊', desc: '對膝蓋友善，適合打久一點', cost: 3 },
  { name: '壓克力面層', desc: '正式比賽常用，彈跳穩定', cost: 4 },
  { name: 'Sport Court', desc: '職業賽等級的塑膠地板', cost: 4 },
];

const H2 = 'font-round text-[32px] leading-tight md:text-[44px]';

const CourtLinesGuide = () => {
  const [dim, setDim] = useState<Dim>('nvz');
  const [step, setStep] = useState(0);
  const d = DIMENSIONS.find((x) => x.id === dim)!;

  return (
    <>
      <SEOHead page="tool-court-lines" />
      <PageHero title="匹克球場地劃線指南" lead="標準尺寸、劃線步驟，還有羽球場怎麼改成匹克球場。" />

      <section className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="grid gap-6 md:grid-cols-[1.5fr_1fr] md:gap-10">
          <div>
            <CourtDrawing dim={dim} />
            <div className="mt-4 flex flex-wrap items-baseline gap-x-4" aria-live="polite">
              <p className="font-round text-[44px] leading-none md:text-[56px]">{d.m}</p>
              <p className="text-[17px] font-bold">{d.label}，{d.ft}</p>
            </div>
            <p className="mt-2 text-[17px] leading-relaxed">{d.note}</p>
          </div>
          <div>
            <h2 className="font-round text-2xl">點一項，看是哪一段</h2>
            <ul className="mt-3 grid grid-cols-2 border-t-[3px] border-ink md:grid-cols-1">
              {DIMENSIONS.map((x) => (
                <li key={x.id} className="border-b border-neutral-300">
                  <button type="button" aria-pressed={dim === x.id} onClick={() => setDim(x.id)} className={`flex min-h-[52px] w-full flex-wrap items-center justify-between gap-x-3 px-3 py-1.5 text-left ${dim === x.id ? 'bg-ball' : 'hover:bg-kitchen-light'}`}>
                    <span>{x.label}</span><b className="tabular-nums">{x.m}</b>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="container mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-[1fr_1.4fr] md:gap-12 md:py-20">
          <div>
            <h2 className={H2}>羽球場，四步變匹克球場</h2>
            <ol className="mt-6">
              {STEPS.map((s, i) => (
                <li key={s.t}>
                  <button type="button" aria-pressed={step === i} onClick={() => setStep(i)} className={`flex min-h-[60px] w-full gap-4 px-4 py-3 text-left ${step === i ? 'bg-ball text-ink' : 'border-b border-white/40 hover:bg-white hover:text-ink'}`}>
                    <b className="font-round text-2xl leading-tight">{i + 1}</b>
                    <span><b className="block text-[19px]">{s.t}</b>{step === i && <span className="mt-1 block text-[17px] leading-relaxed">{s.d}</span>}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="md:self-center">
            <Convert step={step} />
            <p className="mt-3 text-[15px]">灰線是羽球場原本的線，黃線是這一步要處理的。先用膠帶貼，試打過再決定要不要上漆。</p>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 className={H2}>地面用什麼鋪</h2>
        <ul className="mt-6 border-t-[3px] border-ink md:grid md:grid-cols-2 md:gap-x-10">
          {MATERIALS.map((m) => (
            <li key={m.name} className="flex items-center justify-between gap-4 border-b border-neutral-300 py-4">
              <span><b className="block text-[19px]">{m.name}</b><span className="text-[17px]">{m.desc}</span></span>
              <span className="flex flex-none gap-1" role="img" aria-label={`花費 ${m.cost}，滿分 4`}>
                {[1, 2, 3, 4].map((n) => <i key={n} className={`h-4 w-4 rounded-full border-2 border-ink ${n <= m.cost ? 'bg-ball' : ''}`} />)}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4">黃球越多，花費越高。</p>
        <p className="mt-8 max-w-[62ch] text-[17px] leading-relaxed">
          尺寸依據 USA Pickleball 官方規則書（2026）。要辦 CTPF 認證賽事，請以
          <a href="https://www.ctpf.org.tw/" target="_blank" rel="noopener" className="mx-1 font-bold text-deck underline decoration-2 underline-offset-4">CTPF 官網公告</a>為準。
        </p>
      </section>
    </>
  );
};

export default CourtLinesGuide;
