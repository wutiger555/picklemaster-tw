import { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Court, CourtsData } from '../types';
import { courtSlug } from '../utils/slugify';
import { CITY_INFO, getCityBySlug } from '../utils/cityData';
import { is24h } from '../utils/courtAttributes';
import CourtCard from '../components/court/CourtCard';
import TaiwanMini from '../components/court/TaiwanMini';
import HeroStats from '../components/layout/HeroStats';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';

const PickleballIcon = ({ className = 'w-6 h-6' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
    <circle cx="8" cy="9" r="1.5" fill="currentColor" />
    <circle cx="16" cy="9" r="1.5" fill="currentColor" />
    <circle cx="12" cy="15" r="1.5" fill="currentColor" />
    <circle cx="8" cy="15" r="1.5" fill="currentColor" />
    <circle cx="16" cy="15" r="1.5" fill="currentColor" />
  </svg>
);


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
        return b.courts_count - a.courts_count;
      });
  }, [courts, cityInfo]);

  const cityCounts = useMemo(() => {
    const m = new Map<string, number>();
    (courts || []).forEach(c => m.set(c.location.city, (m.get(c.location.city) || 0) + 1));
    return m;
  }, [courts]);

  const stats = useMemo(() => ({
    indoor: cityCourts.filter(c => c.type === 'indoor').length,
    outdoor: cityCourts.filter(c => c.type !== 'indoor').length,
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
            isAccessibleForFree: c.fee === 'free',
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
    const old = document.querySelector('script[data-structured="city-courts"]');
    if (old) old.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-structured', 'city-courts');
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
    return () => { script.remove(); };
  }, [cityInfo, cityCourts, faqs]);

  if (!cityInfo) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 px-4 bg-gradient-to-br from-teal-50/50 via-white to-orange-50/30">
        <PickleballIcon className="w-16 h-16 text-neutral-300" />
        <p className="text-neutral-500 text-lg">找不到這個城市的球場頁</p>
        <Link to="/courts" className="text-emerald-600 font-medium hover:underline">← 回全台球場地圖</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50/50 via-white to-orange-50/30">
      <SEOHead
        page="courts"
        customTitle={`${cityInfo.city}匹克球場地圖 2026｜${cityCourts.length || ''} 座場地完整名單（免費/室內/收費）`}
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
      <div className="h-8 md:h-10" />

      {/* Court list */}
      <div className="container mx-auto px-4 pb-12">
        {courts === null ? (
          <div className="text-center py-16 text-neutral-400">
            <PickleballIcon className="w-10 h-10 mx-auto mb-3 animate-spin text-teal-300" />
            載入中…
          </div>
        ) : cityCourts.length === 0 ? (
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-12 text-center border border-neutral-200">
            <PickleballIcon className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
            <p className="text-neutral-500">此城市目前尚無收錄球場</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cityCourts.map((court, i) => (
              <CourtCard key={court.id} court={court} index={i} />
            ))}
          </div>
        )}

        {/* FAQ */}
        {faqs.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 max-w-3xl"
          >
            <div className="flex items-center gap-2 mb-5">
              <span className="text-xl">💬</span>
              <h2 className="text-xl md:text-2xl font-bold text-neutral-900">{cityInfo.shortName}匹克球常見問題</h2>
            </div>
            <div className="space-y-3">
              {faqs.map(f => (
                <details key={f.q} className="group bg-white/80 backdrop-blur-sm rounded-2xl border border-neutral-200 open:border-teal-200 open:shadow-lg open:shadow-teal-900/5 transition-all">
                  <summary className="flex items-center justify-between gap-3 p-5 cursor-pointer list-none font-semibold text-neutral-800 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-center gap-3">
                      <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-teal-500 to-cyan-500 text-white text-xs font-black flex items-center justify-center shadow-sm">Q</span>
                      {f.q}
                    </span>
                    <svg className="w-5 h-5 text-neutral-400 group-open:rotate-180 transition-transform shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <p className="px-5 pb-5 pl-[60px] text-sm text-neutral-600 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </motion.section>
        )}

        {/* Other cities */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14"
        >
          <div className="flex items-center gap-2 mb-5">
            <span className="text-xl">🗺️</span>
            <h2 className="text-xl md:text-2xl font-bold text-neutral-900">探索其他縣市球場</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {CITY_INFO.filter(c => c.slug !== cityInfo.slug && (cityCounts.get(c.city) || 0) > 0).map(c => (
              <Link
                key={c.slug}
                to={`/courts/${c.slug}`}
                className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-neutral-200 text-sm font-medium text-neutral-700 shadow-sm hover:border-teal-300 hover:text-teal-700 hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                {c.shortName}
                <span className="px-1.5 py-0.5 rounded-full bg-neutral-100 text-neutral-500 text-xs group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                  {cityCounts.get(c.city)}
                </span>
              </Link>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-14 overflow-hidden bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 rounded-3xl p-7 md:p-10 text-white"
        >
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/3 w-32 h-32 bg-cyan-300/20 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-2">第一次打匹克球？🥒</h2>
            <p className="text-teal-50/90 mb-6 max-w-xl">從規則、裝備到參加球敘，我們幫你把入門功課做完了。挑一個離家近的場地，這週末就開打。</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/newcomer-guide" className="px-5 py-2.5 bg-white text-teal-700 rounded-xl text-sm font-bold shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition-all">
                新手懶人包
              </Link>
              <Link to="/articles/first-open-play-guide" className="px-5 py-2.5 bg-white/15 backdrop-blur-sm border border-white/30 rounded-xl text-sm font-bold hover:bg-white/25 transition-all">
                球敘參加指南
              </Link>
              <Link to="/articles/taiwan-pickleball-lessons-guide" className="px-5 py-2.5 bg-white/15 backdrop-blur-sm border border-white/30 rounded-xl text-sm font-bold hover:bg-white/25 transition-all">
                課程與教練指南
              </Link>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
};

export default CityCourts;
