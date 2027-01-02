import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AEPL_STATIONS, AEPL_STATION_REPORTS } from '../../data/aeplData';
import { ROUTES } from '../../utils/constants';
import { PickleBall } from '../board/CourtBoard';

/** AEPL 整季畫成一個來回球：每一站是一個落點，選一站看冠軍戰比分 */
const STOPS = AEPL_STATIONS.filter((s) => s.status !== 'tba');
const champion = (note?: string) => note?.match(/冠軍：(.+)$/)?.[1];
const stop = (s: (typeof STOPS)[number]) => s.name ?? `第 ${s.station} 站`;
const report = (n: number) => AEPL_STATION_REPORTS.find((r) => r.station === n);

const GAP = 126;
const W = GAP * STOPS.length;
const H = 210;
const pt = (i: number): [number, number] => [GAP / 2 + i * GAP, i % 2 ? 160 : 50];

const CHAMPS = [...new Set(STOPS.map((s) => champion(s.note)).filter(Boolean))] as string[];
const COLOR = ['#E4F03F', '#F26444', '#7CC0E6', '#fff'];
const colorOf = (s: (typeof STOPS)[number]) => {
  const c = champion(s.note);
  return c ? COLOR[CHAMPS.indexOf(c) % COLOR.length] : 'none';
};

/** full：AEPL 專頁用，選一站就接著讀那一站的戰報 */
const SeasonRally = ({ full = false }: { full?: boolean }) => {
  const lastDone = STOPS.reduce((a, s, i) => (s.status === 'done' ? i : a), 0);
  const [i, setI] = useState(lastDone);
  const s = STOPS[i];
  // 手機一開始就捲到選中的那一站，不然看到的是第一站、下面寫的卻是總決賽
  const strip = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = strip.current;
    if (el) el.scrollLeft = (pt(lastDone)[0] / W) * el.scrollWidth - el.clientWidth / 2;
  }, [lastDone]);
  const r = report(s.station);
  const champ = champion(s.note);

  return (
    <section className="bg-ink text-white" aria-labelledby="season">
      <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 id="season" className="font-round text-[40px] leading-[1.08] tracking-[-0.02em] md:text-6xl">
          {full ? '選一站，看怎麼贏的' : 'AEPL 第一季怎麼打的'}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-[17px]">
          {CHAMPS.map((c, k) => (
            <li key={c} className="flex items-center gap-2">
              <span aria-hidden className="h-4 w-4 rounded-full border-2 border-white" style={{ background: COLOR[k % COLOR.length] }} />
              {c}
              <strong>{STOPS.filter((x) => champion(x.note) === c).length} 冠</strong>
            </li>
          ))}
        </ul>

        <div ref={strip} className="no-scrollbar -mx-4 mt-6 overflow-x-auto px-4" data-lenis-prevent-touch>
          <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" style={{ minWidth: 760 }} role="group" aria-label="各站冠軍">
            <line x1={0} x2={W} y1={H / 2} y2={H / 2} stroke="#fff" strokeWidth={5} />
            <line x1={0} x2={W} y1={H / 2} y2={H / 2} stroke="#10263D" strokeWidth={1.5} strokeDasharray="4 5" />
            {STOPS.slice(1).map((x, k) => {
              const a = pt(k);
              const b = pt(k + 1);
              return <line key={x.station} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#fff" strokeWidth={3} strokeDasharray={x.status === 'done' ? undefined : '2 9'} strokeLinecap="round" opacity={0.75} />;
            })}
            {STOPS.map((x, k) => {
              const [cx, cy] = pt(k);
              const on = k === i;
              const up = k % 2 === 0;
              return (
                <g key={x.station} role="button" tabIndex={0} aria-pressed={on} aria-label={`${stop(x)} ${x.city}${champion(x.note) ? `，冠軍 ${champion(x.note)}` : ''}`} onClick={() => setI(k)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setI(k))} className="cursor-pointer outline-offset-4">
                  <rect x={cx - 50} y={up ? 0 : H - 100} width={100} height={100} fill="transparent" />
                  <circle cx={cx} cy={cy} r={on ? 24 : 17} fill={colorOf(x)} stroke="#fff" strokeWidth={3} strokeDasharray={x.status === 'done' ? undefined : '4 5'} className="transition-all duration-200" />
                  {on && x.status === 'done' && <PickleBall x={cx + 20} y={cy - 18} r={9} />}
                  <text x={cx} y={up ? 18 : H - 6} textAnchor="middle" fontSize={19} fontWeight={800} fill="#fff" dy={up ? 0 : 0}>
                    {x.name ? '總決賽' : x.city}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-6 grid gap-4 border-t-4 border-white pt-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-lg text-white/85">
              {stop(s)}，{s.dateLabel}，{s.venue}
            </p>
            <p className="mt-1 font-round text-[26px] leading-tight md:text-4xl">{champ ? `${champ} 奪冠` : '賽果還沒更新'}</p>
            {r && (
              <p className="mt-2 text-lg">
                冠軍戰對 {r.runnerUp}
                {r.scores && <span className="ml-3 tabular-nums font-bold text-ball">{r.scores.replace(/、/g, '　')}</span>}
              </p>
            )}
          </div>
          {!full && (
          <div className="flex flex-wrap gap-3">
            <Link to={ROUTES.AEPL} className="inline-flex h-12 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white">
              看完整戰報
            </Link>
            <Link to={ROUTES.TOURNAMENTS} className="inline-flex h-12 items-center rounded-full border-2 border-white px-6 text-[17px] font-bold hover:bg-white hover:text-ink">
              其他賽事
            </Link>
          </div>
          )}
        </div>
        {full && r && (
          <div className="mt-8 grid gap-x-14 gap-y-8 md:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="text-[17px] leading-[1.85]">{r.final}</p>
              {r.quotes.map((q) => (
                <blockquote key={q.who} className="mt-6">
                  <p className="font-round text-[26px] leading-snug text-ball md:text-[32px]">「{q.text}」</p>
                  <footer className="mt-1">{q.who}</footer>
                </blockquote>
              ))}
            </div>
            <ul className="self-start border-t-2 border-white/40">
              {r.semis.map((m) => (
                <li key={m} className="border-b-2 border-white/40 py-3 leading-relaxed">
                  {m.replace(/——/g, '。')}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};

export default SeasonRally;
