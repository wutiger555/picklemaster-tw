import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import type { CourtsData, Court } from '../types';
import CourtMap, { type MapViewBounds } from '../components/map/CourtMap';
import { usePageTitle } from '../hooks/usePageTitle';
import { useCourtsWeather, weatherKey } from '../hooks/useCourtsWeather';
import { useGeolocation } from '../hooks/useGeolocation';
import { distanceKm, formatDistance } from '../utils/geo';
import { courtSlug } from '../utils/slugify';
import { getCityByName } from '../utils/cityData';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import CourtStrip from '../components/court/CourtStrip';
import { TYPE_NAME } from '../components/court/courtTypes';
import WeatherBadge from '../components/court/WeatherBadge';
import CourtQuickSheet from '../components/court/CourtQuickSheet';
import { NEW_COURT_FORM_URL, REPORT_FORM_URL } from '../config/community';
import OpenNowBadge from '../components/court/OpenNowBadge';
import { CourtStatusChip } from '../components/court/CourtStatusNotice';
import { formatCourts } from '../utils/courtsCount';

type SortBy = 'recommended' | 'distance';

// 預約管道：線上預約優先，其次 LINE（台灣球館多以 LINE 預約）
const bookingHref = (c: Court): string | null => {
  if (c.booking_url) return c.booking_url;
  const line = c.contact_details?.line;
  if (line) return line.startsWith('http') ? line : `https://line.me/R/ti/p/${encodeURIComponent(line)}`;
  return null;
};
// 縣市由北到南
const CITY_ORDER = ['台北市', '新北市', '基隆市', '桃園市', '新竹縣', '新竹市', '苗栗縣', '台中市', '彰化縣', '南投縣', '雲林縣', '嘉義市', '嘉義縣', '台南市', '高雄市', '屏東縣', '宜蘭縣', '花蓮縣', '台東縣'];
const PAGE = 15;
const cityPath = (city: string) => `/courts/${getCityByName(city)?.slug ?? ''}`;

const isBookable = (c: Court): boolean => !!bookingHref(c);

// 從網址還原篩選狀態（可分享的篩選連結）— 在 state 初始化當下讀取，支援 SPA 導航
const readParam = (key: string) => new URLSearchParams(window.location.search).get(key);
const pick = <T extends string>(key: string, allowed: readonly T[], fallback: T): T => {
  const v = readParam(key);
  return v && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;
};

