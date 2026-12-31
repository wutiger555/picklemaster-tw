// 屬性型球場清單頁：/courts/free、/courts/indoor、/courts/outdoor、/courts/24h
// 屬性定義與文案來自 src/utils/courtAttributes.ts（預渲染腳本讀同一份）。
import { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { Court, CourtsData } from '../types';
import { courtSlug } from '../utils/slugify';
import { CITY_INFO } from '../utils/cityData';
import { COURT_ATTRIBUTES, getAttributeBySlug } from '../utils/courtAttributes';
import CourtCard from '../components/court/CourtCard';
import HeroStats from '../components/layout/HeroStats';
import PageHero from '../components/layout/PageHero';
import QaList from '../components/common/QaList';
import SEOHead from '../components/common/SEOHead';

const citySlugOf = (city: string) => CITY_INFO.find(c => c.city === city)?.slug;

const AttributeCourts = () => {
  const { slug } = useParams<{ slug: string }>();
  const attr = getAttributeBySlug(slug);
  const [courts, setCourts] = useState<Court[] | null>(null);

  useEffect(() => {
    fetch('/data/courts.json')
      .then(r => r.json())
      .then((data: CourtsData) => setCourts(data.courts))
      .catch(() => setCourts([]));
  }, []);

  const matched = useMemo(
    () => (courts && attr ? courts.filter(attr.match) : []),
    [courts, attr]
  );

  // 依縣市分組：球場數多的縣市排前面，同時產生往城市頁的內部連結
  const byCity = useMemo(() => {
    const m = new Map<string, Court[]>();
    matched.forEach(c => {
      const list = m.get(c.location.city) || [];
      list.push(c);
      m.set(c.location.city, list);
    });
    return [...m.entries()]
      .map(([city, list]) => ({
        city,
        slug: citySlugOf(city),
        list: list.sort((a, b) => b.courts_count - a.courts_count),
      }))
      .sort((a, b) => b.list.length - a.list.length);
  }, [matched]);

  const totalCourtSurfaces = useMemo(
    () => matched.reduce((n, c) => n + (c.courts_count || 0), 0),
    [matched]
  );

  const faqs = useMemo(() => {
    if (!attr || matched.length === 0) return [];
    const top = byCity.slice(0, 5);
    return [
      {
        q: `全台有幾座${attr.label}匹克球場？`,
        a: `本站目前收錄 ${matched.length} 座${attr.label}匹克球場，分布於 ${byCity.length} 個縣市，合計 ${totalCourtSurfaces} 面球場。每座都標示本站最後查證日期。`,
      },
      {
        q: `哪個縣市的${attr.label}匹克球場最多？`,
        a: `${top.map(c => `${c.city} ${c.list.length} 座`).join('、')}。`,
      },
    ];
  }, [attr, matched, byCity, totalCourtSurfaces]);

  // JSON-LD：ItemList + FAQPage + BreadcrumbList
  useEffect(() => {
    if (!attr || matched.length === 0) return;
    const base = 'https://picklemastertw.com';
    const canonical = `${base}/courts/${attr.slug}/`;
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ItemList',
          name: attr.h1,
          numberOfItems: matched.length,
          itemListElement: matched.map((c, i) => ({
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
            { '@type': 'ListItem', position: 3, name: attr.h1, item: canonical },
          ],
        },
      ],
    };
    const old = document.querySelector('script[data-structured="attribute-courts"]');
    if (old) old.remove();
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-structured', 'attribute-courts');
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
    return () => { script.remove(); };
  }, [attr, matched, faqs]);

  if (!attr) {
    return (
      <div className="grid min-h-[60vh] place-content-center gap-4 px-4 text-center">
        <p className="font-round text-3xl">找不到這個球場分類</p>
        <Link to="/courts" className="font-bold text-deck underline decoration-2 underline-offset-4">回全台球場地圖</Link>
      </div>
    );
  }

  return (
    <div className="bg-white">
      <SEOHead
        page="courts"
        customTitle={`${attr.h1} 2026｜${matched.length || ''} 座完整名單、地址與開放時間`}
        customDescription={`${attr.intro}本站收錄 ${matched.length} 座，分布 ${byCity.length} 個縣市，每座標示最後查證日期。`}
      />

      <PageHero title={matched.length > 0 ? `${attr.h1}，${matched.length} 座` : attr.h1} lead={attr.intro}>
        <HeroStats
          items={[
            { n: byCity.length, label: '個縣市' },
            { n: totalCourtSurfaces, label: '面場地' },
          ]}
        />
        <div className="mt-5 flex flex-wrap gap-2">
          {[...COURT_ATTRIBUTES.filter((a) => a.slug !== attr.slug).map((a) => ({ to: `/courts/${a.slug}`, label: `${a.label}球場` })), { to: '/courts', label: '全部球場' }].map((x) => (
            <Link key={x.to} to={x.to} className="inline-flex h-10 items-center rounded-full border-2 border-white/70 px-4 font-bold hover:bg-white hover:text-ink">
              {x.label}
            </Link>
          ))}
        </div>
      </PageHero>
      <div className="container mx-auto max-w-6xl px-4 py-10 md:py-16">
        {courts === null ? (
          <p className="py-16 text-lg font-bold">球場載入中</p>
        ) : matched.length === 0 ? (
          <p className="py-16 text-lg">目前沒有符合這個條件的球場。</p>
        ) : (
          <>
            <nav aria-label="跳到縣市" className="mb-12 flex flex-wrap gap-x-6">
              {byCity.map((g) => (
                <a key={g.city} href={`#${g.city}`} className="py-1.5 text-lg font-bold decoration-2 underline-offset-4 hover:underline">
                  {g.city} <span className="font-normal tabular-nums text-neutral-600">{g.list.length}</span>
                </a>
              ))}
            </nav>
            {byCity.map((group) => (
              <section key={group.city} id={group.city} className="mb-14 scroll-mt-32">
                <h2 className="mb-5 font-round text-[32px] leading-tight md:text-5xl">
                  {group.slug ? (
                    <Link to={`/courts/${group.slug}`} className="decoration-4 underline-offset-8 hover:underline">
                      {group.city}
                    </Link>
                  ) : (
                    group.city
                  )}{' '}
                  {group.list.length} 座
                </h2>
                <div className="grid gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-3">
                  {group.list.map((court) => (
                    <CourtCard key={court.id} court={court} />
                  ))}
                </div>
              </section>
            ))}
          </>
        )}
        {faqs.length > 0 && (
          <div className="max-w-4xl">
            <QaList title="常見問題" items={faqs} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AttributeCourts;
