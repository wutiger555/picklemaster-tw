import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import type { Court, CourtsData } from '../types';
import { getOpenState } from '../utils/openingHours';
import { parseCourtSlug, courtSlug } from '../utils/slugify';
import { getCityByName } from '../utils/cityData';
import WeatherWidget from '../components/common/WeatherWidget';
import SEOHead from '../components/common/SEOHead';
import CourtCard from '../components/court/CourtCard';
import { courtSentence, feeText, sizeText, titleTail } from '../utils/courtText';
import { getDistrictOf, kmText, nearestCourts } from '../utils/districtData';
import CourtStatusNotice from '../components/court/CourtStatusNotice';
import { reportUrl } from '../config/community';
import CourtReviews from '../components/court/CourtReviews';
import { setJsonLd } from '../utils/initialPage';

const PRICE_TIERS = [
  { key: 'weekday', label: '平日' },
  { key: 'weekend', label: '假日' },
  { key: 'offpeak', label: '離峰' },
  { key: 'peak', label: '尖峰' },
  { key: 'rental', label: '租球具' },
  { key: 'membership', label: '會員' },
] as const;

const OWN_LABEL: Record<string, string> = { public: '公營', private: '民營', school: '學校', community: '社區' };
const is24h = (h?: string) => /24\s*小時/.test(h || '');

