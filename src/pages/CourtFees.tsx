// 場地費行情：/courts/fees
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Court, CourtsData } from '../types';
import HeroStats from '../components/layout/HeroStats';
import PageHero from '../components/layout/PageHero';
import QaList from '../components/common/QaList';
import SEOHead from '../components/common/SEOHead';
import { feeView, rangeText, statText, type Fee, type FeeStat } from '../data/courtPrices';
import { getCityByName } from '../utils/cityData';
import { courtSlug } from '../utils/slugify';

const H2 = 'font-round text-[32px] leading-tight md:text-5xl';
const TICKS = [0, 500, 1000, 1500];
const MAX = 1800;
const FIRST = 12;
const pct = (n: number) => `${(n / MAX) * 100}%`;
const COLOR = { pub: 'bg-rally', pri: 'bg-deck' };

/** 一條：從離峰價畫到尖峰價；單一價畫成一個點 */
const Range = ({ fee }: { fee: Fee }) => {
  const a = fee.lo ?? fee.hi ?? 0;
  const b = fee.hi ?? fee.lo ?? 0;
  const color = fee.isPublic ? COLOR.pub : COLOR.pri;
  return (
    <div className="relative mx-1.5 h-6" aria-hidden="true">
      {TICKS.map((t) => (
        <span key={t} className="absolute inset-y-0 w-px bg-neutral-200" style={{ left: pct(t) }} />
      ))}
      <span className={`absolute top-1/2 h-1 -translate-y-1/2 ${color}`} style={{ left: pct(a), width: pct(b - a) }} />
      {[...new Set([a, b])].map((n) => (
        <span key={n} className={`absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-white ${color}`} style={{ left: pct(n) }} />
      ))}
    </div>
  );
};

const Stepper = ({ label, value, unit, min, max, onChange }: { label: string; value: number; unit: string; min: number; max: number; onChange: (n: number) => void }) => (
  <div>
    <p className="text-[17px] font-bold">{label}</p>
    <div className="mt-2 flex items-center gap-3">
      <button type="button" aria-label={`${label}減一`} disabled={value <= min} onClick={() => onChange(value - 1)} className="h-12 w-12 rounded-full bg-ink text-2xl font-bold text-white hover:bg-deck disabled:opacity-30">
        −
      </button>
      <output className="min-w-[3.6em] text-center font-round text-[32px] leading-none tabular-nums" aria-live="polite">
        {value} <span className="text-xl">{unit}</span>
      </output>
      <button type="button" aria-label={`${label}加一`} disabled={value >= max} onClick={() => onChange(value + 1)} className="h-12 w-12 rounded-full bg-ink text-2xl font-bold text-white hover:bg-deck disabled:opacity-30">
        +
      </button>
    </div>
  </div>
);

const Split = ({ pub, pri }: { pub: FeeStat; pri: FeeStat }) => {
  const [people, setPeople] = useState(4);
  const [hours, setHours] = useState(2);
  const share = (s: FeeStat) => rangeText({ lo: ((s.lo ?? 0) * hours) / people, hi: ((s.hi ?? 0) * hours) / people });
  return (
    <section className="grid items-center gap-8 bg-kitchen-light p-6 md:grid-cols-[auto_1fr] md:gap-14 md:p-10">
      <div className="space-y-6">
        <h2 className={H2}>一個人要分多少</h2>
        <Stepper label="幾個人分" value={people} unit="人" min={2} max={8} onChange={setPeople} />
        <Stepper label="打多久" value={hours} unit="小時" min={1} max={4} onChange={setHours} />
      </div>
      <dl className="space-y-5" aria-live="polite">
        {[
          ['公營運動中心', pub, COLOR.pub],
          ['民營球館', pri, COLOR.pri],
        ].map(([name, s, color]) => (
          <div key={name as string}>
            <dt className="flex items-center gap-2 text-[17px] font-bold">
              <span className={`h-3.5 w-3.5 rounded-full ${color as string}`} aria-hidden="true" />
              {name as string}
            </dt>
            <dd className="mt-1 font-round text-[34px] leading-tight tabular-nums md:text-[52px]">{share(s as FeeStat)}</dd>
          </div>
        ))}
        <p className="text-[15px]">用一面場的中位價來算，每人從離峰到尖峰。</p>
      </dl>
    </section>
  );
};

