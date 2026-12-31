import { useMemo, useState } from 'react';
import PageHero from '../../components/layout/PageHero';
import SEOHead from '../../components/common/SEOHead';
import Stepper from '../../components/tools/Stepper';
import { doublesRotation } from '../../utils/doublesRotation';

const H2 = 'font-round text-[32px] leading-tight md:text-[44px]';

/** 一面球場，四個人站在自己的位置上 */
function Court({ no, names }: { no: number; names: string[] }) {
  const Tag = ({ n }: { n: string }) => <span className="max-w-[92%] truncate rounded-full bg-white px-3 py-1.5 font-bold text-ink">{n}</span>;
  return (
    <figure>
      <figcaption className="mb-2 font-round text-xl">第 {no} 面場</figcaption>
      <div className="bg-turf p-3">
        <div className="relative grid aspect-[2.1] grid-cols-[1fr_30%_1fr] border-[3px] border-white bg-deck">
          {[0, 2].map((k) => (
            <div key={k} className={`grid grid-rows-2 ${k ? 'col-start-3' : ''} row-start-1 divide-y-[3px] divide-white`}>
              {[names[k], names[k + 1]].map((n, i) => <span key={i} className="grid min-w-0 place-items-center"><Tag n={n} /></span>)}
            </div>
          ))}
          <span className="col-start-2 row-start-1 border-x-[3px] border-white bg-kitchen" />
          <span className="absolute inset-y-[-10px] left-1/2 w-[5px] -translate-x-1/2 bg-ink" />
        </div>
      </div>
    </figure>
  );
}

const RotationScheduler = () => {
  const [count, setCount] = useState(8);
  const [rounds, setRounds] = useState(6);
  const [courts, setCourts] = useState(2);
  const [names, setNames] = useState<string[]>([]);
  const [at, setAt] = useState(0);

  const schedule = useMemo(() => doublesRotation(count, rounds, courts), [count, rounds, courts]);
  const name = (i: number) => names[i]?.trim() || `${i + 1} 號`;
  const now = Math.min(at, rounds - 1);
  const round = schedule[now];
  const played = Array.from({ length: count }, (_, i) => schedule.filter((r) => !r.rest.includes(i)).length);

  return (
    <>
      <SEOHead page="tool-rotation" />
      <div className="print:hidden">
        <PageHero title="雙打輪轉排程器" lead="輸入人數和場地數，自動排出誰跟誰打、誰休息，不會一直同一組。" />

        <section className="bg-kitchen-light">
          <div className="container mx-auto max-w-6xl px-4 py-8">
            <div className="flex flex-wrap gap-x-12 gap-y-6">
              <Stepper label="幾個人" value={count} onChange={setCount} min={4} max={16} />
              <Stepper label="幾面場" value={courts} onChange={setCourts} min={1} max={4} />
              <Stepper label="打幾回合" value={rounds} onChange={setRounds} min={1} max={20} />
            </div>
            <details className="mt-6">
              <summary className="inline-flex min-h-[44px] cursor-pointer items-center text-[17px] font-bold underline decoration-2 underline-offset-4">填上大家的名字</summary>
              <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-4">
                {Array.from({ length: count }, (_, i) => (
                  <label key={i} className="block"><span className="sr-only">{i + 1} 號的名字</span>
                    <input value={names[i] ?? ''} maxLength={12} placeholder={`${i + 1} 號`} onChange={(e) => setNames((p) => { const n = [...p]; n[i] = e.target.value; return n; })} className="h-12 w-full rounded-full border-2 border-ink bg-white px-5 text-[17px]" />
                  </label>
                ))}
              </div>
            </details>
          </div>
        </section>

        <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className={H2} aria-live="polite">第 {now + 1} 回合</h2>
            <button type="button" onClick={() => setAt((now + 1) % rounds)} className="h-12 rounded-full bg-ball px-6 text-[17px] font-bold hover:bg-ball-dark">{now + 1 < rounds ? '打完了，下一回合' : '回到第 1 回合'}</button>
          </div>
          <div className="mt-5 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="選回合">
            {schedule.map((_, i) => (
              <button key={i} type="button" aria-label={`第 ${i + 1} 回合`} aria-pressed={now === i} onClick={() => setAt(i)} className={`h-12 w-12 flex-none rounded-full border-[3px] border-ink font-round text-lg ${now === i ? 'bg-ink text-white' : i < now ? 'bg-ball' : 'bg-white hover:bg-kitchen-light'}`}>{i + 1}</button>
            ))}
          </div>
          <div className={`mt-6 grid gap-6 ${round.matches.length > 1 ? 'md:grid-cols-2' : 'max-w-3xl'}`}>
            {round.matches.map((m, i) => <Court key={i} no={i + 1} names={m.map(name)} />)}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t-[3px] border-ink pt-5">
            <b className="mr-2 text-[17px]">場邊休息</b>
            {round.rest.length ? round.rest.map((i) => <span key={i} className="rounded-full bg-neutral-100 px-4 py-2 font-bold">{name(i)}</span>) : <span className="text-[17px]">沒有人，全部上場</span>}
          </div>
        </section>

        <section className="bg-turf text-white">
          <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
            <h2 className={H2}>每個人打幾場</h2>
            <ul className="mt-6 grid gap-x-12 md:grid-cols-2">
              {played.map((n, i) => (
                <li key={i} className="flex min-h-[48px] items-center gap-3 border-b border-white/40">
                  <b className="w-24 flex-none truncate text-[17px]">{name(i)}</b>
                  <span className="flex flex-1 flex-wrap gap-1 py-2" aria-hidden>{schedule.map((r, k) => <i key={k} className={`h-4 w-4 rounded-full border-2 ${r.rest.includes(i) ? 'border-white/60' : 'border-ball bg-ball'}`} />)}</span>
                  <span className="flex-none font-round text-xl tabular-nums">{n} 場</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20 print:py-0">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className={H2}>整張輪轉表</h2>
          <button type="button" onClick={() => window.print()} className="h-12 rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck print:hidden">列印</button>
        </div>
        <ol className="mt-6 border-t-[3px] border-ink">
          {schedule.map((r, i) => (
            <li key={i} className="grid gap-x-6 gap-y-1 border-b border-neutral-300 py-4 text-[17px] md:grid-cols-[120px_1fr_200px] print:break-inside-avoid">
              <b className="font-round text-xl">第 {i + 1} 回合</b>
              <span className="grid gap-1">
                {r.matches.map((m, k) => <span key={k}>第 {k + 1} 面：<b>{name(m[0])}、{name(m[1])}</b> 對 <b>{name(m[2])}、{name(m[3])}</b></span>)}
              </span>
              <span>{r.rest.length ? `休息：${r.rest.map(name).join('、')}` : '全部上場'}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
};

export default RotationScheduler;
