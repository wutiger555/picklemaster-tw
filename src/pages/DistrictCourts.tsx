import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Court, CourtsData } from '../types';
import CourtStrip from '../components/court/CourtStrip';
import CourtCard from '../components/court/CourtCard';
import TaiwanMini from '../components/court/TaiwanMini';
import HeroStats from '../components/layout/HeroStats';
import PageHero from '../components/layout/PageHero';
import QaList from '../components/common/QaList';
import SEOHead from '../components/common/SEOHead';
import { getCityByName } from '../utils/cityData';
import { is24h } from '../utils/courtAttributes';
import { sizeText } from '../utils/courtText';
import { districtView, districtsIn, getDistrictBySlug, hasAircon, kmText, priceLine } from '../utils/districtData';
import { courtSlug } from '../utils/slugify';
import { setJsonLd } from '../utils/initialPage';

const H2 = 'font-round text-[32px] leading-tight md:text-5xl';
const LINK = 'font-bold underline decoration-2 underline-offset-4 hover:text-deck';

const PICKS: { id: string; label: string; test: (c: Court) => boolean }[] = [
  { id: 'free', label: '免費', test: (c) => c.fee === 'free' },
  { id: 'rain', label: '下雨也能打', test: (c) => c.type === 'indoor' || c.type === 'covered' },
  { id: 'ac', label: '有冷氣', test: hasAircon },
  { id: 'h24', label: '24 小時', test: (c) => is24h(c.opening_hours) },
];

const Row = ({ court }: { court: Court }) => (
  <li className="grid gap-x-8 gap-y-2 border-b border-neutral-300 py-5 md:grid-cols-[1.25fr_1fr_1fr]">
    <div>
      <CourtStrip court={court} />
      <h3 className="mt-2.5 text-xl font-bold leading-snug">
        <Link to={`/courts/${courtSlug(court.id)}`} className="decoration-2 underline-offset-4 hover:underline">
          {court.name}
        </Link>
      </h3>
      <p className="mt-1 text-[15px] text-neutral-600">{court.location.address}</p>
    </div>
    <div className="text-[17px] leading-relaxed">
      {court.status ? (
        <p className="font-bold text-rally-dark">{court.status === 'permanently_closed' ? '已歇業' : '暫時關閉'}</p>
      ) : (
        <p className="font-bold">{priceLine(court)}</p>
      )}
      <p className="text-[15px]">
        {sizeText(court)}
        {hasAircon(court) && '，有冷氣'}
      </p>
    </div>
    <p className="text-[15px] leading-relaxed md:text-[17px]">{court.status ? court.status_note : court.opening_hours}</p>
  </li>
);

