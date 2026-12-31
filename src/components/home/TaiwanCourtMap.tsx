import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Court } from '../../types';
import { TW_COUNTIES, TW_MAP, projectTaiwan } from '../../data/taiwanMap';
import { getCityByName } from '../../utils/cityData';
import { getFixedSessions, taipeiDate, upcomingOccurrences } from '../../utils/fixedSessions';
import { SHOW_PLAY_ENTRY } from '../../config/zones';
import { ROUTES } from '../../utils/constants';

/** 首頁地圖：每顆球是一座真的球場。點縣市會放大，再點球就到那座球場。 */

type Filter = 'all' | 'indoor' | 'outdoor' | 'free';
const FILTERS: { id: Filter; label: string; match: (c: Court) => boolean }[] = [
  { id: 'all', label: '全部', match: () => true },
  { id: 'indoor', label: '室內', match: (c) => c.type === 'indoor' },
  { id: 'outdoor', label: '戶外、風雨', match: (c) => c.type === 'outdoor' || c.type === 'covered' },
  { id: 'free', label: '免費', match: (c) => c.fee === 'free' },
];

type Box = [number, number, number, number];
const FULL: Box = [0, 0, TW_MAP.width, TW_MAP.height];

const clock = (ms: number) => new Date(ms).toLocaleTimeString('zh-TW', { timeZone: 'Asia/Taipei', hour: '2-digit', minute: '2-digit', hour12: false });

