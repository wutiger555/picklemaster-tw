import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import GameCard from '../../components/play/GameCard';
import PaddleAvatar from '../../components/play/PaddleAvatar';
import { useCourts } from '../../components/play/useCourts';
import SessionCard, { DayAxis } from '../../components/play/SessionCard';
import PageHero from '../../components/layout/PageHero';
import ProfileSheet, { type Profile } from '../../components/play/ProfileSheet';
import { Toast, type ToastMsg } from '../../components/play/Sheet';
import { dayLabel, dayOffset, taipeiDayStart, tp, weekdayName } from '../../components/play/playFormat';
import { getFixedSessions, taipeiDate, upcomingOccurrences, type Occurrence } from '../../utils/fixedSessions';
import { ensurePlayer, fetchMe, getCachedMe, getToken, listGames, listInterests, setInterest, type GameSummary } from '../../utils/playApi';

const ikey = (courtId: number, date: string) => `${courtId}|${date}`;

type Filter = 'beginner' | 'indoor' | 'free' | 'almost';
const FILTERS: { key: Filter; label: string }[] = [
  { key: 'beginner', label: '新手友善' },
  { key: 'indoor', label: '室內' },
  { key: 'free', label: '免費場' },
  { key: 'almost', label: '快滿了' },
];

const H2 = 'font-round text-[36px] leading-[1.1] md:text-[56px]';
const BTN = 'inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck';
/** 一天先列幾場 */
const FIRST = 8;