const H2 = 'font-round text-[32px] leading-tight md:text-[44px]';
const LINK = 'inline-flex min-h-[44px] items-center font-bold text-deck underline decoration-2 underline-offset-4 hover:text-ink';
const SURFACE: Record<string, string> = { wood: '木地板', synthetic: '合成地板', acrylic: '壓克力地面', concrete: '水泥地', asphalt: '柏油地', PU: 'PU 地面' };
const same = (a?: string, b?: string) => a?.replace(/臺/g, '台').replace(/\s/g, '') === b?.replace(/臺/g, '台').replace(/\s/g, '');
const Out = ({ href, children, className = LINK }: { href: string; children: ReactNode; className?: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
  </a>
);

/** 有幾面就畫幾面，排成一片；太多面就畫到 24 面為止 */
const Field = ({ court }: { court: Court }) => {
  const n = Math.max(1, Math.min(24, Number(court.courts_count) || 1));
  const cols = n <= 3 ? n : n <= 8 ? Math.ceil(n / 2) : Math.min(8, Math.ceil(n / 3));
  const rows = Math.ceil(n / cols);
  return (
    <svg viewBox={`0 0 ${cols * 78 + 8} ${rows * 144 + 8}`} className="block max-h-[230px] w-full md:max-h-[360px]" role="img" aria-label={sizeText(court)}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${(i % cols) * 78 + 8} ${Math.floor(i / cols) * 144 + 8})`}>
          <rect width={62} height={128} fill={!court.courts_count ? 'none' : court.type === 'outdoor' ? '#2C7A57' : court.type === 'covered' ? '#D9502F' : '#10263D'} stroke="#fff" strokeWidth={3} strokeDasharray={court.courts_count ? undefined : '10 7'} />
          <rect y={42} width={62} height={44} fill={court.courts_count ? '#7CC0E6' : 'none'} stroke="#fff" strokeWidth={3} strokeDasharray={court.courts_count ? undefined : '10 7'} />
          <path d="M31 0V42M31 86V128" stroke="#fff" strokeWidth={3} />
          <path d="M-4 64H66" stroke="#E4F03F" strokeWidth={5} />
        </g>
      ))}
    </svg>
  );
};

const CourtDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [court, setCourt] = useState<Court | null | 'not-found'>(null);
  const [allCourts, setAllCourts] = useState<Court[]>([]);

  useEffect(() => {
    const id = slug ? parseCourtSlug(slug) : null;
    if (!id) {
      setCourt('not-found');
      return;
    }
    fetch('/data/courts.json')
      .then(r => r.json())
      .then((data: CourtsData) => {
        setAllCourts(data.courts);
        const found = data.courts.find(c => c.id === id);
        setCourt(found || 'not-found');
      })
      .catch(() => setCourt('not-found'));
  }, [slug]);

  // 附近還在營業的球場（內部連結 + 使用者延伸探索）
  const nearby = useMemo(
    () => (!court || court === 'not-found' ? [] : nearestCourts(court.location, allCourts.filter((c) => c.id !== court.id))),
    [court, allCourts],
  );
  const district = court && court !== 'not-found' ? getDistrictOf(court) : undefined;

  const cityInfo = court && court !== 'not-found' ? getCityByName(court.location.city) : undefined;

  // Structured data: @graph（SportsActivityLocation + BreadcrumbList）
  useEffect(() => {
    if (!court || court === 'not-found') return;
    const base = 'https://picklemastertw.com';
    const canonical = `${base}/courts/${courtSlug(court.id)}/`;
    const citySlug = cityInfo?.slug;
    const crumbs: Array<Record<string, unknown>> = [
      { '@type': 'ListItem', position: 1, name: '首頁', item: base + '/' },
      { '@type': 'ListItem', position: 2, name: '球場地圖', item: base + '/courts/' },
    ];
    if (citySlug) crumbs.push({ '@type': 'ListItem', position: 3, name: `${court.location.city}匹克球場`, item: `${base}/courts/${citySlug}/` });
    if (district) crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: `${district.district}匹克球場`, item: `${base}/courts/${district.slug}/` });
    crumbs.push({ '@type': 'ListItem', position: crumbs.length + 1, name: court.name, item: canonical });

    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SportsActivityLocation',
          '@id': `${canonical}#place`,
          name: court.name,
          sport: 'Pickleball',
          description: `${court.name}是位於${court.location.city}${court.location.district || ''}的${courtSentence(court)}。`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: court.location.address,
            addressLocality: court.location.district,
            addressRegion: court.location.city,
            addressCountry: 'TW',
          },
          geo: { '@type': 'GeoCoordinates', latitude: court.location.lat, longitude: court.location.lng },
          openingHours: court.opening_hours,
          ...(court.fee ? { isAccessibleForFree: court.fee === 'free', priceRange: court.fee === 'free' ? '免費' : (court.price || '付費') } : {}),
          url: canonical,
          hasMap: `https://www.google.com/maps/search/?api=1&query=${court.location.lat},${court.location.lng}`,
          ...(court.contact ? { telephone: court.contact } : {}),
          ...(court.facilities && court.facilities.length ? { amenityFeature: court.facilities.map(f => ({ '@type': 'LocationFeatureSpecification', name: f, value: true })) } : {}),
        },
        { '@type': 'BreadcrumbList', itemListElement: crumbs },
      ],
    };
    return setJsonLd('court-detail', data).remove;
  }, [court, cityInfo, district]);

  if (court === 'not-found') return <Navigate to="/courts" replace />;
  if (!court) return <div className="min-h-[80vh] bg-deck" aria-busy="true" />;

  const isOutdoor = court.type === 'outdoor' || court.type === 'covered';
  const feeLabel = feeText(court);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${court.location.lat},${court.location.lng}`;
  // 實景：連往外部平台檢視（不重製他人照片，避免著作權問題）
  const reportLink = reportUrl(court.name);
  const photosUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(court.name)}%20${court.location.lat},${court.location.lng}`;
  const streetViewUrl = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${court.location.lat},${court.location.lng}`;
  const navigateUrl = `https://www.google.com/maps/dir/?api=1&destination=${court.location.lat},${court.location.lng}`;
  const transitUrl = `https://www.google.com/maps/dir/?api=1&destination=${court.location.lat},${court.location.lng}&travelmode=transit`;

  const open = getOpenState(court.opening_hours);
  const ip = court.iplay;
  const iplayPage = ip?.page || 'https://iplay.sports.gov.tw/';
  const line = court.contact_details?.line;
  const facts: [string, ReactNode][] = [
    ['開放時間', court.opening_hours],
    ['費用', court.price || feeLabel],
    ['場地', [sizeText(court), court.surface && (SURFACE[court.surface] ?? court.surface), court.ownership && (OWN_LABEL[court.ownership] || court.ownership)].filter(Boolean).join('，')],
    ['電話', court.contact || (ip?.tel && <a href={`tel:${ip.tel.replace(/[^0-9+#]/g, '')}`} className={LINK}>{ip.tel}</a>)],
    ['大眾運輸', ip?.transit],
    ['停車', ip?.park],
    ['現場', [ip?.indoor_outdoor, ip?.lighting && '晚上有燈', ip?.air_conditioning && '有冷氣'].filter(Boolean).join('，')],
    ['設施', court.facilities?.join('、')],
    ['場館登記時段', !same(ip?.open_time, court.opening_hours) && ip?.open_time],
    ['場館登記地址', !same(ip?.address, court.location.address) && ip?.address],
    ['營運單位', ip?.operator],
  ];
  const prices = PRICE_TIERS.filter((t) => court.price_details?.[t.key]);
  const contacts: [string, string | undefined][] = [
    ['LINE', line && (line.startsWith('http') ? line : `https://line.me/R/ti/p/${encodeURIComponent(line)}`)],
    ['Instagram', court.contact_details?.instagram],
    ['Facebook', court.contact_details?.facebook],
    ['官網', court.website || ip?.website],
  ];
  const pill = 'inline-flex h-12 items-center rounded-full px-6 text-[17px] font-bold';

  return (
    <div className="bg-white">
      <SEOHead
        customTitle={`${court.name}｜${court.location.city}${court.location.district || ''}${court.name.includes('匹克球') ? '' : '匹克球場'}・${titleTail(court)}`}
        customDescription={`${court.name}位於${court.location.address}，為${courtSentence(court)}。開放時間：${court.opening_hours || '依現場公告'}。${court.fee !== 'free' && court.price ? `費用：${court.price}。` : ''}`}
      />
      <section className="bg-deck text-white">
        <div className="container mx-auto grid max-w-6xl items-center gap-x-14 gap-y-8 px-4 py-9 md:grid-cols-[1.3fr_1fr] md:py-14">
          <div>
            <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[17px] font-bold">
              {!court.status && open.status !== 'unknown' && (
                <span className={`rounded-full px-4 py-1.5 ${open.status === 'open' ? 'bg-ball text-ink' : 'border-2 border-white'}`}>
                  {open.status === 'open' ? (open.always ? '24 小時開放' : `開放中${open.closesAt ? `，${open.closesAt} 打烊` : ''}`) : `打烊了${open.opensAt ? `，${open.opensAt} 開` : ''}`}
                </span>
              )}
              {court.is_new && <span>新收錄</span>}
            </p>
            <h1 className="mt-3 text-balance font-round text-[clamp(36px,9.5vw,68px)] leading-[1.1] tracking-[-0.02em]">{court.name}</h1>
            <p className="mt-4 text-xl font-bold">
              {sizeText(court)}，{feeLabel}
              {is24h(court.opening_hours) && open.status === 'unknown' && '，24 小時'}
            </p>
            <p className="mt-1 text-[17px]">{court.location.address}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Out href={navigateUrl} className={`${pill} bg-ball text-ink hover:bg-white`}>
                導航過去
              </Out>
              {court.booking_url && !court.status && (
                <Out href={court.booking_url} className={`${pill} bg-white text-ink hover:bg-ball`}>
                  線上預約
                </Out>
              )}
              {!court.status && (
                <Link to={`/play/?new&court=${court.id}`} className={`${pill} border-2 border-white hover:bg-white hover:text-ink`}>
                  在這裡揪人
                </Link>
              )}
            </div>
          </div>
          <Field court={court} />
        </div>
      </section>

      <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
        {court.status && (
          <div className="mb-12">
            <CourtStatusNotice court={court} />
          </div>
        )}
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div className="space-y-14">
            <section>
              <h2 className={`${H2} mb-4`}>去之前先看</h2>
              <dl className="border-t-[3px] border-ink">
                {facts
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k} className="grid gap-x-6 gap-y-0.5 border-b border-neutral-300 py-3.5 text-[17px] leading-relaxed sm:grid-cols-[130px_1fr]">
                      <dt>{k}</dt>
                      <dd className="font-bold">{v}</dd>
                    </div>
                  ))}
              </dl>
              {ip?.note && <p className="mt-4 border-l-[6px] border-rally pl-4 text-[17px] leading-relaxed">{ip.note}</p>}
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-600">
                {court.last_updated ? (
                  <>
                    <time dateTime={court.last_updated}>{court.last_updated}</time> 查證過。
                  </>
                ) : (
                  '資料由本站整理。'
                )}
                時段和費用以現場公告為準。
                {ip && (
                  <>
                    部分資料來自
                    <Out href={iplayPage} className="mx-1 underline underline-offset-2">
                      運動部全國運動場館資訊網 iPlay
                    </Out>
                    （{ip.venue}）。
                  </>
                )}
              </p>
              {reportLink && <Out href={reportLink}>資料有錯，回報</Out>}
            </section>

            {prices.length > 0 && (
              <section>
                <h2 className={`${H2} mb-4`}>什麼時候多少錢</h2>
                <dl className="grid gap-1 sm:grid-cols-2">
                  {prices.map((t) => (
                    <div key={t.key} className="bg-kitchen-light p-5">
                      <dt className="font-round text-xl">{t.label}</dt>
                      <dd className="mt-1 text-[17px] leading-relaxed">{court.price_details?.[t.key]}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {!!ip?.photos?.length && (
              <section>
                <h2 className={`${H2} mb-4`}>現場長這樣</h2>
                <div className={`grid gap-2 ${ip.photos.length > 1 ? 'sm:grid-cols-2' : ''}`}>
                  {ip.photos.map((ph) => (
                    <figure key={ph.src}>
                      <img src={ph.src} alt={`${court.name}，${ph.caption}`} width={ph.width} height={ph.height} loading="lazy" decoding="async" className="h-auto w-full bg-neutral-100" />
                      <figcaption className="mt-2 text-[15px]">
                        {ph.caption}，{ph.taken} 拍攝
                      </figcaption>
                    </figure>
                  ))}
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-neutral-600">
                  照片來自
                  <Out href={iplayPage} className="mx-1 underline underline-offset-2">
                    運動部全國運動場館資訊網 iPlay
                  </Out>
                  ，依政府網站資料開放宣告使用。現場可能已經不一樣。
                </p>
              </section>
            )}

            {(court.reviews || !!court.features?.length) && (
              <section>
                <h2 className={`${H2} mb-4`}>這裡的特色</h2>
                {court.reviews && <p className="text-[19px] leading-[1.75]">{court.reviews}</p>}
                {!!court.features?.length && (
                  <ul className="mt-4 space-y-2.5 text-[17px] leading-relaxed">
                    {court.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <span aria-hidden className="mt-[7px] h-3.5 w-3.5 shrink-0 rounded-full border-2 border-ink bg-ball" />
                        {f}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {!court.status && <CourtReviews courtId={court.id} courtName={court.name} />}
          </div>

          <aside className="space-y-10">
            {isOutdoor && <WeatherWidget lat={court.location.lat} lng={court.location.lng} />}
            <section>
              <h2 className="mb-3 font-round text-[28px] leading-tight">怎麼去、先看看</h2>
              <ul className="border-t-[3px] border-ink">
                {[
                  ['公車捷運路線', transitUrl],
                  ['在 Google 地圖打開', mapsUrl],
                  ['看別人拍的照片', photosUrl],
                  ...(isOutdoor ? [['用街景看附近', streetViewUrl]] : []),
                ].map(([k, href]) => (
                  <li key={k} className="border-b border-neutral-300 py-1">
                    <Out href={href}>{k}</Out>
                  </li>
                ))}
              </ul>
            </section>
            {contacts.some((c) => c[1]) && (
              <section>
                <h2 className="mb-3 font-round text-[28px] leading-tight">聯絡球館</h2>
                <div className="flex flex-wrap gap-2">
                  {contacts.map(
                    ([k, href]) =>
                      href && (
                        <Out key={k} href={href} className="inline-flex h-12 items-center rounded-full border-2 border-ink px-5 text-[17px] font-bold hover:bg-ball">
                          {k}
                        </Out>
                      ),
                  )}
                </div>
              </section>
            )}
          </aside>
        </div>

        {nearby.length > 0 && (
          <section className="mt-20">
            <h2 className={`${H2} mb-6`}>離這裡最近的球場</h2>
            <div className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
              {nearby.map(({ court: c, km }) => (
                <div key={c.id}>
                  <p className="mb-1.5 font-bold">直線 {kmText(km)}</p>
                  <CourtCard court={c} />
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {district && (
                <Link to={`/courts/${district.slug}`} className={`${pill} bg-ink text-white hover:bg-deck`}>
                  比較{district.district}全部球場
                </Link>
              )}
              {cityInfo && (
                <Link to={`/courts/${cityInfo.slug}`} className={`${pill} ${district ? 'border-2 border-ink hover:bg-ball' : 'bg-ink text-white hover:bg-deck'}`}>
                  看{court.location.city}全部球場
                </Link>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default CourtDetail;
