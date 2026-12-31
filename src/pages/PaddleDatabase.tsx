import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import {
  PADDLE_DATABASE, PADDLE_BRANDS, PADDLE_LEVELS, PADDLE_TAGS, MAX_COMPARE, getPaddleBySlug,
  getPurchaseChannels, hasAffiliate, getArchetype, ARCHETYPE_INFO, PADDLE_ARCHETYPES, PADDLE_ORIGINS, thicknessMm, weightOz,
  type Paddle,
} from '../data/paddleDatabase';
import BuyLinks from '../components/equipment/BuyLinks';
import PaddleMap from '../components/equipment/PaddleMap';
import PaddleVisual from '../components/equipment/PaddleVisual';
import PaddleCompareSheet from '../components/equipment/PaddleCompareSheet';
import RatingBars from '../components/equipment/RatingBars';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';

const avg = (p: Paddle) => (p.rating.power + p.rating.control + p.rating.spin + p.rating.forgiveness) / 4;
const PAGE = 12;

const FEATURED: { slug: string; title: string; reason: string }[] = [
  { slug: 'niupipo-mx07', title: '第一支拍', reason: '一千多元，先打再說' },
  { slug: 'ronbus-r1-16', title: '最划算', reason: '碳纖拍面，價錢不到旗艦一半' },
  { slug: 'selkirk-luxx-control-air-invikta', title: '最好控', reason: '20mm 厚芯，網前小球很穩' },
  { slug: 'joola-perseus-pro-v-14mm', title: '最有力', reason: '力量 98 分，全資料庫最高' },
  { slug: 'honolulu-j2k', title: '最多人問', reason: 'Kevlar 編織拍面的話題款' },
  { slug: 'paddletek-bantam-alw-c', title: '球后同款', reason: 'Anna Leigh Waters 用的' },
];

const SCENARIOS: { id: string; label: string; desc: string; filter: (p: Paddle) => boolean; sort: (a: Paddle, b: Paddle) => number }[] = [
  { id: 'newbie', label: '我是新手', desc: '先看容錯：打歪了，球還是過得去。', filter: (p) => p.level === '新手', sort: (a, b) => b.rating.forgiveness - a.rating.forgiveness },
  { id: 'budget', label: '三千元以內', desc: '從最便宜的排起。', filter: (p) => p.priceTWD <= 3000, sort: (a, b) => a.priceTWD - b.priceTWD },
  { id: 'comfort', label: '手肘不舒服', desc: '震動小、甜蜜點大。', filter: (p) => p.rating.forgiveness >= 90 || (p.tags?.includes('護肘友善') ?? false), sort: (a, b) => b.rating.forgiveness - a.rating.forgiveness },
  { id: 'attack', label: '愛進攻', desc: '力量 93 分以上。', filter: (p) => p.rating.power >= 93, sort: (a, b) => b.rating.power - a.rating.power },
  { id: 'control', label: '愛打網前', desc: '控球 93 分以上。', filter: (p) => p.rating.control >= 93, sort: (a, b) => b.rating.control - a.rating.control },
  { id: 'tw-buy', label: '台灣買得到', desc: '有台灣官方通路、實體店或蝦皮現貨。', filter: (p) => getPurchaseChannels(p.brand).some((c) => c.type !== 'global') || hasAffiliate(p), sort: (a, b) => avg(b) - avg(a) },
  { id: 'xhs', label: '小紅書熱門', desc: '社群上最常被曬的那幾支。', filter: (p) => p.tags?.includes('小紅書熱門') ?? false, sort: (a, b) => avg(b) - avg(a) },
];

const THICKNESS_BANDS: { id: string; label: string; test: (p: Paddle) => boolean }[] = [
  { id: 'thin', label: '13mm 以下', test: p => thicknessMm(p) > 0 && thicknessMm(p) <= 13 },
  { id: 'mid', label: '14mm', test: p => thicknessMm(p) > 13 && thicknessMm(p) < 15 },
  { id: 'std', label: '16mm', test: p => thicknessMm(p) >= 15 && thicknessMm(p) < 18 },
  { id: 'thick', label: '18mm 以上', test: p => thicknessMm(p) >= 18 },
];