export default function PlayLobby() {
  const courts = useCourts();
  const me = getCachedMe();
  const [games, setGames] = useState<GameSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [day, setDay] = useState(0);
  const [filters, setFilters] = useState<Set<Filter>>(new Set());
  const [city, setCity] = useState<string>('全部');
  const [now, setNow] = useState(Date.now());
  const [interests, setInterests] = useState<Map<string, { count: number; mine: boolean }>>(new Map());
  const [pending, setPending] = useState<Occurrence | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);
  const [sheetError, setSheetError] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMsg | null>(null);
  const [all, setAll] = useState(false);
  const [myUpcoming, setMyUpcoming] = useState(0);

  // 有球友身分的話，「我的團」按鈕上顯示即將開打的團數
  useEffect(() => {
    if (!getToken()) return;
    fetchMe().then((r) => setMyUpcoming(r.games.filter((g) => g.startsAt > Date.now()).length)).catch(() => undefined);
  }, []);

  // 「進行中／幾點開始」每分鐘更新一次
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    listInterests(taipeiDate(Date.now()), taipeiDate(Date.now() + 6 * 86400_000))
      .then((list) => setInterests(new Map(list.map((i) => [ikey(i.courtId, i.date), { count: i.count, mine: i.mine }]))))
      .catch(() => undefined); // 讀不到就當作 0，不影響看球敘
  }, []);

  useEffect(() => {
    let alive = true;
    listGames({ days: 14 })
      .then((g) => alive && setGames(g))
      .catch((e: Error) => {
        if (!alive) return;
        setGames([]);
        setError(e.message);
      });
    return () => {
      alive = false;
    };
  }, []);

  const courtById = useMemo(() => new Map((courts ?? []).map((c) => [c.id, c])), [courts]);
  const fixed = useMemo(() => (courts ? getFixedSessions(courts) : []), [courts]);

  const cities = useMemo(() => {
    const count = new Map<string, number>();
    for (const g of games ?? []) if (g.court.city) count.set(g.court.city, (count.get(g.court.city) ?? 0) + 1);
    for (const f of fixed) count.set(f.city, (count.get(f.city) ?? 0) + 1);
    return ['全部', ...[...count.entries()].sort((a, b) => b[1] - a[1]).map(([c]) => c)];
  }, [games, fixed]);

  const days = Array.from({ length: 7 }, (_, i) => {
    const start = taipeiDayStart(i);
    const t = tp(start);
    return { i, label: i === 0 ? '今天' : i === 1 ? '明天' : weekdayName(t.wd), date: t.d };
  });

  const shown = (games ?? []).filter((g) => {
    if (city !== '全部' && g.court.city !== city) return false;
    if (filters.has('beginner') && !g.beginner) return false;
    if (filters.has('indoor') && g.court.type !== 'indoor') return false;
    if (filters.has('free') && g.feeTotal > 0) return false;
    if (filters.has('almost') && (g.capacity - (g.confirmedCount ?? 0) > 2 || g.capacity - (g.confirmedCount ?? 0) <= 0)) return false;
    return true;
  });

  const occurrences = useMemo(() => upcomingOccurrences(fixed, now, 7), [fixed, now]);
  const occShown = occurrences.filter((o) => (city === '全部' || o.session.city === city) && dayOffset(o.startsAt, now) === day);
  const toggleInterest = useCallback(async (o: Occurrence, profile?: Profile) => {
    const k = ikey(o.session.courtId, o.date);
    const cur = interests.get(k) ?? { count: 0, mine: false };
    setBusyKey(k);
    setSheetError(null);
    try {
      if (profile) await ensurePlayer(profile);
      const r = await setInterest(o.session.courtId, o.date, !cur.mine);
      setInterests((prev) => new Map(prev).set(k, { count: r.count, mine: r.mine }));
      setPending(null);
      if (r.mine) setToast({ title: '已標記「我會去」', sub: `${dayLabel(o.startsAt)} ${o.session.courtName}，到場直接找主辦就好` });
    } catch (e) {
      const msg = e instanceof Error ? e.message : '沒有成功';
      if (profile) setSheetError(msg);
      else setToast({ title: '沒有成功', sub: msg });
    } finally {
      setBusyKey(null);
    }
  }, [interests]);

  const onInterest = (o: Occurrence) => (getCachedMe() ? toggleInterest(o) : setPending(o));

  const toggle = (k: Filter) =>
    setFilters((prev) => {
      const n = new Set(prev);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });

  const cityPicker = (id: string) => (
    <>
      <label className="sr-only" htmlFor={id}>
        縣市
      </label>
      <select id={id} value={city} onChange={(e) => setCity(e.target.value)} className="h-12 rounded-full border-2 border-ink bg-white px-5 text-[17px] font-bold">
        {cities.map((c) => (
          <option key={c} value={c}>
            {c === '全部' ? '全部縣市' : c}
          </option>
        ))}
      </select>
    </>
  );

  const gamesSection = (
    <section key="games" aria-labelledby="play-open">
      <h2 id="play-open" className={H2}>
        網站上能報名的團
      </h2>
      {games === null ? (
        <div className="mt-6 min-h-[30vh]" aria-busy="true" />
      ) : error ? (
        <p className="mt-5 max-w-[36em] text-[17px] leading-relaxed">現在讀不到報名資料（{error}），等一下再試。固定球敘不受影響，直接到場或聯絡主辦就好。</p>
      ) : !games.length ? (
        <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-4">
          <p className="max-w-[30em] text-[17px] leading-relaxed">現在還沒有。你平常就在揪球的話，把它開在這裡，大家點連結就能報名。</p>
          <Link to="/play/?new" className={BTN}>
            開第一團
          </Link>
        </div>
      ) : (
        <>
          <div className="mb-6 mt-5 flex flex-wrap gap-2" role="group" aria-label="篩選">
            {FILTERS.map((f) => (
              <button key={f.key} type="button" aria-pressed={filters.has(f.key)} onClick={() => toggle(f.key)} className={`h-12 rounded-full px-5 text-[17px] font-bold ${filters.has(f.key) ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}>
                {f.label}
              </button>
            ))}
            {cityPicker('play-city-games')}
          </div>
          {shown.length ? (
            <div className="grid gap-x-10 border-t-[3px] border-ink md:grid-cols-2">
              {shown.map((g) => (
                <GameCard key={g.id} g={g} />
              ))}
            </div>
          ) : (
            <p className="text-[17px]">
              這個條件下還沒有團，
              <Link to="/play/?new" className="font-bold text-deck underline decoration-2 underline-offset-4">
                自己開一團
              </Link>
              也可以。
            </p>
          )}
        </>
      )}
    </section>
  );

  const today = tp(now);
  const sessionsSection = (
    <section key="sessions" aria-labelledby="play-fixed">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div>
          <h2 id="play-fixed" className={H2}>
            這週固定有人打
          </h2>
          <p className="mt-3 max-w-[34em] text-[17px] leading-relaxed">各地球場公告的球敘，我們逐筆查過。直接到場就能加入，按「我會去」讓別人知道有伴。</p>
        </div>
        {cityPicker('play-city')}
      </div>
      <div className="mt-6 grid grid-cols-7 gap-1" role="group" aria-label="哪一天">
        {days.map((d) => {
          const n = occurrences.filter((o) => dayOffset(o.startsAt, now) === d.i && (city === '全部' || o.session.city === city)).length;
          const on = day === d.i;
          return (
            <button key={d.i} type="button" aria-pressed={on} aria-label={`${d.label} ${d.date} 日，${n} 場`} onClick={() => setDay(d.i)} className={`py-3 text-center md:py-4 ${on ? 'bg-ball' : 'bg-deck text-white hover:bg-deck-dark'}`}>
              <span className="block text-[15px] font-bold">{d.label}</span>
              <span className="block font-round text-[28px] leading-tight tabular-nums md:text-[44px]">{d.date}</span>
              <span className="block text-[15px]">{n} 場</span>
            </button>
          );
        })}
      </div>
      {courts === null ? (
        <div className="min-h-[60vh]" aria-busy="true" />
      ) : !occShown.length ? (
        <p className="mt-6 text-[17px]">這天沒有固定球敘，換一天或換個縣市看看。</p>
      ) : (
        <div className="mt-8">
          <DayAxis now={day === 0 ? today.hh + today.mm / 60 : undefined} />
          {occShown.slice(0, all ? undefined : FIRST).map((o) => {
            const k = ikey(o.session.courtId, o.date);
            const i = interests.get(k);
            return <SessionCard key={k} o={o} now={now} count={i?.count ?? 0} mine={!!i?.mine} busy={busyKey === k} onToggle={() => onInterest(o)} canHost={courtById.has(o.session.courtId)} />;
          })}
          {!all && occShown.length > FIRST && (
            <button type="button" onClick={() => setAll(true)} className={`${BTN} mt-6`}>
              再看 {occShown.length - FIRST} 場
            </button>
          )}
        </div>
      )}
    </section>
  );

  return (
    <div className="bg-white">
      <PageHero title="揪團約打" lead="挑一團、取個暱稱就能報名，不用註冊。額滿會排候補，有人取消就自動補上。">
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/play/?new" className="inline-flex h-12 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white">
            開一團
          </Link>
          <Link to="/play/?me" className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-[17px] font-bold text-ink hover:bg-ball">
            {me && <PaddleAvatar name={me.nickname} seed={me.avatarSeed} size={22} />}
            我的團
            {myUpcoming > 0 && (
              <span className="grid h-7 min-w-7 place-items-center rounded-full bg-ink px-2 text-white" aria-label={`${myUpcoming} 團即將開打`}>
                {myUpcoming}
              </span>
            )}
          </Link>
        </div>
      </PageHero>

      <div className="container mx-auto max-w-6xl space-y-20 px-4 pb-24 pt-12 md:pt-16">
        {games && games.length === 0 ? [sessionsSection, gamesSection] : [gamesSection, sessionsSection]}
      </div>

      <ProfileSheet
        open={!!pending}
        onClose={() => setPending(null)}
        title="標記「我會去」"
        confirmLabel="我會去"
        note="只會顯示「幾位球友說會去」，不會列出你的暱稱。"
        busy={!!busyKey}
        error={sheetError}
        onConfirm={(p) => pending && toggleInterest(pending, p)}
      />
      <Toast msg={toast} onDone={() => setToast(null)} />
    </div>
  );
}
