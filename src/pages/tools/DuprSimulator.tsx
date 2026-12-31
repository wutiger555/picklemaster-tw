import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../../components/layout/PageHero';
import SEOHead from '../../components/common/SEOHead';
import Stepper from '../../components/tools/Stepper';
import { ROUTES } from '../../utils/constants';

// DUPR 沒有公開完整公式，這裡用簡化的 Elo 讓球友抓感覺：
// 贏分數高的人加得多，輸給分數低的人扣得多，比分差距再微調。
const K_FACTOR = 0.16;
const SCORE_DIFF_MULTIPLIER = 0.01;

const winChance = (me: number, opp: number) => 1 / (1 + Math.pow(10, opp - me));

function change(me: number, opp: number, a: number, b: number) {
  const base = K_FACTOR * ((a > b ? 1 : 0) - winChance(me, opp));
  return Math.round(base * (1 + Math.abs(a - b) * SCORE_DIFF_MULTIPLIER) * 1000) / 1000;
}

const signed = (n: number) => `${n > 0 ? '+' : ''}${n.toFixed(3)}`;

const OUTCOMES: [string, number, number][] = [
  ['大勝', 11, 2],
  ['險勝', 11, 9],
  ['險敗', 9, 11],
  ['大敗', 2, 11],
];

function Side({ who, tone, rating, onRating, score, onScore }: {
  who: string; tone: string; rating: number; onRating: (v: number) => void; score: number; onScore: (v: number) => void;
}) {
  return (
    <div className={`p-6 text-white md:p-8 ${tone}`}>
      <label className="block">
        <span className="font-bold">{who}的 DUPR</span>
        <output className="mt-1 block font-round text-[64px] leading-none tabular-nums md:text-[88px]">{rating.toFixed(2)}</output>
        <input type="range" aria-label={`${who}的 DUPR`} min={1} max={8} step={0.05} value={rating} onChange={(e) => onRating(+e.target.value)} className="mt-4 h-8 w-full accent-ball" />
      </label>
      <div className="mt-5 border-t-2 border-white pt-5">
        <Stepper label={`${who}這場拿幾分`} value={score} onChange={onScore} min={0} max={30} />
      </div>
    </div>
  );
}

const DuprSimulator = () => {
  const [me, setMe] = useState(3.5);
  const [opp, setOpp] = useState(3.8);
  const [a, setA] = useState(11);
  const [b, setB] = useState(7);

  const chance = Math.round(winChance(me, opp) * 100);
  const tie = a === b;
  const delta = change(me, opp, a, b);
  const biggest = Math.max(...OUTCOMES.map(([, x, y]) => Math.abs(change(me, opp, x, y))));

  return (
    <>
      <SEOHead page="tool-dupr" />
      <PageHero title="DUPR 評分模擬器" lead="輸入你和對手的分數與比賽結果，看這場會讓你的分數怎麼變。" />

      <section className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
        <div className="grid md:grid-cols-2">
          <Side who="你" tone="bg-turf" rating={me} onRating={setMe} score={a} onScore={setA} />
          <Side who="對手" tone="bg-deck" rating={opp} onRating={setOpp} score={b} onScore={setB} />
        </div>
        <div className="bg-ball p-6 text-ink md:grid md:grid-cols-2 md:items-end md:gap-10 md:p-8" aria-live="polite">
          <div>
            <p className="font-bold">{tie ? '還沒分出勝負' : a > b ? '你贏了' : '你輸了'}，{a} 比 {b}</p>
            <p className="mt-1 font-round text-[72px] leading-none tabular-nums md:text-[120px]">{tie ? '0' : signed(delta)}</p>
          </div>
          <p className="mt-4 text-[17px] leading-relaxed md:mt-0">
            打完大約是 <b className="font-round text-[28px] tabular-nums">{(me + (tie ? 0 : delta)).toFixed(2)}</b>。
            賽前估你的贏面是 {chance}%，{chance < 50 ? '所以贏了加得多，輸了扣得少。' : chance > 50 ? '所以贏了加得少，輸了扣得多。' : '輸贏的加減一樣多。'}
          </p>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 pb-14 md:pb-20">
        <h2 className="font-round text-[32px] leading-tight md:text-[44px]">換個比分會怎樣</h2>
        <ul className="mt-6 border-t-[3px] border-ink">
          {OUTCOMES.map(([name, x, y]) => {
            const d = change(me, opp, x, y);
            const on = a === x && b === y;
            const w = `${(Math.abs(d) / biggest) * 50}%`;
            return (
              <li key={name} className="border-b border-neutral-300">
                <button type="button" aria-pressed={on} onClick={() => { setA(x); setB(y); }} className={`grid min-h-[64px] w-full grid-cols-[86px_1fr_72px] items-center gap-3 px-2 text-left ${on ? 'bg-kitchen-light' : 'hover:bg-neutral-100'}`}>
                  <span><b className="block text-[17px]">{name}</b><span className="tabular-nums">{x} 比 {y}</span></span>
                  <span className="relative h-7" aria-hidden>
                    <i className="absolute inset-y-[-8px] left-1/2 w-[3px] -translate-x-1/2 bg-ink" />
                    <i className={`absolute inset-y-0 ${d > 0 ? 'left-1/2 bg-turf' : 'right-1/2 bg-rally'}`} style={{ width: w }} />
                  </span>
                  <b className="text-right font-round text-xl tabular-nums">{signed(d)}</b>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 max-w-[62ch] text-[17px] leading-relaxed">
          這是簡化算法，只用來抓感覺。真正的 DUPR 還會看搭檔、過去戰績和比賽新舊，以
          <a href="https://mydupr.com/" target="_blank" rel="noopener" className="mx-1 font-bold text-deck underline decoration-2 underline-offset-4">DUPR 官方</a>為準。
        </p>
        <Link to={ROUTES.RATINGS} className="mt-6 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">看每一級打得到什麼</Link>
      </section>
    </>
  );
};

export default DuprSimulator;
