import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import ProfileSheet, { type Profile } from '../../components/play/ProfileSheet';
import { Toast, type ToastMsg } from '../../components/play/Sheet';
import { useCourts } from '../../components/play/useCourts';
import { FORMAT_LABEL, levelDesc, needsNet, taipeiDayStart, tp, weekdayName } from '../../components/play/playFormat';
import { createGame, ensurePlayer, getCachedMe, type Format } from '../../utils/playApi';
import { getFixedSessions } from '../../utils/fixedSessions';
import { distanceKm } from '../../utils/geo';
import { useGeolocation } from '../../hooks/useGeolocation';
import type { Court } from '../../types';
import { isCourtsCountUnknown, COURTS_COUNT_UNKNOWN } from '../../utils/courtsCount';

const TIMES: [string, string][] = [['06:30', '晨打'], ['08:00', '早上'], ['10:00', ''], ['14:00', '午後'], ['16:00', ''], ['18:30', '下班'], ['19:00', ''], ['20:00', '夜打']];
const TYPE = { indoor: '室內', outdoor: '戶外', covered: '風雨' } as const;

function FormatPic({ kind }: { kind: Format }) {
  const court = (x: number, w: number) => <><rect x={x} y="6" width={w} height="34" fill="#1F5FAE" /><path d={`M${x + w / 2} 6v34`} stroke="#fff" strokeWidth="2" /></>;
  return (
    <svg viewBox="0 0 120 46" className="mb-1.5 h-11 w-full" aria-hidden>
      {kind === 'rotation' && <>{court(2, 54)}<g fill="#E4F03F"><circle cx="16" cy="16" r="4" /><circle cx="16" cy="30" r="4" /><circle cx="42" cy="16" r="4" /><circle cx="42" cy="30" r="4" /></g><path d="M62 23h16m-5-5 5 5-5 5" stroke="#10263D" strokeWidth="2" fill="none" /><g fill="#10263D" opacity=".6"><circle cx="90" cy="16" r="4" /><circle cx="102" cy="16" r="4" /><circle cx="90" cy="30" r="4" /><circle cx="102" cy="30" r="4" /></g></>}
      {kind === 'challenge' && <>{court(30, 60)}<g fill="#E4F03F"><circle cx="45" cy="16" r="4" /><circle cx="45" cy="30" r="4" /></g><g fill="#fff"><circle cx="75" cy="16" r="4" /><circle cx="75" cy="30" r="4" /></g><path d="M20 12l8 4M20 34l8-4" stroke="#10263D" strokeWidth="2" /><circle cx="12" cy="10" r="4" fill="#10263D" /><circle cx="12" cy="36" r="4" fill="#10263D" /></>}
      {kind === 'partners' && <>{court(20, 80)}<rect x="32" y="11" width="14" height="24" rx="7" fill="none" stroke="#E4F03F" strokeWidth="2" /><rect x="74" y="11" width="14" height="24" rx="7" fill="none" stroke="#fff" strokeWidth="2" /><g fill="#E4F03F"><circle cx="39" cy="17" r="3.5" /><circle cx="39" cy="29" r="3.5" /></g><g fill="#fff"><circle cx="81" cy="17" r="3.5" /><circle cx="81" cy="29" r="3.5" /></g></>}
      {kind === 'singles' && <>{court(30, 60)}<circle cx="45" cy="23" r="4" fill="#E4F03F" /><circle cx="75" cy="23" r="4" fill="#fff" /></>}
    </svg>
  );
}

function Stepper({ label, sub, value, onChange, min, max, step = 1, format }: { label: string; sub: string; value: number; onChange: (v: number) => void; min: number; max: number; step?: number; format?: (v: number) => string }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-neutral-300 py-4">
      <span><b className="block text-[17px]">{label}</b><small className="text-[15px] text-neutral-600">{sub}</small></span>
      <span className="flex items-center gap-3">
        <button type="button" aria-label={`減少${label}`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))} className="grid h-11 w-11 place-items-center rounded-full bg-neutral-100 hover:bg-ball text-xl font-bold disabled:opacity-40">−</button>
        <b className="min-w-[44px] text-center font-round text-2xl tabular-nums">{format ? format(value) : value}</b>
        <button type="button" aria-label={`增加${label}`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))} className="grid h-11 w-11 place-items-center rounded-full bg-neutral-100 hover:bg-ball text-xl font-bold disabled:opacity-40">+</button>
      </span>
    </div>
  );
}