const CourtFees = () => {
  const [courts, setCourts] = useState<Court[] | null>(null);
  const [city, setCity] = useState('');
  const [all, setAll] = useState(false);
  const [kind, setKind] = useState<'' | 'pub' | 'pri'>('');

  useEffect(() => {
    fetch('/data/courts.json')
      .then((res) => res.json())
      .then((data: CourtsData) => setCourts(data.courts))
      .catch(() => setCourts([]));
  }, []);

  const view = useMemo(() => (courts?.length ? feeView(courts) : null), [courts]);
  const shown = view?.fees.filter((f) => (!city || f.court.location.city === city) && (!kind || f.isPublic === (kind === 'pub'))) ?? [];

  return (
    <div className="bg-white">
      <SEOHead page="courts" customTitle={view?.title ?? '匹克球場地費行情 2027'} customDescription={view?.description} />
      <PageHero title="匹克球場地費行情" keep="場地費" lead={view?.lead}>
        {view && (
          <HeroStats
            items={[
              { n: view.pub.n, label: '座公營' },
              { n: view.pri.n, label: '座民營' },
              { n: view.free, label: '座不用錢', to: '/courts/free' },
            ]}
          />
        )}
      </PageHero>

      <div className="container mx-auto max-w-6xl space-y-16 px-4 py-10 md:space-y-20 md:py-16">
        {courts === null ? (
          <p className="py-16 text-lg font-bold">價格載入中</p>
        ) : !view ? (
          <p className="py-16 text-lg">球場資料沒有載入，重新整理再試一次。</p>
        ) : (
          <>
            <Split pub={view.pub} pri={view.pri} />

            <section>
              <h2 className={H2}>各縣市行情</h2>
              <p className="mt-2 text-[17px]">一面場一小時的中位數，從離峰到尖峰。</p>
              <table className="mt-6 w-full border-t-[3px] border-ink text-left text-[15px] md:text-[17px]">
                <thead>
                  <tr className="border-b border-neutral-300">
                    <th className="py-3 pr-3 font-bold">縣市</th>
                    <th className="py-3 pr-3 font-bold">公營</th>
                    <th className="py-3 font-bold">民營</th>
                  </tr>
                </thead>
                <tbody>
                  {view.cities.map((c) => {
                    const info = getCityByName(c.city);
                    return (
                      <tr key={c.city} className="border-b border-neutral-300 align-top">
                        <th scope="row" className="whitespace-nowrap py-3 pr-3 font-bold">
                          {info ? (
                            <Link to={`/courts/${info.slug}`} className="underline decoration-2 underline-offset-4 hover:text-deck">
                              {c.city}
                            </Link>
                          ) : (
                            c.city
                          )}
                        </th>
                        {[c.pub, c.pri].map((s, i) => (
                          <td key={i} className={`py-3 pr-3 tabular-nums ${s.n >= 3 ? 'font-bold' : 'text-neutral-600'}`}>
                            {statText(s)}
                            {s.n >= 3 && <span className="block text-[15px] font-normal">{s.n} 座</span>}
                          </td>
                        ))}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>

            <section>
              <h2 className={H2}>每一座的價格</h2>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="縣市" className="h-12 rounded-full border-2 border-ink bg-white pl-5 pr-3 text-[17px] font-bold">
                  <option value="">全台灣</option>
                  {view.cities.map((c) => (
                    <option key={c.city} value={c.city}>
                      {c.city}（{c.n}）
                    </option>
                  ))}
                </select>
                {(
                  [
                    ['pub', '公營'],
                    ['pri', '民營'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={kind === id}
                    onClick={() => setKind(kind === id ? '' : id)}
                    className={`inline-flex h-12 items-center gap-2 rounded-full px-5 text-[17px] font-bold ${kind === id ? 'bg-ball' : 'bg-neutral-100 hover:bg-neutral-200'}`}
                  >
                    <span className={`h-3.5 w-3.5 rounded-full ring-2 ring-white ${COLOR[id]}`} aria-hidden="true" />
                    {label}
                  </button>
                ))}
              </div>
              <p className="mt-4 text-[17px]" aria-live="polite">
                {shown.length} 座，便宜的在前。左邊的點是離峰價，右邊是尖峰價。
              </p>

              <div className="mt-5 hidden grid-cols-[1.2fr_1.5fr_190px] gap-x-6 border-b-[3px] border-ink pb-1 text-[15px] md:grid">
                <span>球場</span>
                <span className="relative mx-1.5 block h-6" aria-hidden="true">
                  {TICKS.map((t) => (
                    <span key={t} className={`absolute tabular-nums ${t ? '-translate-x-1/2' : ''}`} style={{ left: pct(t) }}>
                      {t.toLocaleString('en-US')}
                    </span>
                  ))}
                </span>
                <span>一小時</span>
              </div>
              <ul className="mt-5 border-t-[3px] border-ink md:mt-0 md:border-0">
                {(all ? shown : shown.slice(0, FIRST)).map((f) => (
                  <li key={f.court.id} className="grid items-center gap-x-6 gap-y-1 border-b border-neutral-300 py-3 md:grid-cols-[1.2fr_1.5fr_190px]">
                    <div>
                      <Link to={`/courts/${courtSlug(f.court.id)}`} className="text-[17px] font-bold decoration-2 underline-offset-4 hover:underline">
                        {f.court.name}
                      </Link>
                      <p className="text-[15px] text-neutral-600">
                        {f.court.location.city}
                        {f.court.location.district}，{f.isPublic ? '公營' : '民營'}
                      </p>
                    </div>
                    <Range fee={f} />
                    <div>
                      <p className="text-[17px] font-bold tabular-nums">{rangeText(f)}</p>
                      {f.note && <p className="text-[15px] leading-snug text-neutral-600">{f.note}</p>}
                    </div>
                  </li>
                ))}
              </ul>
              {!all && shown.length > FIRST && (
                <button type="button" onClick={() => setAll(true)} className="mt-6 h-12 rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
                  看全部 {shown.length} 座
                </button>
              )}
              {shown.length === 0 && <p className="py-8 text-lg">這個縣市還沒有公告價格的{kind === 'pub' ? '公營' : '民營'}球場。</p>}
            </section>

            <div className="max-w-4xl">
              <QaList title="場地費常見問題" items={view.faqs} />
            </div>

            <section className="max-w-4xl">
              <h2 className={H2}>這些數字怎麼來的</h2>
              <ul className="mt-5 list-disc space-y-2 pl-6 text-[17px] leading-relaxed">
                {view.method.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
              <p className="mt-4 text-[17px]">
                最近一次更新是 <time dateTime={view.updated}>{view.updated}</time>。想引用這份數字，註明「匹克大師台灣」並附上這一頁的連結就可以，不用另外問。
              </p>
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default CourtFees;