const Courts = () => {
  usePageTitle('全台匹克球場地圖');
  const [courtsData, setCourtsData] = useState<CourtsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'indoor' | 'outdoor' | 'covered'>(() => pick('type', ['all', 'indoor', 'outdoor', 'covered'] as const, 'all'));
  const [filterFee, setFilterFee] = useState<'all' | 'free' | 'paid'>(() => pick('fee', ['all', 'free', 'paid'] as const, 'all'));
  const [filterOwnership, setFilterOwnership] = useState<'all' | 'public' | 'private' | 'school' | 'community'>(() => pick('own', ['all', 'public', 'private', 'school', 'community'] as const, 'all'));
  const [filterCity, setFilterCity] = useState<string>(() => readParam('city') || 'all');
  const [showNewOnly, setShowNewOnly] = useState(() => readParam('new') === '1');
  const [searchQuery, setSearchQuery] = useState(() => readParam('q') || '');
  const [shown, setShown] = useState(PAGE);
  const [playableNow, setPlayableNow] = useState(() => readParam('now') === '1');
  const [bookableOnly, setBookableOnly] = useState(() => readParam('book') === '1');
  // court 參數要在首次 render 就抓住：URL 同步 effect 會在資料載入前先清掉它
  const pendingCourtParam = useRef<string | null>(readParam('court'));
  const [sortBy, setSortBy] = useState<SortBy>('recommended');
  const [boundsFilter, setBoundsFilter] = useState(false);
  const [mapBounds, setMapBounds] = useState<MapViewBounds | null>(null);
  const [mapExpanded, setMapExpanded] = useState(false);

  const { location: userLocation, isLocating, error: locationError, locate } = useGeolocation();

  // 網址帶篩選（不含 court）進來 → 初次載入直接定位到篩選結果
  const initialFit = useRef(
    filterType !== 'all' || filterFee !== 'all' || filterOwnership !== 'all' ||
    filterCity !== 'all' || showNewOnly || !!searchQuery
  ).current;

  // 地圖範圍暫存在 ref：「只看地圖範圍」關閉時，拖動地圖不觸發整頁重繪
  const boundsRef = useRef<MapViewBounds | null>(null);
  const boundsFilterRef = useRef(boundsFilter);
  boundsFilterRef.current = boundsFilter;
  const handleBoundsChange = useCallback((b: MapViewBounds) => {
    boundsRef.current = b;
    if (boundsFilterRef.current) setMapBounds(b);
  }, []);
  const handleBoundsFilterChange = useCallback((v: boolean) => {
    setBoundsFilter(v);
    setMapBounds(v ? boundsRef.current : null);
  }, []);

  useEffect(() => {
    fetch('/data/courts.json')
      .then(res => res.json())
      .then(data => {
        setCourtsData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load courts data:', err);
        setLoading(false);
      });
  }, []);

  // 分享連結帶 court 參數 → 資料載入後自動選取該球場
  useEffect(() => {
    if (!courtsData || !pendingCourtParam.current) return;
    const found = courtsData.courts.find((c: Court) => String(c.id) === pendingCourtParam.current);
    pendingCourtParam.current = null;
    if (found) setSelectedCourt(found);
  }, [courtsData]);

  // 篩選 / 選取狀態同步到網址（replaceState 不新增歷史紀錄）
  useEffect(() => {
    const params = new URLSearchParams();
    if (searchQuery) params.set('q', searchQuery);
    if (filterType !== 'all') params.set('type', filterType);
    if (filterFee !== 'all') params.set('fee', filterFee);
    if (filterOwnership !== 'all') params.set('own', filterOwnership);
    if (filterCity !== 'all') params.set('city', filterCity);
    if (showNewOnly) params.set('new', '1');
    if (playableNow) params.set('now', '1');
    if (bookableOnly) params.set('book', '1');
    if (selectedCourt) params.set('court', String(selectedCourt.id));
    const qs = params.toString();
    window.history.replaceState(null, '', qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
  }, [searchQuery, filterType, filterFee, filterOwnership, filterCity, showNewOnly, playableNow, bookableOnly, selectedCourt]);

  // 全螢幕地圖時鎖住頁面捲動（含 Lenis）
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop?: () => void; start?: () => void } }).__lenis;
    if (mapExpanded) {
      lenis?.stop?.();
      document.documentElement.style.overflow = 'hidden';
    } else {
      lenis?.start?.();
      document.documentElement.style.overflow = '';
    }
    return () => {
      lenis?.start?.();
      document.documentElement.style.overflow = '';
    };
  }, [mapExpanded]);

  // Esc：先退出全螢幕，再取消選取
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (mapExpanded) setMapExpanded(false);
      else setSelectedCourt(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mapExpanded]);

  const cities = [...new Set(courtsData?.courts.map((c: Court) => c.location.city).filter(Boolean) || [])] as string[];

  // 戶外 + 風雨球場座標 → 天氣（Open-Meteo 多座標單次請求，30 分鐘 localStorage 快取）
  const weatherCoords = useMemo(() => {
    return courtsData?.courts
      .filter((c: Court) => c.type === 'outdoor' || c.type === 'covered')
      .map((c: Court) => ({ lat: c.location.lat, lng: c.location.lng })) || [];
  }, [courtsData]);
  const weatherMap = useCourtsWeather(weatherCoords);

  const stats = {
    total: courtsData?.courts.length || 0,
    indoor: courtsData?.courts.filter((c: Court) => c.type === 'indoor').length || 0,
    outdoor: courtsData?.courts.filter((c: Court) => c.type === 'outdoor').length || 0,
    free: courtsData?.courts.filter((c: Court) => c.fee === 'free').length || 0,
    newCourts: courtsData?.courts.filter((c: Court) => c.is_new).length || 0,
  };

  // 非地圖範圍類篩選（地圖標記用這份，避免拖動地圖時標記自己消失）
  const filteredCourts = useMemo(() => (courtsData?.courts.filter((court: Court) => {
    if (filterType !== 'all' && court.type !== filterType) return false;
    if (filterFee !== 'all' && court.fee !== filterFee) return false;
    if (filterOwnership !== 'all' && court.ownership !== filterOwnership) return false;
    if (filterCity !== 'all' && court.location.city !== filterCity) return false;
    if (showNewOnly && !court.is_new) return false;
    if (bookableOnly && !isBookable(court)) return false;
    if (playableNow) {
      // 室內 / 風雨永遠 OK；戶外要看天氣
      if (court.type === 'outdoor') {
        const w = weatherMap.get(weatherKey(court.location.lat, court.location.lng));
        // 沒天氣資料時保守不過濾掉（避免使用者看不到任何戶外場）
        if (w) {
          if (w.isRaining) return false;
          if (w.nextRainHours !== null && w.nextRainHours <= 2) return false;
        }
      }
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchName = court.name.toLowerCase().includes(query);
      const matchAddress = court.location.address.toLowerCase().includes(query);
      const matchCity = court.location.city?.toLowerCase().includes(query);
      const matchFeatures = court.features?.some((f: string) => f.toLowerCase().includes(query));
      if (!matchName && !matchAddress && !matchCity && !matchFeatures) return false;
    }
    return true;
  }) || []).slice().sort((a: Court, b: Court) => {
    // 1. is_new desc — 真正新加入的球場優先
    if (!!a.is_new !== !!b.is_new) return a.is_new ? -1 : 1;
    // 2. added_date desc — 較新的先
    const ad = (a as Court & { added_date?: string }).added_date || '';
    const bd = (b as Court & { added_date?: string }).added_date || '';
    if (ad !== bd) return bd.localeCompare(ad);
    // 3. id asc — 穩定排序
    return a.id - b.id;
  }), [courtsData, filterType, filterFee, filterOwnership, filterCity, showNewOnly, playableNow, bookableOnly, searchQuery, weatherMap]);

  // 列表用：再套「只看地圖範圍」與排序
  const listCourts = useMemo(() => {
    let list = filteredCourts;
    if (boundsFilter && mapBounds) {
      list = list.filter((c: Court) =>
        c.location.lat <= mapBounds.north && c.location.lat >= mapBounds.south &&
        c.location.lng <= mapBounds.east && c.location.lng >= mapBounds.west
      );
    }
    if (sortBy === 'distance' && userLocation) {
      list = list.slice().sort((a, b) =>
        distanceKm(userLocation.lat, userLocation.lng, a.location.lat, a.location.lng) -
        distanceKm(userLocation.lat, userLocation.lng, b.location.lat, b.location.lng)
      );
    }
    return list;
  }, [filteredCourts, boundsFilter, mapBounds, sortBy, userLocation]);

  // 搜尋字 debounce 後才觸發地圖自動飛行，避免每個按鍵都飛一次
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery), 450);
    return () => clearTimeout(t);
  }, [searchQuery]);
  const fitSignature = `${filterType}|${filterFee}|${filterOwnership}|${filterCity}|${showNewOnly}|${playableNow}|${bookableOnly}|${debouncedQuery}`;

  // 換條件就從頭看起
  useEffect(() => setShown(PAGE), [fitSignature, sortBy, boundsFilter]);

  const clearFilters = () => {
    setFilterType('all');
    setFilterFee('all');
    setFilterOwnership('all');
    setFilterCity('all');
    setShowNewOnly(false);
    setPlayableNow(false);
    setBookableOnly(false);
    setSearchQuery('');
    setSelectedCourt(null);
  };

  const handleSortDistance = () => {
    if (sortBy === 'distance') { setSortBy('recommended'); return; }
    if (userLocation) { setSortBy('distance'); return; }
    locate(() => setSortBy('distance'));
  };

  const courtDistance = (court: Court): number | null =>
    userLocation ? distanceKm(userLocation.lat, userLocation.lng, court.location.lat, court.location.lng) : null;

  const hasActiveFilters = filterType !== 'all' || filterFee !== 'all' || filterOwnership !== 'all' || filterCity !== 'all' || showNewOnly || playableNow || bookableOnly || searchQuery;
  const cityCounts = CITY_ORDER.concat(cities.filter((c) => !CITY_ORDER.includes(c)))
    .map((city) => ({ city, n: filteredCourts.filter((c: Court) => c.location.city === city).length }))
    .filter((x) => x.n);
  const directory = CITY_ORDER.concat(cities.filter((c) => !CITY_ORDER.includes(c)))
    .map((city) => ({ city, courts: (courtsData?.courts ?? []).filter((c: Court) => c.location.city === city) }))
    .filter((x) => x.courts.length);
  /** 還沒選縣市、也沒搜尋時，先讓人挑縣市 */
  const picking = filterCity === 'all' && !searchQuery && !boundsFilter && !(sortBy === 'distance' && userLocation);
  const cityGuide = filterCity !== 'all' ? getCityByName(filterCity) : undefined;

  const toggles: { label: string; on: boolean; set: () => void; title?: string }[] = [
    { label: '離我最近', on: sortBy === 'distance' && !!userLocation, set: handleSortDistance, title: '第一次使用會詢問你的位置' },
    { label: '現在能打', on: playableNow, set: () => setPlayableNow((v) => !v), title: '不看正在下雨、或兩小時內會下雨的戶外場' },
    { label: '免費', on: filterFee === 'free', set: () => setFilterFee((v) => (v === 'free' ? 'all' : 'free')) },
    { label: '室內', on: filterType === 'indoor', set: () => setFilterType((v) => (v === 'indoor' ? 'all' : 'indoor')) },
    { label: '戶外', on: filterType === 'outdoor', set: () => setFilterType((v) => (v === 'outdoor' ? 'all' : 'outdoor')) },
    { label: '有遮雨棚', on: filterType === 'covered', set: () => setFilterType((v) => (v === 'covered' ? 'all' : 'covered')) },
    { label: '可以預約', on: bookableOnly, set: () => setBookableOnly((v) => !v), title: '可以線上或用 LINE 預約' },
    ...(stats.newCourts ? [{ label: '新場地', on: showNewOnly, set: () => setShowNewOnly((v) => !v) }] : []),
  ];

  /** 一座球場一列；點了在地圖上找到它，並露出導航、預約 */
  const renderCourt = (court: Court) => {
    const dist = courtDistance(court);
    const on = selectedCourt?.id === court.id;
    const maps = `https://www.google.com/maps/dir/?api=1&destination=${court.location.lat},${court.location.lng}`;
    const book = bookingHref(court);
    return (
      <li key={court.id} className={`border-b border-neutral-300 ${on ? 'bg-kitchen-light' : ''}`}>
        <button type="button" aria-pressed={on} onClick={() => setSelectedCourt(on ? null : court)} className="group block w-full px-3 py-4 text-left">
          <span className="flex items-start justify-between gap-3">
            <span className="text-lg font-bold leading-snug group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
              {court.name}
              {court.is_new && <span className="ml-2 inline-block rounded-full bg-ball px-2 align-middle text-sm">新</span>}
            </span>
            {dist !== null && <span className="shrink-0 pt-0.5 font-bold tabular-nums">{formatDistance(dist)}</span>}
          </span>
          <span className="mt-2 flex items-center gap-3">
            <CourtStrip court={court} />
            <span className="shrink-0 text-[15px] font-bold">
              {TYPE_NAME[court.type] ?? '戶外'} {formatCourts(court.courts_count)}，{court.fee === 'free' ? '免費' : '付費'}
            </span>
          </span>
          <span className="mt-1.5 flex flex-wrap items-center gap-x-4">
            {court.status ? <CourtStatusChip status={court.status} /> : <OpenNowBadge openingHours={court.opening_hours} />}
            {court.type !== 'indoor' && <WeatherBadge lat={court.location.lat} lng={court.location.lng} weather={weatherMap.get(weatherKey(court.location.lat, court.location.lng))} />}
          </span>
        </button>
        {on && (
          <div className="px-3 pb-4">
            <p className="text-[15px] leading-relaxed">{court.location.address}</p>
            <p className="mt-3 flex flex-wrap gap-2">
              <Link to={`/courts/${courtSlug(court.id)}`} className="inline-flex h-11 items-center rounded-full bg-ink px-5 font-bold text-white hover:bg-deck">
                詳細介紹
              </Link>
              <a href={maps} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center rounded-full bg-ball px-5 font-bold hover:bg-white">
                導航
              </a>
              <a href={`${maps}&travelmode=transit`} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center rounded-full border-2 border-ink px-4 font-bold hover:bg-white">
                搭車過去
              </a>
              {book && (
                <a href={book} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center rounded-full border-2 border-ink px-4 font-bold hover:bg-white">
                  預約
                </a>
              )}
            </p>
          </div>
        )}
      </li>
    );
  };

  if (loading) return <div className="grid min-h-screen place-items-center text-lg font-bold">球場載入中</div>;

  return (
    <div className="bg-white">
      <SEOHead page="courts" />

      <PageHero title="全台匹克球場地圖" lead={`${stats.total} 座球場，看得到現在有沒有開、會不會下雨。`}>
        <label className="block max-w-md">
          <span className="sr-only">搜尋球場</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="球場名字、地址或縣市"
            className="h-14 w-full rounded-full border-0 bg-white px-6 text-[17px] text-ink outline-none placeholder:text-neutral-500 focus:ring-4 focus:ring-ball"
          />
        </label>
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-bold">
          {[
            [`${stats.free} 座免費`, '/courts/free'],
            [`${stats.newCourts} 座新場地`, '/courts/updates'],
            ['走進 3D 球場', '/court-tour'],
          ].map(([l, to]) => (
            <Link key={to} to={to} className="py-1 underline decoration-2 underline-offset-4 hover:text-ball">
              {l}
            </Link>
          ))}
        </p>
      </PageHero>

      <div className="sticky top-16 z-30 border-b-[3px] border-ink bg-white">
        <div role="group" aria-label="篩選球場" className="no-scrollbar container mx-auto flex max-w-6xl gap-1.5 overflow-x-auto px-4 py-2.5">
          {toggles.map((x) => (
            <button
              key={x.label}
              type="button"
              title={x.title}
              aria-pressed={x.on}
              onClick={x.set}
              className={`flex h-11 shrink-0 items-center whitespace-nowrap rounded-full px-4 text-base font-bold ${x.on ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}
            >
              {x.label}
            </button>
          ))}
          <label className="relative shrink-0">
            <span className="sr-only">經營類型</span>
            <select
              value={filterOwnership}
              onChange={(e) => setFilterOwnership(e.target.value as typeof filterOwnership)}
              className={`h-11 rounded-full border-0 pl-4 pr-9 text-base font-bold ${filterOwnership !== 'all' ? 'bg-ink text-white' : 'bg-neutral-100'}`}
            >
              <option value="all">誰經營的</option>
              <option value="public">公營</option>
              <option value="private">民營</option>
              <option value="school">學校</option>
              <option value="community">社區</option>
            </select>
          </label>
        </div>
      </div>

      <div className="container mx-auto grid max-w-6xl items-start gap-x-8 px-4 py-6 lg:grid-cols-[1fr_400px]">
        <div className={mapExpanded ? 'fixed inset-0 z-[60]' : 'isolate lg:sticky lg:top-[152px]'}>
          <div className={mapExpanded ? 'h-full w-full bg-white' : 'h-[52vh] min-h-[360px] max-h-[520px] overflow-hidden border-[3px] border-ink bg-white supports-[height:1svh]:h-[52svh] lg:h-[calc(100vh-176px)] lg:max-h-none'}>
            <CourtMap
              courts={filteredCourts}
              selectedCourt={selectedCourt}
              onCourtSelect={setSelectedCourt}
              userLocation={userLocation}
              isLocating={isLocating}
              locationError={locationError}
              onLocate={() => locate()}
              fitSignature={fitSignature}
              initialFit={initialFit}
              boundsFilter={boundsFilter}
              onBoundsFilterChange={handleBoundsFilterChange}
              onBoundsChange={handleBoundsChange}
              isExpanded={mapExpanded}
              onToggleExpand={() => setMapExpanded((v) => !v)}
            />
          </div>
        </div>

        <section aria-label="球場清單" className="mt-7 min-w-0 lg:mt-0">
          {picking ? (
            <>
              <h2 className="font-round text-[30px] leading-tight">先挑一個縣市</h2>
              <ul className="mt-3 border-t-[3px] border-ink">
                {cityCounts.map(({ city, n }) => (
                  <li key={city} className="border-b border-neutral-300">
                    {/* 直接點是在這頁篩選；連結本身指向那個縣市的攻略頁，開新分頁、爬蟲都走得到 */}
                    <Link
                      to={cityPath(city)}
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
                        e.preventDefault();
                        setFilterCity(city);
                      }}
                      className="group flex w-full items-center gap-4 px-1 py-2.5 text-left hover:bg-ball"
                    >
                      <span className="w-[4.2em] shrink-0 text-lg font-bold">{city}</span>
                      {/* 一座球場一顆球 */}
                      <span aria-hidden className="flex min-w-0 flex-1 flex-wrap gap-[3px]">
                        {Array.from({ length: n }, (_, i) => (
                          <span key={i} className="h-[9px] w-[9px] rounded-full bg-deck" />
                        ))}
                      </span>
                      <span className="shrink-0 font-round text-2xl tabular-nums">{n}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              {!cityCounts.length && <p className="py-8 text-lg">沒有符合的球場，少選一個條件試試。</p>}
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                <h2 className="font-round text-[30px] leading-tight" aria-live="polite">
                  {filterCity !== 'all' ? filterCity : sortBy === 'distance' && userLocation ? '離你最近' : boundsFilter ? '地圖範圍內' : '找到'} {listCourts.length} 座
                </h2>
                <p className="flex gap-4 font-bold text-deck">
                  {cityGuide && (
                    <Link to={`/courts/${cityGuide.slug}`} className="py-1 underline decoration-2 underline-offset-4 hover:text-ink">
                      {cityGuide.shortName}攻略
                    </Link>
                  )}
                  {filterCity !== 'all' ? (
                    <button type="button" onClick={() => (setFilterCity('all'), setSelectedCourt(null))} className="py-1 underline decoration-2 underline-offset-4 hover:text-ink">
                      換縣市
                    </button>
                  ) : (
                    hasActiveFilters && (
                      <button type="button" onClick={clearFilters} className="py-1 underline decoration-2 underline-offset-4 hover:text-ink">
                        清除條件
                      </button>
                    )
                  )}
                </p>
              </div>
              <ul className="mt-3 border-t-[3px] border-ink">{listCourts.slice(0, shown).map(renderCourt)}</ul>
              {listCourts.length > shown && (
                <button type="button" onClick={() => setShown((n) => n + PAGE)} className="mt-5 h-12 rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
                  再看 {Math.min(PAGE, listCourts.length - shown)} 座
                </button>
              )}
              {!listCourts.length && (
                <p className="py-8 text-lg">
                  {boundsFilter ? '這個地圖範圍裡沒有球場。把地圖拉遠，或關掉「只看地圖範圍」。' : '沒有符合的球場，少選一個條件試試。'}
                </p>
              )}
            </>
          )}
          <p className="mt-6 text-[15px] text-neutral-600">
            部分資料來自
            <a href="https://pickleball.org.tw/stadium/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
              中華民國匹克球協會
            </a>
            ，由本站逐一查證。
          </p>
        </section>
      </div>

      {/* 完整目錄：上面的清單要先選縣市才看得到，這裡一次列完 */}
      {!!courtsData && (
        <details className="group container mx-auto mb-16 mt-12 max-w-6xl px-4">
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 border-y-[3px] border-ink py-3 hover:bg-kitchen-light [&::-webkit-details-marker]:hidden">
            <h2 className="font-round text-[24px] leading-tight md:text-[32px]">全部 {courtsData.courts.length} 座球場</h2>
            <span aria-hidden className="relative h-6 w-11 shrink-0 rounded-full bg-neutral-200 transition-colors group-open:bg-turf">
              <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full border-2 border-ink bg-ball transition-transform duration-200 group-open:translate-x-5" />
            </span>
          </summary>
          <div className="gap-x-10 pt-6 sm:columns-2 lg:columns-3">
            {directory.map(({ city, courts }) => (
              <section key={city} className="mb-8">
                <h3 className="break-after-avoid border-b border-neutral-300 pb-1.5 font-round text-xl">
                  <Link to={cityPath(city)} className="underline-offset-4 hover:underline">
                    {city}匹克球場
                  </Link>
                </h3>
                <ul>
                  {courts.map((c) => (
                    <li key={c.id}>
                      <Link to={`/courts/${courtSlug(c.id)}`} className="flex min-h-[44px] items-center py-1.5 leading-snug underline-offset-4 hover:underline">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </details>
      )}

      {/* 社群補漏入口：場地由本站人工盤查，靠球友回報缺漏 */}
      {(NEW_COURT_FORM_URL || REPORT_FORM_URL) && (
        <section className="mt-10 bg-ball">
          <div className="container mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-10 gap-y-5 px-4 py-10">
            <div>
              <h2 className="font-round text-[32px] leading-tight md:text-[44px]">找不到你常去的球場？</h2>
              <p className="mt-2 max-w-[34em] text-[17px] leading-relaxed">新開的、搬走的，總有來不及跟上的。你回報一次，下一個人就少跑一趟。</p>
            </div>
            <p className="flex flex-wrap gap-2.5">
              {NEW_COURT_FORM_URL && (
                <a href={NEW_COURT_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
                  新增球場
                </a>
              )}
              {REPORT_FORM_URL && (
                <a href={REPORT_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[17px] font-bold hover:bg-ink hover:text-white">
                  回報資料有誤
                </a>
              )}
            </p>
          </div>
        </section>
      )}

      {/* 行動版底部快覽面板：桌面版由地圖 popup 呈現，lg 以上隱藏 */}
      <div className="lg:hidden">
        <CourtQuickSheet
          court={selectedCourt}
          weather={selectedCourt ? weatherMap.get(weatherKey(selectedCourt.location.lat, selectedCourt.location.lng)) : undefined}
          distanceLabel={selectedCourt && courtDistance(selectedCourt) !== null ? formatDistance(courtDistance(selectedCourt)!) : undefined}
          onClose={() => setSelectedCourt(null)}
        />
      </div>
    </div>
  );
};

export default Courts;