/** 行政區球場頁：把同一區的球場排在一起比價錢、時間、面數 */
const DistrictCourts = () => {
  const { slug } = useParams<{ slug: string }>();
  const d = getDistrictBySlug(slug);
  const [courts, setCourts] = useState<Court[] | null>(null);
  const [picks, setPicks] = useState<string[]>([]);

  useEffect(() => {
    fetch('/data/courts.json')
      .then((r) => r.json())
      .then((data: CourtsData) => setCourts(data.courts))
      .catch(() => setCourts([]));
  }, []);
  useEffect(() => setPicks([]), [slug]);

  const view = useMemo(() => (d && courts?.length ? districtView(d, courts) : null), [d, courts]);
  const city = d && getCityByName(d.city);

  useEffect(() => {
    if (!view || !d || !city) return;
    const base = 'https://picklemastertw.com';
    return setJsonLd('district-courts', {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ItemList',
          name: `${view.name}匹克球場`,
          numberOfItems: view.courts.length,
          itemListElement: view.courts.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: `${base}/courts/${courtSlug(c.id)}/` })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: '首頁', item: `${base}/` },
            { '@type': 'ListItem', position: 2, name: '球場地圖', item: `${base}/courts/` },
            { '@type': 'ListItem', position: 3, name: `${d.city}匹克球場`, item: `${base}/courts/${city.slug}/` },
            { '@type': 'ListItem', position: 4, name: `${d.district}匹克球場`, item: `${base}/courts/${d.slug}/` },
          ],
        },
      ],
    }).remove;
  }, [view, d, city]);

  if (!d) return null;
  const options = view ? PICKS.map((p) => ({ ...p, n: view.open.filter(p.test).length })).filter((p) => p.n > 0 && p.n < view.open.length) : [];
  const active = PICKS.filter((p) => picks.includes(p.id));
  const shown = view?.courts.filter((c) => !active.length || (!c.status && active.every((p) => p.test(c)))) ?? [];
  const others = districtsIn(d.city).filter((x) => x.slug !== d.slug);

  return (
    <div className="bg-white">
      <SEOHead page="courts" customTitle={view?.title ?? `${d.city}${d.district}匹克球場 2027`} customDescription={view?.description} />
      <PageHero title={`${d.city}${d.district}匹克球場`} keep={d.district} lead={view?.lead} aside={<TaiwanMini city={d.city} className="mx-auto hidden h-72 md:block" />}>
        {view && (
          <HeroStats
            items={[
              { n: view.stats.indoor, label: '室內' },
              { n: view.stats.outdoor, label: '戶外、風雨' },
              { n: view.stats.free, label: '免費' },
              { n: view.stats.aircon, label: '有冷氣' },
              { n: view.stats.open24h, label: '24 小時' },
            ]}
          />
        )}
      </PageHero>

      <div className="container mx-auto max-w-6xl space-y-16 px-4 py-10 md:space-y-20 md:py-16">
        {courts === null ? (
          <p className="py-16 text-lg font-bold">球場載入中</p>
        ) : !view ? (
          <p className="py-16 text-lg">球場資料沒有載入，重新整理再試一次。</p>
        ) : (
          <>
            <section>
              <h2 className={H2}>價錢、時間排在一起看</h2>
              {options.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="篩選球場">
                  {options.map((p) => {
                    const on = picks.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setPicks((v) => (on ? v.filter((x) => x !== p.id) : [...v, p.id]))}
                        className={`h-11 rounded-full px-5 font-bold ${on ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}
                      >
                        {p.label} <span className="font-normal tabular-nums">{p.n}</span>
                      </button>
                    );
                  })}
                </div>
              )}
              <ul className="mt-6 border-t-[3px] border-ink" aria-live="polite">
                {shown.map((c) => (
                  <Row key={c.id} court={c} />
                ))}
              </ul>
              {shown.length === 0 && <p className="py-8 text-lg">沒有同時符合的球場，少選一個條件試試。</p>}
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-600">價格和時段以場館公告為準。學校場地的金額多半是每人一次的球敘費，不是包場費。</p>
              <Link to="/courts/fees" className={`mt-2 inline-flex min-h-[44px] items-center text-[17px] ${LINK}`}>
                對照全台場地費行情
              </Link>
            </section>

            {view.sessions.length > 0 && (
              <section>
                <h2 className={H2}>一個人也能去的固定球敘</h2>
                <ul className="mt-6 border-t-[3px] border-ink">
                  {view.sessions.map((s) => (
                    <li key={s.courtId} className="grid gap-x-8 gap-y-0.5 border-b border-neutral-300 py-4 text-[17px] leading-relaxed md:grid-cols-[1fr_1.4fr]">
                      <Link to={`/courts/${courtSlug(s.courtId)}`} className={LINK}>
                        {s.courtName}
                      </Link>
                      <span>
                        {s.schedule}
                        {s.organizer && `（${s.organizer}）`}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <Link to="/play" className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
                    找人一起打
                  </Link>
                  <Link to="/courts/sessions" className={`inline-flex min-h-[44px] items-center text-[17px] ${LINK}`}>
                    看全台每天的球敘
                  </Link>
                </div>
              </section>
            )}

            {view.transit.length > 0 && (
              <section>
                <h2 className={H2}>不開車怎麼去</h2>
                <dl className="mt-6 border-t-[3px] border-ink">
                  {view.transit.map(({ court, text }) => (
                    <div key={court.id} className="grid gap-x-8 gap-y-0.5 border-b border-neutral-300 py-4 text-[17px] leading-relaxed md:grid-cols-[1fr_1.4fr]">
                      <dt className="font-bold">{court.name}</dt>
                      <dd>{text}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 text-[15px] text-neutral-600">交通說明來自運動部全國運動場館資訊網 iPlay。</p>
              </section>
            )}

            {view.nearby.length > 0 && (
              <section>
                <h2 className={H2}>附近其他區的球場</h2>
                <p className="mt-2 text-[17px]">從{d.district}球場的中心點算，直線距離。</p>
                <div className="mt-6 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                  {view.nearby.map(({ court, km }) => (
                    <div key={court.id}>
                      <p className="mb-1.5 font-bold">
                        {court.location.district}，{kmText(km)}
                      </p>
                      <CourtCard court={court} />
                    </div>
                  ))}
                </div>
              </section>
            )}

            <div className="max-w-4xl">
              <QaList title={`${d.district}匹克球常見問題`} items={view.faqs} />
            </div>
          </>
        )}

        <section>
          <h2 className={H2}>{d.city}其他地方</h2>
          <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-1 text-xl">
            {city && (
              <li>
                <Link to={`/courts/${city.slug}`} className={`inline-flex min-h-[44px] items-center ${LINK}`}>
                  {d.city}全部球場
                </Link>
              </li>
            )}
            {others.map((x) => (
              <li key={x.slug}>
                <Link to={`/courts/${x.slug}`} className="inline-flex min-h-[44px] items-center font-bold decoration-2 underline-offset-4 hover:underline">
                  {x.district}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default DistrictCourts;
