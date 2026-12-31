import { useEffect, useMemo, useRef, useState } from 'react';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import Chips from '../components/common/Chips';
import { HISTORY_TIMELINE, RULE_EVOLUTION, type HistoryEvent } from '../data/historyData';

type Cat = '全部' | HistoryEvent['category'];
const CATS: Cat[] = ['全部', '全球', '台灣', '規則', '賽事', '科技'];
const STEP = 112;
const TOP = 34;
const LOW = 92;

/** 六十年的一場對打：每件大事是球的一個落點，左右翻著看 */
const History = () => {
  const [cat, setCat] = useState<Cat>('全部');
  const [i, setI] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  const list = useMemo(() => HISTORY_TIMELINE.filter((e) => cat === '全部' || e.category === cat), [cat]);
  const e = list[Math.min(i, list.length - 1)];
  const go = (n: number) => setI(Math.max(0, Math.min(list.length - 1, n)));

  useEffect(() => {
    const r = rail.current;
    if (r) r.scrollTo({ left: i * STEP + STEP / 2 - r.clientWidth / 2, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [i, list]);

  const x = (k: number) => k * STEP + STEP / 2;
  const y = (k: number) => (k % 2 ? LOW : TOP);
  const arc = list
    .slice(1)
    .map((_, k) => `M${x(k)},${y(k)}Q${(x(k) + x(k + 1)) / 2},${Math.min(y(k), y(k + 1)) - 26} ${x(k + 1)},${y(k + 1)}`)
    .join('');

  return (
    <>
      <SEOHead page="history" />
      <PageHero title="匹克球編年史" lead={`從 1965 年華盛頓州的一個後院，到今天的職業聯賽。${HISTORY_TIMELINE.length} 件大事，像一場打了六十年的球。`} />

      <section
        aria-label="大事年表"
        className="bg-rally text-ink"
        onKeyDown={(ev) => {
          if (ev.key === 'ArrowRight') go(i + 1);
          else if (ev.key === 'ArrowLeft') go(i - 1);
          else return;
          ev.preventDefault();
        }}
      >
        <div className="container mx-auto max-w-6xl px-4 pt-8 md:pt-10">
          <Chips label="大事分類" value={cat} onChange={(c) => (setCat(c), setI(0))} options={CATS.map((c) => ({ value: c, label: c }))} />
          <div aria-live="polite">
            {HISTORY_TIMELINE.map((x) => (
              <div key={`${x.year}${x.title}`} hidden={x !== e} className={x === e ? 'grid min-h-[350px] content-center gap-x-10 gap-y-3 py-8 md:min-h-[320px] md:grid-cols-[auto_1fr] md:items-center' : ''}>
                <p className="font-round text-[88px] leading-none tracking-[-0.04em] tabular-nums text-white md:text-[176px]">{x.year.slice(0, 4)}</p>
                <div className="max-w-[34em]">
                  <h2 className="font-round text-[28px] leading-tight md:text-4xl">{x.title}</h2>
                  <p className="mt-3 text-[17px] font-medium leading-relaxed md:text-lg">{x.description}</p>
                  <p className="mt-2 font-bold">
                    {x.year.length > 4 && `${+x.year.slice(5)} 月，`}
                    {x.category}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative border-t-4 border-white bg-ink text-white">
          <div ref={rail} className="no-scrollbar overflow-x-auto" data-lenis-prevent-touch>
            <div className="relative h-[150px]" style={{ width: list.length * STEP }}>
              <svg aria-hidden className="absolute inset-0 h-full w-full">
                <path d={arc} fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={2.5} strokeDasharray="2 7" strokeLinecap="round" />
              </svg>
              {list.map((ev, k) => (
                <button
                  key={`${ev.year}${ev.title}`}
                  type="button"
                  aria-current={k === i ? 'step' : undefined}
                  aria-label={`${ev.year} ${ev.title}`}
                  onClick={() => setI(k)}
                  className="group absolute top-0 h-full outline-offset-[-4px]"
                  style={{ left: k * STEP, width: STEP }}
                >
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white transition-all duration-200 ${k === i ? 'h-9 w-9 bg-ball' : ev.milestone ? 'h-5 w-5 bg-ball group-hover:h-7 group-hover:w-7' : 'h-4 w-4 bg-rally group-hover:h-6 group-hover:w-6'}`}
                    style={{ top: y(k) }}
                  />
                  <span className={`absolute left-1/2 -translate-x-1/2 text-[15px] font-bold tabular-nums ${k === i ? 'text-ball' : ''}`} style={{ top: y(k) + 22 }}>
                    {ev.year.slice(0, 4)}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="bg-ink pb-8 text-white">
          <div className="container mx-auto flex max-w-6xl items-center gap-3 px-4 pt-2">
            {(
              [
                ['上一件', -1, 'M14.5 5l-7 7 7 7'],
                ['下一件', 1, 'M9.5 5l7 7-7 7'],
              ] as const
            ).map(([n, d, p]) => (
              <button key={n} type="button" aria-label={n} disabled={d < 0 ? i === 0 : i >= list.length - 1} onClick={() => go(i + d)} className="grid h-12 w-12 place-items-center rounded-full bg-ball text-ink hover:bg-white disabled:bg-white/20 disabled:text-white/50">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={p} />
                </svg>
              </button>
            ))}
            <span className="ml-2 font-bold tabular-nums">
              {i + 1} / {list.length}
            </span>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20" aria-labelledby="rules-changed">
        <h2 id="rules-changed" className="font-round text-[36px] leading-tight md:text-[56px]">
          規則改了 {RULE_EVOLUTION.length} 次
        </h2>
        <ul className="mt-6 border-t-[3px] border-ink">
          {RULE_EVOLUTION.map((r) => (
            <li key={`${r.year}${r.ruleTitle}`} className="grid gap-x-10 gap-y-2 border-b border-neutral-300 py-6 md:grid-cols-[120px_1fr_1fr]">
              <p className="font-round text-[32px] leading-none tabular-nums text-rally-dark">
                {r.year.slice(0, 4)}
                {r.year.length > 4 && <span className="ml-2 font-sans text-[15px] font-bold md:ml-0 md:mt-1 md:block">{r.year.slice(4).replace(/[()（）\s]/g, '')}</span>}
              </p>
              <div>
                <h3 className="text-xl font-bold leading-snug">{r.ruleTitle}</h3>
                <p className="mt-1.5 text-[17px] leading-relaxed">{r.change}</p>
              </div>
              <p className="text-[17px] leading-relaxed text-neutral-600">{r.impact}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};

export default History;