const WEIGHT_BANDS: { id: string; label: string; test: (p: Paddle) => boolean }[] = [
  { id: 'light', label: '輕，7.7oz 以下', test: p => weightOz(p) > 0 && weightOz(p) < 7.7 },
  { id: 'mid', label: '中，7.7 到 8.0oz', test: p => weightOz(p) >= 7.7 && weightOz(p) <= 8.0 },
  { id: 'heavy', label: '重，8.0oz 以上', test: p => weightOz(p) > 8.0 },
];

const FACE_GROUPS: { id: string; label: string; test: (p: Paddle) => boolean }[] = [
  { id: 'raw', label: '原始碳纖', test: p => p.face.includes('Raw Carbon') },
  { id: 't700', label: 'T700 碳纖', test: p => p.face.includes('T700') },
  { id: 'kevlar', label: 'Kevlar', test: p => p.face.includes('Kevlar') },
  { id: 'glass', label: '玻纖／複合', test: p => p.face.includes('玻璃纖維') || p.face.includes('FiberFlex') || p.face.includes('複合') },
  { id: 'graphite', label: '石墨', test: p => p.face.includes('石墨') },
];

const CORE_GROUPS: { id: string; label: string; test: (p: Paddle) => boolean }[] = [
  { id: 'thermo', label: '熱壓成型', test: p => p.core.includes('Thermoformed') },
  { id: 'foam', label: '發泡芯', test: p => p.core.includes('Foam') },
  { id: 'poly', label: '聚合物蜂窩', test: p => p.core.includes('Polymer') },
  { id: 'other', label: '其他（碳芯／Nomex／避震）', test: p => p.core.includes('Carbon') || p.core.includes('Nomex') || p.core.includes('Kinetic') },
];

/** 進階條件：全部收成下拉選單 */
const FILTERS: { id: string; label: string; options: { v: string; l: string; test: (p: Paddle) => boolean }[] }[] = [
  { id: 'brand', label: '品牌', options: PADDLE_BRANDS.map((b) => ({ v: b, l: b, test: (p) => p.brand === b })) },
  { id: 'level', label: '程度', options: PADDLE_LEVELS.map((b) => ({ v: b, l: b, test: (p) => p.level === b })) },
  { id: 'arch', label: '拍型', options: PADDLE_ARCHETYPES.map((b) => ({ v: b, l: b, test: (p) => getArchetype(p) === b })) },
  { id: 'thick', label: '厚度', options: THICKNESS_BANDS.map((b) => ({ v: b.id, l: b.label, test: b.test })) },
  { id: 'weight', label: '重量', options: WEIGHT_BANDS.map((b) => ({ v: b.id, l: b.label, test: b.test })) },
  { id: 'face', label: '拍面', options: FACE_GROUPS.map((b) => ({ v: b.id, l: b.label, test: b.test })) },
  { id: 'core', label: '核心', options: CORE_GROUPS.map((b) => ({ v: b.id, l: b.label, test: b.test })) },
  { id: 'origin', label: '哪國品牌', options: PADDLE_ORIGINS.map((b) => ({ v: b, l: b, test: (p) => p.origin === b })) },
  { id: 'tag', label: '標籤', options: PADDLE_TAGS.map((b) => ({ v: b, l: b, test: (p) => p.tags?.includes(b) ?? false })) },
];

