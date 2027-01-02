import { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Court, CourtsData } from '../types';
import { courtSlug } from '../utils/slugify';
import { CITY_INFO, getCityBySlug } from '../utils/cityData';
import { is24h } from '../utils/courtAttributes';
import CourtCard from '../components/court/CourtCard';
import TaiwanMini from '../components/court/TaiwanMini';
import HeroStats from '../components/layout/HeroStats';
import PageHero from '../components/layout/PageHero';
import QaList from '../components/common/QaList';
import SEOHead from '../components/common/SEOHead';
import { setJsonLd } from '../utils/initialPage';
import { byCount } from '../utils/courtText';
import { districtsIn } from '../utils/districtData';

const CityCourts = () => {
  const { slug } = useParams<{ slug: string }>();
  const cityInfo = slug ? getCityBySlug(slug) : undefined;
  const [courts, setCourts] = useState<Court[] | null>(null);

  useEffect(() => {
    fetch('/data/courts.json')
      .then(r => r.json())
      .then((data: CourtsData) => setCourts(data.courts))
      .catch(() => setCourts([]));
  }, []);

  const cityCourts = useMemo(() => {
    if (!courts || !cityInfo) return [];
    return courts
      .filter(c => c.location.city === cityInfo.city)
      .sort((a, b) => {
        if (!!a.is_new !== !!b.is_new) return a.is_new ? -1 : 1;
        if ((a.fee === 'free') !== (b.fee === 'free')) return a.fee === 'free' ? -1 : 1;
        return byCount(a, b);
      });
  }, [courts, cityInfo]);

  const cityCounts = useMemo(() => {
    const m = new Map<string, number>();
    (courts || []).forEach(c => m.set(c.location.city, (m.get(c.location.city) || 0) + 1));
    return m;
  }, [courts]);

  const stats = useMemo(() => ({
    indoor: cityCourts.filter(c => c.type === 'indoor').length,
    outdoor: cityCourts.filter(c => c.type === 'outdoor' || c.type === 'covered').length,
    free: cityCourts.filter(c => c.fee === 'free').length,
    open24h: cityCourts.filter(c => is24h(c.opening_hours)).length,
  }), [cityCourts]);

  const freeCourts = cityCourts.filter(c => c.fee === 'free');
  const indoorCourts = cityCourts.filter(c => c.type === 'indoor' || c.type === 'covered');

  // FAQ（同步渲染於頁面與 JSON-LD，符合 rich result 內容可見性要求）
  const faqs = useMemo(() => {
    if (!cityInfo || cityCourts.length === 0) return [];
    const list: { q: string; a: string }[] = [];
    list.push({
      q: `${cityInfo.shortName}有幾座匹克球場？`,
      a: `本站目前收錄${cityInfo.city} ${cityCourts.length} 座匹克球場（室內 ${stats.indoor} 座、戶外/風雨 ${stats.outdoor} 座），持續更新中。`,
    });
    if (freeCourts.length > 0) {
      list.push({
        q: `${cityInfo.shortName}哪裡可以免費打匹克球？`,
        a: `${cityInfo.city}有 ${freeCourts.length} 座免費球場：${freeCourts.slice(0, 5).map(c => c.name).join('、')}${freeCourts.length > 5 ? ' 等' : ''}。免費場通常先到先打，熱門時段需排隊輪場。`,
      });
    }
    if (indoorCourts.length > 0) {
      list.push({
        q: `${cityInfo.shortName}下雨天去哪打匹克球？`,
        a: `${cityInfo.city}有 ${indoorCourts.length} 座室內或風雨球場：${indoorCourts.slice(0, 5).map(c => c.name).join('、')}${indoorCourts.length > 5 ? ' 等' : ''}，不受天氣影響。`,
      });
    }
    return list;
  }, [cityInfo, cityCourts, stats, freeCourts, indoorCourts]);

  // JSON-LD：ItemList + FAQPage + BreadcrumbList
  useEffect(() => {
    if (!cityInfo || cityCourts.length === 0) return;
    const base = 'https://picklemastertw.com';
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ItemList',
          name: `${cityInfo.city}匹克球場完整列表`,
          numberOfItems: cityCourts.length,
          itemListElement: cityCourts.map((c, i) => ({
            '@type': 'SportsActivityLocation',
            position: i + 1,
            name: c.name,
            sport: 'Pickleball',
            address: {
              '@type': 'PostalAddress',
              streetAddress: c.location.address,
              addressLocality: c.location.district,
              addressRegion: c.location.city,
              addressCountry: 'TW',
            },
            ...(c.fee ? { isAccessibleForFree: c.fee === 'free' } : {}),
            url: `${base}/courts/${courtSlug(c.id)}/`,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: faqs.map(f => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: '首頁', item: base },
            { '@type': 'ListItem', position: 2, name: '球場地圖', item: `${base}/courts/` },
            { '@type': 'ListItem', position: 3, name: `${cityInfo.city}匹克球場`, item: `${base}/courts/${cityInfo.slug}/` },
          ],
        },
      ],
    };
    return setJsonLd('city-courts', data).remove;
  }, [cityInfo, cityCourts, faqs]);

  if (!cityInfo) {
    return (
      <div className="grid min-h-[60vh] place-content-center gap-4 px-4 text-center">
        <p className="font-round text-3xl">找不到這個縣市</p>
        <Link to="/courts" className="font-bold text-deck underline decoration-2 underline-offset-4">回全台球場地圖</Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <SEOHead
        page="courts"
        customTitle={`${cityInfo.city}匹克球場地圖 2027｜${cityCourts.length || ''} 座場地完整名單（免費/室內/收費）`}
        customDescription={`${cityInfo.city}匹克球場（皮克球場）完整攻略：免費戶外場 ${stats.free} 座、室內場 ${stats.indoor} 座${stats.open24h ? `、24 小時場 ${stats.open24h} 座` : ''}。地址、開放時間、費用、特色一次看，附 GPS 導航。`}
      />

      {/* Hero */}
      <PageHero
        title={`${cityInfo.city}匹克球場地圖`}
        lead={cityInfo.intro}
        aside={<TaiwanMini city={cityInfo.city} className="mx-auto hidden h-72 md:block" />}
      >
        <HeroStats
          items={[
            { n: stats.indoor, label: '室內' },
            { n: stats.outdoor, label: '戶外、風雨' },
            { n: stats.free, label: '免費' },
            { n: stats.open24h, label: '24 小時' },
          ]}
        />
        <Link to="/courts" className="mt-5 inline-flex h-12 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white">
          在互動地圖上找，含即時天氣
        </Link>
      </PageHero>
      <div className="container mx-auto max-w-6xl px-4 py-10 md:py-16">
        {districtsIn(cityInfo.city).length > 0 && (
          <nav aria-label={`${cityInfo.city}各區球場`} className="mb-12">
            <h2 className="font-round text-[32px] leading-tight md:text-5xl">直接看哪一區</h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {districtsIn(cityInfo.city).map((d) => (
                <li key={d.slug}>
                  <Link to={`/courts/${d.slug}`} className="inline-flex h-12 items-center gap-2 rounded-full bg-neutral-100 px-5 text-[17px] font-bold hover:bg-ball">
                    {d.district}
                    {cityCourts.length > 0 && <span className="font-normal tabular-nums">{cityCourts.filter((c) => c.location.district === d.district).length}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {courts === null ? (
          <p className="py-16 text-lg font-bold">球場載入中</p>
        ) : cityCourts.length === 0 ? (
          <p className="py-16 text-lg">這個縣市還沒有收錄球場。</p>
        ) : (
          <div className="grid gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
            {cityCourts.map((court) => (
              <CourtCard key={court.id} court={court} />
            ))}
          </div>
        )}
        {faqs.length > 0 && (
          <div className="mt-16 max-w-4xl">
            <QaList title={`${cityInfo.shortName}匹克球常見問題`} items={faqs} />
          </div>
        )}
        <section className="mt-16">
          <h2 className="font-round text-[32px] leading-tight md:text-5xl">其他縣市</h2>
          <ul className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
            {CITY_INFO.filter((c) => c.slug !== cityInfo.slug && (cityCounts.get(c.city) || 0) > 0).map((c) => (
              <li key={c.slug}>
                <Link to={`/courts/${c.slug}`} className="inline-flex items-baseline gap-1.5 py-1.5 text-xl font-bold decoration-2 underline-offset-4 hover:underline">
                  {c.shortName}
                  <span className="text-base font-normal tabular-nums text-neutral-600">{cityCounts.get(c.city)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="bg-turf text-white">
        <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 className="font-round text-[32px] leading-tight md:text-5xl">第一次打匹克球？</h2>
          <p className="mt-3 max-w-[34em] text-[17px] leading-relaxed">挑一個離家近的場地，這週末就能開打。去之前先看這三篇。</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {[
              ['新手懶人包', '/newcomer-guide'],
              ['第一次參加球敘', '/articles/first-open-play-guide'],
              ['找課程和教練', '/articles/taiwan-pickleball-lessons-guide'],
            ].map(([l, to], i) => (
              <Link key={to} to={to} className={`inline-flex h-12 items-center rounded-full px-6 text-[17px] font-bold text-ink ${i ? 'bg-white hover:bg-ball' : 'bg-ball hover:bg-white'}`}>
                {l}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CityCourts;