const TaiwanCourtMap = () => {
  const [courts, setCourts] = useState<Court[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<Filter>('all');
  const [city, setCity] = useState<string | null>(null);
  const [box, setBox] = useState<Box>(FULL);
  const [tip, setTip] = useState<Court | null>(null);
  const shapes = useRef<Record<string, SVGPathElement | null>>({});
  const now = useMemo(() => Date.now(), []);

  useEffect(() => {
    const ac = new AbortController();
    fetch('/data/courts.json', { signal: ac.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { courts: Court[] }) => setCourts(d.courts))
      .catch(() => !ac.signal.aborted && setFailed(true));
    return () => ac.abort();
  }, []);

  const match = FILTERS.find((f) => f.id === filter)!.match;
  const shown = useMemo(() => (courts ?? []).filter(match), [courts, match]);
  const inCity = city ? shown.filter((c) => c.location.city === city) : shown;
  const byCity = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of shown) m.set(c.location.city, (m.get(c.location.city) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [shown]);

  const today = useMemo(() => {
    if (!courts) return [];
    const d = taipeiDate(now);
    return upcomingOccurrences(getFixedSessions(courts), now, 1).filter((o) => o.date === d);
  }, [courts, now]);
  const todayHere = city ? today.filter((o) => o.session.city === city) : today;

  // 選縣市時把 viewBox 平滑移過去
  useEffect(() => {
    let to: Box = FULL;
    const el = city ? shapes.current[city] : null;
    if (el) {
      const b = el.getBBox();
      const h = Math.max(b.height, (b.width * TW_MAP.height) / TW_MAP.width, 90) * 1.35;
      const w = (h * TW_MAP.width) / TW_MAP.height;
      to = [b.x + b.width / 2 - w / 2, b.y + b.height / 2 - h / 2, w, h];
    }
    const from = box;
    const t0 = performance.now();
    const ms = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 520;
    let raf = requestAnimationFrame(function step(t) {
      const k = Math.min(1, (t - t0) / ms);
      const e = 1 - (1 - k) ** 3;
      setBox(from.map((v, i) => v + (to[i] - v) * e) as Box);
      if (k < 1) raf = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(raf);
    // box 只當起點，不能放進相依，否則會一直重播
  }, [city]); // eslint-disable-line react-hooks/exhaustive-deps

  const pick = (c: string | null) => {
    setTip(null);
    setCity(c);
  };
  const zoom = box[2] / TW_MAP.width;
  const r = Math.max(1.7, 6.2 * zoom ** 0.75);
  const info = city ? getCityByName(city) : undefined;

  return (
    <section className="bg-kitchen text-ink" aria-labelledby="court-map">
      <div className="container mx-auto grid max-w-6xl gap-8 px-4 py-14 md:grid-cols-[1fr_minmax(300px,400px)] md:gap-14 md:py-20">
        <div className="md:order-2">
          <svg viewBox={box.join(' ')} className="mx-auto block max-h-[74vh] w-full max-w-[400px] overflow-hidden" role="group" aria-label="台灣球場地圖">
            <g stroke="#fff" strokeWidth={1.8 * zoom} strokeLinejoin="round">
              {TW_COUNTIES.map((c) => {
                const n = byCity.find(([k]) => k === c.city)?.[1] ?? 0;
                return (
                  <path
                    key={c.city}
                    ref={(el) => {
                      shapes.current[c.city] = el;
                    }}
                    d={c.d}
                    onClick={() => pick(city === c.city || !n ? null : c.city)}
                    className={`transition-[fill] duration-300 ${n ? 'cursor-pointer' : ''} ${city === c.city ? 'fill-turf-dark' : city ? 'fill-turf-light' : 'fill-turf hover:fill-turf-dark'}`}
                  >
                    <title>{`${c.city} ${n} 座`}</title>
                  </path>
                );
              })}
            </g>
            {shown.map((c) => {
              const [x, y] = projectTaiwan(c.location.lat, c.location.lng);
              const near = city === c.location.city;
              const dot = <circle cx={x} cy={y} r={tip?.id === c.id ? r * 1.7 : r} className={near || !city ? 'fill-ball' : 'fill-white/70'} stroke="#10263D" strokeWidth={r * 0.22} />;
              // 全圖時球太密，點下去先放大縣市；放大後每顆球才是連結
              return near ? (
                <Link key={c.id} to={`/courts/court-${c.id}`} aria-label={c.name} onPointerEnter={() => setTip(c)} onFocus={() => setTip(c)}>
                  {dot}
                </Link>
              ) : (
                <g key={c.id} className="pointer-events-none">
                  {dot}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="md:order-1">
          <h2 id="court-map" className="font-round text-[40px] leading-[1.08] tracking-[-0.02em] md:text-6xl">
            {city ? `${city}有 ${inCity.length} 座` : courts ? `全台 ${shown.length} 座球場` : '全台球場'}
          </h2>
          <p className="mt-2 text-lg">
            {failed ? '球場資料沒有載入成功，請直接打開球場地圖。' : city ? tip?.name ?? '每顆球是一座球場，點下去看時段與費用。' : '每顆球是一座球場。點一個縣市放大來看。'}
          </p>

          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="篩選球場">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => {
                  setTip(null);
                  setFilter(f.id);
                }}
                className={`h-10 rounded-full border-2 border-ink px-4 text-[15px] font-bold transition-colors ${filter === f.id ? 'bg-ink text-white' : 'hover:bg-white/50'}`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="mt-6 min-h-[232px]">
            {city ? (
              <>
                <ul className="border-t-2 border-ink">
                  {inCity.slice(0, 5).map((c) => (
                    <li key={c.id} className="border-b border-ink/25">
                      <Link to={`/courts/court-${c.id}`} onPointerEnter={() => setTip(c)} onPointerLeave={() => setTip(null)} className="flex min-h-11 items-center justify-between gap-3 py-1.5 hover:bg-white/40">
                        <span className="font-bold">{c.name}</span>
                        <span className="shrink-0 text-sm">{c.location.district}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-bold">
                  {info && (
                    <Link to={`/courts/${info.slug}`} className="underline decoration-2 underline-offset-4">
                      看{info.shortName}所有球場
                    </Link>
                  )}
                  <button type="button" onClick={() => pick(null)} className="underline decoration-2 underline-offset-4">
                    回到全台
                  </button>
                </div>
              </>
            ) : (
              <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
                {byCity.map(([c, n]) => (
                  <li key={c}>
                    <button type="button" onClick={() => pick(c)} className="flex min-h-9 items-baseline gap-1.5 text-[17px] font-bold hover:underline">
                      {c}
                      <span className="tabular-nums font-normal">{n}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {todayHere.length > 0 && (
            <div className="mt-6 bg-white p-4 sm:p-5">
              <h3 className="font-round text-xl">今天還有 {todayHere.length} 場固定球敘</h3>
              <ul className="mt-2">
                {todayHere.slice(0, 3).map((o) => (
                  <li key={o.session.courtId}>
                    <Link to={`/courts/court-${o.session.courtId}`} className="flex min-h-10 items-center gap-3 hover:underline">
                      <span className="w-12 shrink-0 font-bold tabular-nums">{clock(o.startsAt)}</span>
                      <span className="min-w-0 truncate">{o.session.courtName}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {SHOW_PLAY_ENTRY && (
                <Link to={ROUTES.PLAY} className="mt-1 inline-flex min-h-10 items-center font-bold underline decoration-2 underline-offset-4">
                  看所有球敘和揪團
                </Link>
              )}
            </div>
          )}

          <Link to={ROUTES.COURTS} className="mt-6 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck-dark">
            打開完整球場地圖
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TaiwanCourtMap;
