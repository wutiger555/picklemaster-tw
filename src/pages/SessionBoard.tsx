// 每週球敘時刻表：/courts/sessions
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Court, CourtsData } from '../types';
import HeroStats from '../components/layout/HeroStats';
import PageHero from '../components/layout/PageHero';
import QaList from '../components/common/QaList';
import SEOHead from '../components/common/SEOHead';
import { AXIS, DAY_NAMES, DAY_ORDER, sessionBoard, timeTexts, type BoardRow } from '../utils/sessionBoard';
import { courtSlug } from '../utils/slugify';

const H2 = 'font-round text-[32px] leading-tight md:text-5xl';
const HOURS = [6, 9, 12, 15, 18, 21];
const pct = (m: number) => `${((Math.max(AXIS.start, Math.min(AXIS.end, m)) - AXIS.start) / (AXIS.end - AXIS.start)) * 100}%`;

/** 台北現在是星期幾、幾分 */
const taipeiNow = () => {
  const d = new Date(Date.now() + 8 * 3600_000);
  return { day: d.getUTCDay(), minute: d.getUTCHours() * 60 + d.getUTCMinutes() };
};

const SessionBoard = () => {
  const [courts, setCourts] = useState<Court[] | null>(null);
  const [now] = useState(taipeiNow);
  const [day, setDay] = useState(now.day);
  const [city, setCity] = useState('');

  useEffect(() => {
    fetch('/data/courts.json')
      .then((res) => res.json())
      .then((data: CourtsData) => setCourts(data.courts))
      .catch(() => setCourts([]));
  }, []);

  const view = useMemo(() => (courts?.length ? sessionBoard(courts) : null), [courts]);
  const inCity = (d: number) => view?.days[d].filter((r) => !city || r.city === city) ?? [];
  const isToday = day === now.day;
  const ended = (r: BoardRow) => isToday && r.times.every((t) => t.end <= now.minute);
  // 今天已經結束的排到最後
  const rows = [...inCity(day)].sort((a, b) => Number(ended(a)) - Number(ended(b)));
  const max = Math.max(1, ...DAY_ORDER.map((d) => inCity(d).length));

  return (
    <div className="bg-white">
      <SEOHead page="courts" customTitle={view?.title ?? '匹克球球敘時間表 2027'} customDescription={view?.description} />
      <PageHero title="今天哪裡有球敘" keep="球敘" lead={view?.lead}>
        {view && (
          <HeroStats
            items={[
              { n: view.days[now.day].length, label: `個在今天（${DAY_NAMES[now.day]}）` },
              { n: view.weekend, label: '個在週末' },
              { n: view.free, label: '個不用錢' },
            ]}
          />
        )}
      </PageHero>

      <div className="container mx-auto max-w-6xl space-y-16 px-4 py-10 md:space-y-20 md:py-16">
        {courts === null ? (
          <p className="py-16 text-lg font-bold">球敘載入中</p>
        ) : !view ? (
          <p className="py-16 text-lg">球場資料沒有載入，重新整理再試一次。</p>
        ) : (
          <>
            <section>
              <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="縣市" className="h-12 rounded-full border-2 border-ink bg-white pl-5 pr-3 text-[17px] font-bold">
                <option value="">全台灣</option>
                {view.cities.map((c) => (
                  <option key={c.city} value={c.city}>
                    {c.city}（{c.n}）
                  </option>
                ))}
              </select>

              <div className="mt-6 grid grid-cols-7 items-end gap-1" role="group" aria-label="星期">
                {DAY_ORDER.map((d) => {
                  const n = inCity(d).length;
                  const on = d === day;
                  return (
                    <button key={d} type="button" aria-pressed={on} aria-label={`${DAY_NAMES[d]}，${n} 個球敘`} onClick={() => setDay(d)} className="group flex h-[170px] flex-col justify-end text-center">
                      <span className="font-round text-2xl leading-tight tabular-nums md:text-3xl">{n}</span>
                      <span className={`block w-full border-[3px] border-ink ${on ? 'bg-ball' : 'bg-kitchen group-hover:bg-kitchen-light'}`} style={{ height: `${Math.max(4, (n / max) * 55)}%` }} />
                      <span className={`mt-2 text-[15px] font-bold md:text-[17px] ${on ? 'underline decoration-[3px] underline-offset-4' : ''}`}>{d === now.day ? '今天' : DAY_NAMES[d]}</span>
                    </button>
                  );
                })}
              </div>

              <h2 className={`${H2} mt-12`} aria-live="polite">
                {DAY_NAMES[day]}有 {rows.length} 個球敘
              </h2>
              <div className="mt-5 hidden grid-cols-[1.1fr_1.6fr_230px] gap-x-6 border-b-[3px] border-ink pb-1 text-[15px] md:grid">
                <span>地點</span>
                <span className="relative block h-6" aria-hidden="true">
                  {HOURS.map((h) => (
                    <span key={h} className={`absolute tabular-nums ${h > 6 ? '-translate-x-1/2' : ''}`} style={{ left: pct(h * 60) }}>
                      {h} 時
                    </span>
                  ))}
                </span>
                <span>時間和每人費用</span>
              </div>
              <ul className="mt-5 border-t-[3px] border-ink md:mt-0 md:border-0">
                {rows.map((r) => {
                  const over = ended(r);
                  const live = isToday && r.times.some((t) => t.start <= now.minute && t.end > now.minute);
                  return (
                    <li key={r.courtId} className="grid items-center gap-x-6 gap-y-1.5 border-b border-neutral-300 py-4 md:grid-cols-[1.1fr_1.6fr_230px]">
                      <div>
                        <Link to={`/courts/${courtSlug(r.courtId)}`} className="text-[17px] font-bold decoration-2 underline-offset-4 hover:underline">
                          {r.name}
                        </Link>
                        <p className="text-[15px] text-neutral-600">
                          {r.city}
                          {r.district}
                        </p>
                      </div>
                      <div className="relative h-7" aria-hidden="true">
                        {HOURS.map((h) => (
                          <span key={h} className="absolute inset-y-0 w-px bg-neutral-200" style={{ left: pct(h * 60) }} />
                        ))}
                        {r.times.map((t) => (
                          <span
                            key={`${t.start}-${t.end}`}
                            className={`absolute inset-y-1 rounded-[4px] ring-2 ring-white ${over ? 'bg-neutral-300' : 'bg-deck'}`}
                            style={{ left: pct(t.start), width: `calc(${pct(t.end)} - ${pct(t.start)})` }}
                          />
                        ))}
                      </div>
                      <div className="text-[17px]">
                        <p className="flex flex-wrap gap-x-3 font-bold tabular-nums">
                          {timeTexts(r).map((t) => (
                            <span key={t} className="whitespace-nowrap">
                              {t}
                            </span>
                          ))}
                        </p>
                        <p className="text-[15px]">
                          {r.fee ?? '費用沒有公告'}
                          {live && <span className="ml-2 inline-block rounded-full bg-ball px-2 font-bold">球敘時間中</span>}
                          {over && <span className="ml-2 text-neutral-600">今天已結束</span>}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {rows.length === 0 && (
                <p className="py-8 text-lg">
                  {city}在{DAY_NAMES[day]}沒有固定球敘，換一天看看，或自己開一團。
                </p>
              )}
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-600">
                {view.checked}遇到連假、學校活動或下雨可能停辦，出發前點進球場頁問一下主辦的人。
              </p>
            </section>

            <section className="bg-kitchen-light p-6 md:p-10">
              <h2 className={H2}>時間都對不上？</h2>
              <p className="mt-3 max-w-[36em] text-[17px] leading-relaxed">自己開一團，選好球場和時間，把連結丟到群組，大家點一下就能報名。</p>
              <Link to="/play" className="mt-5 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
                去揪團
              </Link>
            </section>

            <div className="max-w-4xl">
              <QaList title="第一次參加球敘" items={view.faqs} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default SessionBoard;