const PaddleDatabasePage = () => {
  const [scene, setScene] = useState('');
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'low' | 'high'>('rating');
  const [picked, setPicked] = useState(FEATURED[1].slug);
  const [shown, setShown] = useState(PAGE);
  const [compare, setCompare] = useState<string[]>([]);
  const [showCompare, setShowCompare] = useState(false);
  const minPrice = Math.min(...PADDLE_DATABASE.map((p) => p.priceTWD));
  const scenario = SCENARIOS.find((s) => s.id === scene);

  const list = useMemo(() => {
    const q = search.trim().toLowerCase();
    const tests = FILTERS.map((f) => f.options.find((o) => o.v === picks[f.id])?.test).filter(Boolean) as ((p: Paddle) => boolean)[];
    if (scenario) tests.push(scenario.filter);
    if (q) tests.push((p) => `${p.brand} ${p.model}`.toLowerCase().includes(q));
    const sorts = { rating: (a: Paddle, b: Paddle) => avg(b) - avg(a), low: (a: Paddle, b: Paddle) => a.priceTWD - b.priceTWD, high: (a: Paddle, b: Paddle) => b.priceTWD - a.priceTWD };
    return PADDLE_DATABASE.filter((p) => tests.every((t) => t(p))).sort(sortBy === 'rating' && scenario ? scenario.sort : sorts[sortBy]);
  }, [scenario, picks, search, sortBy]);
  const shownSet = useMemo(() => new Set(list.map((p) => p.slug)), [list]);
  const nFilters = Object.values(picks).filter(Boolean).length;
  const cur = (shownSet.has(picked) ? getPaddleBySlug(picked) : list[0]) ?? getPaddleBySlug(picked)!;
  const comparing = compare.map((s) => getPaddleBySlug(s)).filter(Boolean) as Paddle[];

  const toggle = (slug: string) => setCompare((c) => (c.includes(slug) ? c.filter((s) => s !== slug) : c.length >= MAX_COMPARE ? c : [...c, slug]));
  const remove = (slug: string) =>
    setCompare((c) => {
      const next = c.filter((s) => s !== slug);
      if (next.length < 2) setShowCompare(false);
      return next;
    });
  const CompareButton = ({ slug, dark }: { slug: string; dark?: boolean }) => {
    const on = compare.includes(slug);
    return (
      <button
        type="button"
        aria-pressed={on}
        disabled={!on && compare.length >= MAX_COMPARE}
        onClick={() => toggle(slug)}
        className={`h-11 shrink-0 rounded-full px-4 font-bold disabled:opacity-40 ${on ? 'bg-ball text-ink' : dark ? 'bg-ink text-white hover:bg-deck' : 'bg-neutral-100 hover:bg-ball'}`}
      >
        {on ? '取消比較' : '加入比較'}
      </button>
    );
  };

  return (
    <div className="bg-white">
      <SEOHead page="paddle-database" />
      <PageHero title="匹克球拍資料庫" lead={`${PADDLE_BRANDS.length} 個品牌、${PADDLE_DATABASE.length} 支球拍，最低 ${minPrice.toLocaleString()} 元。挑 2 到 ${MAX_COMPARE} 支可以擺在一起比。`} />

      <section className="container mx-auto max-w-6xl px-4 pt-12 md:pt-16" aria-labelledby="six">
        <h2 id="six" className="font-round text-[34px] leading-tight md:text-5xl">
          懶得挑，就看這六支
        </h2>
        <ul className="no-scrollbar -mx-4 mt-6 flex gap-1 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-6 md:gap-4 md:px-0">
          {FEATURED.map((f) => {
            const p = getPaddleBySlug(f.slug);
            if (!p) return null;
            return (
              <li key={f.slug} className="w-[43vw] shrink-0 md:w-auto">
                <Link to={`/paddles/${p.slug}`} className="group block">
                  <span className="block font-round text-[26px] leading-tight">{f.title}</span>
                  <span className="mt-3 flex h-[210px] items-end justify-center border-b-[5px] border-ink pb-3">
                    <PaddleVisual paddle={p} className="h-[184px] w-[112px] origin-bottom object-contain transition-transform duration-300 group-hover:-rotate-6" />
                  </span>
                  <span className="mt-3 block font-bold leading-snug group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{p.model}</span>
                  <span className="mt-1 block text-[15px] leading-snug">{f.reason}</span>
                  <span className="mt-1 block font-bold tabular-nums">{p.priceTWD.toLocaleString()} 元</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20" aria-labelledby="map">
        <h2 id="map" className="font-round text-[34px] leading-tight md:text-5xl">
          {PADDLE_DATABASE.length} 支球拍，站在哪裡
        </h2>
        <p className="mt-3 max-w-[36em] text-[17px] leading-relaxed">越往右越好控，越往上越有力。先按下面的條件，剩下的點開來看。</p>
        <div role="group" aria-label="依需求挑" className="no-scrollbar -mx-4 mt-5 flex gap-1.5 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
          {SCENARIOS.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={scene === s.id}
              onClick={() => (setScene(scene === s.id ? '' : s.id), setShown(PAGE))}
              className={`h-11 shrink-0 rounded-full px-4 text-base font-bold ${scene === s.id ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <details className="group mt-3">
          <summary className="inline-flex h-11 cursor-pointer list-none items-center font-bold text-deck underline decoration-2 underline-offset-4 [&::-webkit-details-marker]:hidden">更多條件{nFilters > 0 && `（用了 ${nFilters} 個）`}</summary>
          <div className="mt-2 grid grid-cols-2 gap-2.5 md:grid-cols-5">
            <label className="col-span-2 md:col-span-1">
              <span className="text-[15px] font-bold">型號</span>
              <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="例如 Perseus" className="mt-1 h-12 w-full border-2 border-ink px-3 text-base" />
            </label>
            {FILTERS.map((f) => (
              <label key={f.id}>
                <span className="text-[15px] font-bold">{f.label}</span>
                <select value={picks[f.id] ?? ''} onChange={(e) => setPicks((p) => ({ ...p, [f.id]: e.target.value }))} className={`mt-1 h-12 w-full border-2 border-ink px-2 text-base ${picks[f.id] ? 'bg-ball font-bold' : 'bg-white'}`}>
                  <option value="">不限</option>
                  {f.options.map((o) => (
                    <option key={o.v} value={o.v}>
                      {o.l}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </details>

        <div className="mt-5 grid items-start gap-8 lg:grid-cols-[1fr_400px]">
          <PaddleMap all={PADDLE_DATABASE} shown={shownSet} picked={cur.slug} onPick={setPicked} />
          <article aria-live="polite" className="border-t-[5px] border-ink pt-5">
            <div className="flex gap-5">
              <PaddleVisual paddle={cur} className="h-[170px] w-[104px] shrink-0 object-contain" />
              <div className="min-w-0">
                <p className="font-bold">{cur.brand}</p>
                <h3 className="font-round text-[28px] leading-[1.12]">{cur.model}</h3>
                <p className="mt-2 text-xl font-bold tabular-nums">{cur.priceTWD.toLocaleString()} 元</p>
                <p className="text-[15px]">
                  {getArchetype(cur)}，{cur.weight}，{cur.thickness}
                </p>
              </div>
            </div>
            <p className="my-4 leading-relaxed">{ARCHETYPE_INFO[getArchetype(cur)].desc}</p>
            <RatingBars rating={cur.rating} />
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to={`/paddles/${cur.slug}`} className="inline-flex h-11 items-center rounded-full bg-ink px-5 font-bold text-white hover:bg-deck">
                完整規格
              </Link>
              <CompareButton slug={cur.slug} />
            </div>
            <div className="mt-5">
              <BuyLinks paddle={cur} />
            </div>
          </article>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 pb-24" aria-labelledby="list">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-[3px] border-ink pb-4">
          <h2 id="list" className="font-round text-[34px] leading-tight md:text-5xl" aria-live="polite">
            {scenario ? scenario.label : '全部'} {list.length} 支
          </h2>
          <label className="flex items-center gap-2 font-bold">
            排序
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)} className="h-11 border-2 border-ink bg-white px-2 text-base">
              <option value="rating">{scenario ? '最符合' : '總分高'}</option>
              <option value="low">便宜的先</option>
              <option value="high">貴的先</option>
            </select>
          </label>
        </div>
        {scenario && <p className="mt-3 text-[17px]">{scenario.desc}</p>}
        <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
          {list.slice(0, shown).map((p) => (
            <li key={p.slug} className="flex flex-col">
              <Link to={`/paddles/${p.slug}`} className="group block">
                <span className="flex h-[210px] items-center justify-center bg-neutral-50 group-hover:bg-ball">
                  <PaddleVisual paddle={p} className="h-[180px] w-[110px] object-contain mix-blend-multiply transition-transform duration-300 group-hover:-rotate-6" />
                </span>
                <span className="mt-3 block text-[15px]">
                  {p.brand}，{getArchetype(p)}
                </span>
                <span className="block text-lg font-bold leading-snug group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{p.model}</span>
                {p.discontinued && <span className="block text-[15px] text-rally-dark">已有新一代</span>}
                <span className="mt-0.5 block font-bold tabular-nums">{p.priceTWD.toLocaleString()} 元</span>
              </Link>
              <div className="mt-auto pt-2.5">
                <CompareButton slug={p.slug} />
              </div>
            </li>
          ))}
        </ul>
        {!list.length && (
          <p className="py-10 text-lg">
            沒有符合的球拍。
            <button type="button" onClick={() => (setScene(''), setPicks({}), setSearch(''))} className="font-bold text-deck underline underline-offset-4">
              清掉所有條件
            </button>
          </p>
        )}
        {list.length > shown && (
          <button type="button" onClick={() => setShown((n) => n + PAGE)} className="mt-10 h-12 rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
            再看 {Math.min(PAGE, list.length - shown)} 支
          </button>
        )}
        <details className="group mt-12">
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 border-y-[3px] border-ink py-3 hover:bg-kitchen-light [&::-webkit-details-marker]:hidden">
            <h2 className="font-round text-[24px] leading-tight md:text-[32px]">依品牌看全部 {PADDLE_DATABASE.length} 支</h2>
            <span aria-hidden className="relative h-6 w-11 shrink-0 rounded-full bg-neutral-200 transition-colors group-open:bg-turf">
              <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full border-2 border-ink bg-ball transition-transform duration-200 group-open:translate-x-5" />
            </span>
          </summary>
          <div className="gap-x-10 pt-6 sm:columns-2 lg:columns-3">
            {PADDLE_BRANDS.map((b) => (
              <section key={b} className="mb-7 break-inside-avoid">
                <h3 className="border-b border-neutral-300 pb-1.5 font-round text-xl">{b}</h3>
                <ul>
                  {PADDLE_DATABASE.filter((p) => p.brand === b).map((p) => (
                    <li key={p.slug}>
                      <Link to={`/paddles/${p.slug}`} className="flex min-h-[44px] items-center py-1.5 leading-snug underline-offset-4 hover:underline">
                        {p.model}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </details>
        <p className="mt-12 max-w-[46em] text-[15px] leading-relaxed text-neutral-600">四項分數是本站依公開規格、原廠資料和國外評測綜合判讀的相對值，只適合拿來互相比較，不是實驗室量測。價格是台灣行情參考價，實際以店家為準。</p>
      </section>

      {compare.length > 0 && !showCompare && (
        <div className="fixed inset-x-0 bottom-0 z-50 border-t-4 border-white bg-ink text-white">
          <div className="container mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
            <ul className="flex min-w-0 flex-1 gap-2">
              {comparing.map((p) => (
                <li key={p.slug}>
                  <button type="button" onClick={() => remove(p.slug)} aria-label={`拿掉 ${p.model}`} title={`拿掉 ${p.model}`} className="grid h-14 w-12 place-items-center bg-white hover:bg-rally">
                    <PaddleVisual paddle={p} className="h-12 w-9 object-contain" />
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" disabled={compare.length < 2} onClick={() => setShowCompare(true)} className="h-12 shrink-0 rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white disabled:bg-white/20 disabled:text-white">
              {compare.length < 2 ? '再挑一支' : `比較 ${compare.length} 支`}
            </button>
          </div>
        </div>
      )}
      <AnimatePresence>{showCompare && comparing.length >= 2 && <PaddleCompareSheet paddles={comparing} onClose={() => setShowCompare(false)} onRemove={remove} />}</AnimatePresence>
    </div>
  );
};

export default PaddleDatabasePage;