export default function PlayCreate() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const courts = useCourts();
  const [step, setStep] = useState(0);
  const [q, setQ] = useState('');
  const [city, setCity] = useState('全部');
  const [types, setTypes] = useState<Set<Court['type']>>(new Set());
  const [freeOnly, setFreeOnly] = useState(false);
  const [fixedOnly, setFixedOnly] = useState(false);
  const geo = useGeolocation();
  const [court, setCourt] = useState<Court | null>(null);
  const [day, setDay] = useState(1);
  const [time, setTime] = useState('19:00');
  const [hours, setHours] = useState(2);
  const [courtsBooked, setCourtsBooked] = useState(1);
  const [capacity, setCapacity] = useState(6);
  const [format, setFormat] = useState<Format>('rotation');
  const [lv, setLv] = useState<[number, number]>([2.5, 3.5]);
  const [anyLevel, setAnyLevel] = useState(false);
  const [beginner, setBeginner] = useState(true);
  const [fee, setFee] = useState(0);
  const [cancelHours, setCancelHours] = useState(6);
  const [recur, setRecur] = useState(false);
  const [title, setTitle] = useState('');
  const [community, setCommunity] = useState('');
  const [note, setNote] = useState('');
  const [profileOpen, setProfileOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMsg | null>(null);

  const pick = (c: Court) => {
    setCourt(c);
    const n = 1;
    setCourtsBooked(n);
    setCapacity(n * 4 + 2);
    setFee(c.fee === 'free' ? 0 : 700);
  };

  // 從固定球敘「開成線上團」過來的會帶 ?court=
  useEffect(() => {
    const id = Number(params.get('court'));
    if (!courts || !id || court) return;
    const c = courts.find((x) => x.id === id && !x.status);
    if (c) {
      pick(c);
      setRecur(true);
      setStep(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courts]);

  const fixedIds = useMemo(() => new Set(courts ? getFixedSessions(courts).map((f) => f.courtId) : []), [courts]);
  const cities = useMemo(() => {
    const n = new Map<string, number>();
    for (const c of courts ?? []) if (!c.status) n.set(c.location.city, (n.get(c.location.city) ?? 0) + 1);
    return ['全部', ...[...n.entries()].sort((a, b) => b[1] - a[1]).map(([c]) => c)];
  }, [courts]);

  // 關鍵字、縣市、室內外、免費、固定球敘可以疊加；定位後改依距離排序
  const list = useMemo(() => {
    const kw = q.trim();
    const out = (courts ?? []).filter((c) => {
      if (c.status) return false;
      if (kw && !`${c.name}${c.location.city}${c.location.district ?? ''}${c.location.address}`.includes(kw)) return false;
      if (city !== '全部' && c.location.city !== city) return false;
      if (types.size && !types.has(c.type)) return false;
      if (freeOnly && c.fee !== 'free') return false;
      if (fixedOnly && !fixedIds.has(c.id)) return false;
      return true;
    });
    const loc = geo.location;
    if (!loc) return out.map((c) => ({ c, km: null as number | null }));
    return out
      .map((c) => ({ c, km: distanceKm(loc.lat, loc.lng, c.location.lat, c.location.lng) }))
      .sort((a, b) => (a.km ?? 0) - (b.km ?? 0));
  }, [courts, q, city, types, freeOnly, fixedOnly, fixedIds, geo.location]);

  const toggleType = (t: Court['type']) =>
    setTypes((prev) => {
      const n = new Set(prev);
      if (n.has(t)) n.delete(t);
      else n.add(t);
      return n;
    });
  const chip = (on: boolean) =>
    `h-11 flex-none whitespace-nowrap rounded-full px-5 font-bold ${on ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`;

  const startsAt = useMemo(() => {
    const [hh, mm] = time.split(':').map(Number);
    return taipeiDayStart(day) + (hh * 60 + mm) * 60000;
  }, [day, time]);
  const t = tp(startsAt);
  const defaultTitle = court ? `${court.name.replace(/^(台北市|新北市|臺北市|台中市|臺中市|高雄市|台南市|臺南市|桃園市)/, '')} ${weekdayName(t.wd)}約打` : '';

  const canNext = step === 0 ? !!court : step === 1 ? startsAt > Date.now() + 15 * 60000 : true;

  const publish = async (profile?: Profile) => {
    if (!court) return;
    setBusy(true);
    setError(null);
    try {
      if (profile) await ensurePlayer(profile);
      const r = await createGame({
        courtId: court.id,
        title: (title.trim() || defaultTitle).slice(0, 40),
        startsAt,
        durationMin: hours * 60,
        courtsBooked,
        capacity,
        minPlayers: Math.min(4, capacity),
        levelMin: anyLevel ? null : lv[0],
        levelMax: anyLevel ? null : lv[1],
        format,
        scoring: 'side_out_11',
        feeTotal: fee,
        beginner,
        cancelHours,
        communityUrl: community.trim() || null,
        note: note.trim() || null,
        recurWeekly: recur,
      });
      navigate(`/play/?g=${r.game.id}&created`, { replace: true });
    } catch (e) {
      const msg = e instanceof Error ? e.message : '開團失敗';
      if (profileOpen) setError(msg);
      else setToast({ title: '沒有開成功', sub: msg });
    } finally {
      setBusy(false);
    }
  };

  const next = () => {
    if (!canNext) return;
    if (step < 3) {
      setStep(step + 1);
      window.scrollTo({ top: 0 });
      return;
    }
    if (getCachedMe()) publish();
    else setProfileOpen(true);
  };

  const pct = (v: number) => ((v - 2) / 3) * 100;

  return (
    <div className="min-h-screen bg-white pb-32">
      <div className="container mx-auto max-w-3xl px-4 pt-6 md:pt-10">
        <div className="mb-3 flex items-center gap-3">
          {step === 0 ? (
            <Link to="/play/" className="inline-flex h-11 items-center rounded-full bg-neutral-100 px-5 font-bold hover:bg-ball">大廳</Link>
          ) : (
            <button type="button" onClick={() => setStep(step - 1)} className="inline-flex h-11 items-center rounded-full bg-neutral-100 px-5 font-bold hover:bg-ball">上一步</button>
          )}
          <h1 className="flex-1 text-[17px] font-bold">開一團</h1>
          <span className="font-round tabular-nums text-[15px] text-neutral-600">{step + 1} / 4</span>
        </div>
        <div className="mb-8 flex items-center gap-2" aria-hidden>
          {[0, 1, 2, 3].map((i) => <i key={i} className={`h-6 w-6 rounded-full border-[3px] border-ink ${i <= step ? 'bg-ball' : 'bg-white'}`} />)}
        </div>

        {step === 0 && (
          <section>
            <h2 className="font-round text-[34px] leading-tight md:text-[48px]">在哪座球場？</h2>
            <p className="mb-6 mt-2 text-[17px] leading-relaxed">只能選站上收錄的球場。面數、室內外、網子類型會自動帶入。找不到？<Link to="/contact/" className="font-bold text-deck underline">告訴我們新增</Link></p>
            <label className="mb-3 flex h-14 items-center gap-2 rounded-full border-[3px] border-ink bg-white px-5">
              <span aria-hidden className="text-neutral-600">⌕</span>
              <span className="sr-only">搜尋球場</span>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜尋球場、行政區或地址，例如：北投、大安" className="h-full flex-1 bg-transparent text-base outline-none" />
            </label>
            <div className="-mx-4 mb-2 flex gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none]" role="group" aria-label="篩選球場">
              <button type="button" aria-pressed={!!geo.location} onClick={() => geo.locate()} className={chip(!!geo.location)}>
                {geo.isLocating ? '定位中…' : geo.location ? '依距離排序' : '附近'}
              </button>
              {(['indoor', 'outdoor', 'covered'] as const).map((t) => (
                <button key={t} type="button" aria-pressed={types.has(t)} onClick={() => toggleType(t)} className={chip(types.has(t))}>{TYPE[t]}</button>
              ))}
              <button type="button" aria-pressed={freeOnly} onClick={() => setFreeOnly(!freeOnly)} className={chip(freeOnly)}>免費</button>
              <button type="button" aria-pressed={fixedOnly} onClick={() => setFixedOnly(!fixedOnly)} className={chip(fixedOnly)}>有固定球敘</button>
            </div>
            <div className="-mx-4 mb-3 flex gap-1.5 overflow-x-auto px-4 pb-1 [scrollbar-width:none]" role="group" aria-label="縣市">
              {cities.map((c) => (
                <button key={c} type="button" aria-pressed={city === c} onClick={() => setCity(c)}
                  className={`h-11 flex-none whitespace-nowrap rounded-full px-5 font-bold ${city === c ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}>
                  {c === '全部' ? '全部縣市' : c}
                </button>
              ))}
            </div>
            {geo.error && <p className="mb-2 text-[15px] text-ink">{geo.error}，改用上面的縣市篩選也可以。</p>}
            {courts && <p className="mb-2 text-[15px] text-neutral-600">符合 {list.length} 座</p>}
            <div className="border-t-[3px] border-ink">
              {courts === null && <div className="h-[60vh] animate-pulse rounded-full bg-white" />}
              {list.map(({ c, km }) => (
                <button key={c.id} type="button" onClick={() => pick(c)} aria-pressed={court?.id === c.id}
                  className={`flex min-h-[76px] items-center gap-4 border-b border-neutral-300 px-3 py-3 text-left ${court?.id === c.id ? 'bg-ball' : 'hover:bg-kitchen-light'}`}>
                  <span className={`grid h-12 w-12 flex-none place-items-center text-[15px] font-bold text-white ${c.type === 'indoor' ? 'bg-ink' : c.type === 'covered' ? 'bg-rally-dark' : 'bg-turf'}`} title={isCourtsCountUnknown(c.courts_count) ? COURTS_COUNT_UNKNOWN : undefined}>{isCourtsCountUnknown(c.courts_count) ? '?' : `${c.courts_count}面`}</span>
                  <span className="min-w-0 flex-1">
                    <b className="block text-[17px] leading-snug">{c.name}</b>
                    <small className="text-[15px] text-neutral-600">{c.location.city}{c.location.district ?? ''}，{TYPE[c.type]}，{c.fee === 'free' ? '免費' : '收費'}{needsNet(c.net_type) ? '，要帶網' : ''}{fixedIds.has(c.id) ? '，有固定球敘' : ''}</small>
                  </span>
                  {km !== null && <span className="flex-none font-round tabular-nums text-[15px] font-bold text-deck">{km < 10 ? km.toFixed(1) : Math.round(km)} 公里</span>}
                </button>
              ))}
              {courts && !list.length && (
                <div className="rounded-full bg-white p-4 text-[15px] text-neutral-600">
                  沒有符合條件的球場。
                  <button type="button" className="ml-1 font-bold font-bold text-deck underline" onClick={() => { setQ(''); setCity('全部'); setTypes(new Set()); setFreeOnly(false); setFixedOnly(false); }}>清除篩選</button>
                </div>
              )}
            </div>
          </section>
        )}

        {step === 1 && (
          <section>
            <h2 className="font-round text-[34px] leading-tight md:text-[48px]">什麼時候打？</h2>
            <p className="mb-6 mt-2 text-[17px] leading-relaxed">{court?.name}</p>
            <div className="-mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
              {Array.from({ length: 14 }, (_, i) => {
                const d = tp(taipeiDayStart(i));
                return (
                  <button key={i} type="button" aria-pressed={day === i} onClick={() => setDay(i)}
                    className={`grid w-[64px] flex-none justify-items-center py-3 ${day === i ? 'bg-ball' : 'bg-deck text-white'}`}>
                    <small className="text-[15px]">{i === 0 ? '今天' : i === 1 ? '明天' : weekdayName(d.wd)}</small>
                    <b className="font-round tabular-nums text-[28px] leading-tight">{d.d}</b>
                  </button>
                );
              })}
            </div>
            <div className="mb-3 grid grid-cols-4 gap-1.5">
              {TIMES.map(([v, tag]) => (
                <button key={v} type="button" aria-pressed={time === v} onClick={() => setTime(v)}
                  className={`h-16 font-round text-xl tabular-nums ${time === v ? 'bg-ball' : 'bg-neutral-100 hover:bg-kitchen-light'}`}>
                  {v}<span className="block font-sans text-[15px] font-medium">{tag || ' '}</span>
                </button>
              ))}
            </div>
            <label className="mb-5 flex items-center gap-2 text-[15px] text-neutral-600">
              其他時間
              <input type="time" value={time} step={900} onChange={(e) => e.target.value && setTime(e.target.value)} className="rounded-full border border-neutral-300 bg-white px-2 py-1 font-round tabular-nums text-base" />
            </label>
            <p className="mb-1.5 font-round text-xl">打多久</p>
            <div className="flex gap-1.5">
              {[1.5, 2, 3].map((h) => (
                <button key={h} type="button" aria-pressed={hours === h} onClick={() => setHours(h)}
                  className={`h-12 rounded-full px-4 text-[17px] font-bold ${hours === h ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}>{h} 小時</button>
              ))}
            </div>
            {!canNext && <p className="mt-3 text-[15px] text-rally-dark">開打時間至少要在 15 分鐘之後，請換一個時間。</p>}
          </section>
        )}

        {step === 2 && court && (
          <section>
            <h2 className="font-round text-[34px] leading-tight md:text-[48px]">幾面場、幾個人？</h2>
            <p className="mb-6 mt-2 text-[17px] leading-relaxed">人數上限預設「面數 × 4 ＋ 2」，多出來的人在休息區輪替。額滿後自動轉候補。</p>
            <Stepper label="訂了幾面場" sub={isCourtsCountUnknown(court.courts_count) ? '這座球場未公告面數，請依現場實際訂場數填寫' : `這座球場共 ${court.courts_count} 面`} value={courtsBooked} min={1} max={isCourtsCountUnknown(court.courts_count) ? 12 : Math.max(1, Math.min(court.courts_count, 12))}
              onChange={(v) => { setCourtsBooked(v); setCapacity(v * 4 + 2); }} />
            <Stepper label="人數上限" sub="包含你自己" value={capacity} min={2} max={courtsBooked * 8} onChange={setCapacity} />
            <p className="mb-2 mt-5 font-round text-xl">賽制</p>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(FORMAT_LABEL) as Format[]).map((k) => (
                <button key={k} type="button" aria-pressed={format === k} onClick={() => setFormat(k)}
                  className={`p-4 text-left ${format === k ? 'bg-ball' : 'bg-neutral-100 hover:bg-kitchen-light'}`}>
                  <FormatPic kind={k} />
                  <b className="block text-[17px]">{FORMAT_LABEL[k].name}</b>
                  <small className="text-[15px] leading-snug text-neutral-600">{FORMAT_LABEL[k].desc}</small>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === 3 && court && (
          <section>
            <h2 className="font-round text-[34px] leading-tight md:text-[48px]">程度和費用</h2>
            <p className="mb-6 mt-2 text-[17px] leading-relaxed">程度只用來幫大家配對，不做排名。</p>
            <div className={anyLevel ? 'opacity-40' : ''}>
              <div className="relative mx-1 h-11">
                <div className="absolute inset-x-0 top-[18px] h-[5px] bg-neutral-300" />
                <div className="absolute top-[14px] h-4 rounded-full border-[3px] border-neutral-900" style={{ left: `${pct(lv[0])}%`, width: `${pct(lv[1]) - pct(lv[0])}%` }} />
                {[0, 1].map((i) => (
                  <input key={i} type="range" min={2} max={5} step={0.5} value={lv[i]} disabled={anyLevel} aria-label={i === 0 ? '最低程度' : '最高程度'}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setLv(i === 0 ? [Math.min(v, lv[1]), lv[1]] : [lv[0], Math.max(v, lv[0])]);
                    }}
                    className="play-range pointer-events-none absolute -inset-x-1 top-2.5 h-6 w-[calc(100%+8px)] appearance-none bg-transparent" />
                ))}
              </div>
              <div className="mx-0.5 mb-2 flex justify-between font-round tabular-nums text-[15px] text-neutral-600">{['2.0', '2.5', '3.0', '3.5', '4.0', '4.5', '5.0'].map((x) => <span key={x}>{x}</span>)}</div>
              <p className="mb-3 text-[17px]"><b className="font-round tabular-nums text-lg">{lv[0].toFixed(1)} 到 {lv[1].toFixed(1)}</b>，{levelDesc(lv[0])}</p>
            </div>
            <label className="mb-4 flex items-center gap-2 text-[15px] text-ink"><input type="checkbox" checked={anyLevel} onChange={(e) => setAnyLevel(e.target.checked)} className="h-6 w-6 accent-ink" />程度不限</label>

            {[
              { v: beginner, set: setBeginner, t: '新手友善', s: '會出現在新手篩選裡，提醒大家放慢節奏' },
              { v: recur, set: setRecur, t: '每週固定團', s: '這一場開打後，自動開好下週同一時間' },
            ].map((o) => (
              <button key={o.t} type="button" aria-pressed={o.v} onClick={() => o.set(!o.v)} className="flex w-full items-center justify-between gap-4 border-b border-neutral-300 py-4 text-left">
                <span><b className="block text-[17px]">{o.t}</b><small className="text-[15px] text-neutral-600">{o.s}</small></span>
                <span aria-hidden className={`relative h-7 w-12 flex-none rounded-full border-[3px] border-ink ${o.v ? 'bg-ball' : 'bg-white'}`}><span className={`absolute top-[2px] h-[18px] w-[18px] rounded-full bg-ink transition-[left] ${o.v ? 'left-[22px]' : 'left-[2px]'}`} /></span>
              </button>
            ))}

            <Stepper label="場租總額" sub={fee ? `滿額時每人約 $${Math.ceil(fee / capacity)}，現場付給你` : '免費場地'} value={fee} min={0} max={20000} step={100} onChange={setFee} format={(v) => (v ? `$${v}` : '免費')} />

            <p className="mb-1.5 mt-4 font-round text-xl">取消截止（開打前）</p>
            <div className="mb-5 flex gap-1.5">
              {[2, 6, 12, 24].map((h) => (
                <button key={h} type="button" aria-pressed={cancelHours === h} onClick={() => setCancelHours(h)}
                  className={`h-12 rounded-full px-3.5 text-[17px] font-bold ${cancelHours === h ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}>{h} 小時</button>
              ))}
            </div>

            <label className="mb-1.5 block font-bold" htmlFor="play-title">團名</label>
            <input id="play-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={40} placeholder={defaultTitle} className="mb-3 h-12 w-full rounded-full border-2 border-ink bg-white px-4 text-base outline-none focus:border-ink" />
            <label className="mb-1.5 block font-bold" htmlFor="play-community">你的 LINE 社群連結（選填）</label>
            <input id="play-community" value={community} onChange={(e) => setCommunity(e.target.value)} inputMode="url" placeholder="https://line.me/ti/g2/…" className="mb-3 h-12 w-full rounded-full border-2 border-ink bg-white px-4 text-base outline-none focus:border-ink" />
            <label className="mb-1.5 block font-bold" htmlFor="play-note">備註（選填）</label>
            <textarea id="play-note" value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} rows={3} placeholder="例如：自備球拍、場地在 B1、會帶兩顆室內球" className="w-full rounded-[20px] border-2 border-ink bg-white px-5 py-3 text-base outline-none focus:border-ink" />
          </section>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t-[3px] border-ink bg-white px-4 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3">
        <div className="mx-auto max-w-3xl">
          <button type="button" onClick={next} disabled={!canNext || busy}
            className={`h-[52px] w-full rounded-full text-base font-bold transition ${canNext ? 'bg-ball text-ink hover:bg-ball-dark' : 'bg-neutral-200 text-neutral-600'}`}>
            {busy ? '開團中…' : step === 3 ? '發布，開始揪人' : step === 0 && !court ? '先選一座球場' : '下一步'}
          </button>
        </div>
      </div>

      <ProfileSheet open={profileOpen} onClose={() => setProfileOpen(false)} title="最後一步：你的球友名片" confirmLabel="發布這一團" busy={busy} error={error} onConfirm={(p) => publish(p)} />
      <Toast msg={toast} onDone={() => setToast(null)} />
    </div>
  );
}
