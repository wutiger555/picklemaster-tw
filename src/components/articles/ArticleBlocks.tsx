/**
 * 專欄文章可嵌入的互動元件。
 *
 * 文章的 section 除了 HTML 內文外，可再掛一個 block（圖表、挑拍、真實球拍等）。
 * 需要球拍資料的區塊都直接讀資料庫，不另外維護一份。數值都附文字，不只靠顏色分辨。
 */
import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { getArchetype, getPaddleBySlug } from '../../data/paddleDatabase';
import PaddleVisual from '../equipment/PaddleVisual';
import PickThree from '../equipment/PickThree';
import RatingBars from '../equipment/RatingBars';

/* ===== 型別 ===== */
export type ArticleBlock =
  | { type: 'paddle-quiz' }
  | { type: 'thickness-explorer' }
  | { type: 'swing-weight-scale' }
  | { type: 'price-tiers' }
  | { type: 'face-decoder' }
  | { type: 'core-timeline' }
  | { type: 'paddle-cards'; slugs: string[]; caption?: string }
  | { type: 'checklist'; title: string; items: { label: string; hint?: string }[] }
  | { type: 'do-dont'; dos: string[]; donts: string[] }
  | { type: 'callout'; tone: 'tip' | 'warn' | 'info'; title: string; body: string };


const Box = ({ title, note, children }: { title: string; note?: string; children: ReactNode }) => (
  <div className="not-prose my-12 border-t-[5px] border-ink pt-5">
    <h3 className="font-round text-[26px] leading-tight md:text-[32px]">{title}</h3>
    {note && <p className="mt-2 text-[17px] leading-relaxed">{note}</p>}
    <div className="mt-6">{children}</div>
  </div>
);
const PILL = (on: boolean) => `h-11 rounded-full px-5 font-bold ${on ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`;

/* ===== 厚度比較 ===== */
const THICKNESS = [
  { mm: 13, label: '13mm', dwell: 25, feel: '出球最快、回饋最直接', good: '力量取向、快速平抽', bad: '小球容錯低，需自帶手感' },
  { mm: 14, label: '14mm', dwell: 45, feel: '力量與手感的折衷', good: '進攻型的主流厚度，揮速快', bad: '控球仍不如 16mm' },
  { mm: 16, label: '16mm', dwell: 72, feel: '停留明顯較長，能「留住」球一瞬間', good: '市場主流，新手最保險', bad: '出球速度不如薄芯' },
  { mm: 20, label: '20mm', dwell: 100, feel: '極長停留，小球黏拍感最強', good: '網前控制力最佳', bad: '要自帶揮速才打得出力量' },
];

const ThicknessExplorer = () => {
  const [sel, setSel] = useState(2);
  const t = THICKNESS[sel];
  return (
    <Box title="厚度差幾公釐，差在哪" note="點一個厚度看看。">
      <div className="flex items-end gap-2 md:gap-5" role="group" aria-label="核心厚度">
        {THICKNESS.map((x, i) => (
          <button key={x.mm} type="button" aria-pressed={i === sel} onClick={() => setSel(i)} className="group flex-1 text-center">
            <svg viewBox="0 0 100 130" className="mx-auto block w-full max-w-[120px]" aria-hidden>
              <rect x={50 - x.mm * 1.6} y={4} width={x.mm * 3.2} height={122} rx={8} fill={i === sel ? '#E4F03F' : '#EEF1F4'} stroke="#10263D" strokeWidth={5} />
              <path d={Array.from({ length: 8 }, (_, k) => `M${50 - x.mm * 1.6 + 7} ${18 + k * 13.5}h${x.mm * 3.2 - 14}`).join('')} stroke="#10263D" strokeOpacity={i === sel ? 0.8 : 0.25} strokeWidth={3} />
            </svg>
            <span className={`mt-2 inline-block font-round text-xl ${i === sel ? 'underline decoration-[3px] underline-offset-4' : ''}`}>{x.mm} 公釐</span>
          </button>
        ))}
      </div>
      <dl aria-live="polite" className="mt-6 grid gap-x-8 gap-y-3 text-[17px] leading-relaxed sm:grid-cols-3">
        {[
          ['手感', t.feel],
          ['適合', t.good],
          ['代價', t.bad],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="font-bold">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </Box>
  );
};

/* ===== 揮重 ===== */
const SW_BANDS = [
  { label: '新手', from: 105, to: 115, color: '#7CC0E6', note: '揮動輕鬆、手速快，網前反應得過來' },
  { label: '中階', from: 112, to: 118, color: '#E4F03F', note: '力量與靈活的平衡點' },
  { label: '進階', from: 115, to: 122, color: '#F26444', note: '穿透力強、穩定，但需要體能支撐' },
];

const SwingWeightScale = () => {
  const MIN = 102;
  const MAX = 125;
  const pct = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;
  return (
    <Box title="揮重多少適合你" note="揮重是揮起來有多沉，跟放在秤上的重量不一樣。範圍會重疊，這是建議，不是硬規定。">
      <div className="space-y-2">
        {SW_BANDS.map((b) => (
          <div key={b.label} className="relative h-12 bg-neutral-100">
            <span className="absolute inset-y-0 flex items-center justify-between gap-2 border-[3px] border-ink px-3 font-bold" style={{ left: `${pct(b.from)}%`, width: `${pct(b.to) - pct(b.from)}%`, background: b.color }}>
              {b.label}
            </span>
          </div>
        ))}
      </div>
      <div className="relative mt-2 h-7" aria-hidden>
        {[105, 110, 115, 120].map((v) => (
          <span key={v} className="absolute -translate-x-1/2 text-[15px] tabular-nums" style={{ left: `${pct(v)}%` }}>
            {v}
          </span>
        ))}
      </div>
      <dl className="mt-4 text-[17px] leading-relaxed">
        {SW_BANDS.map((b) => (
          <div key={b.label} className="flex flex-wrap gap-x-4 border-t border-neutral-300 py-2.5">
            <dt className="font-bold">
              {b.label} {b.from} 到 {b.to}
            </dt>
            <dd>{b.note}</dd>
          </div>
        ))}
      </dl>
    </Box>
  );
};

/* ===== 價位 ===== */
const TIERS = [
  { range: '1,000–2,000', label: '玻纖入門', get: ['甜蜜點大、容錯高', '輕量好上手', '不容易打壞'], miss: ['旋轉能力弱', '進步後很快想換'], w: 22 },
  { range: '3,000–5,000', label: '入門碳纖', get: ['原始碳纖，旋轉躍升', '熱壓結構出球扎實', '性能約旗艦八成'], miss: ['細節不如旗艦'], w: 55, best: true },
  { range: '6,000–10,000', label: '旗艦', get: ['甜蜜點分布更均勻', '震動控制更好', '最新核心技術'], miss: ['新手感受不到差異', '可能放大技術缺陷'], w: 100 },
];

const PriceTiers = () => (
  <Box title="多花的錢買到什麼" note="三千到五千之後，每多花一千，差別就越來越小。">
    <div className="grid items-end gap-1 sm:grid-cols-3">
      {TIERS.map((t) => (
        <div key={t.range} className={`flex h-full flex-col p-5 ${t.best ? 'bg-ball' : 'bg-kitchen-light'}`}>
          <p className="font-round text-[26px] leading-tight">{t.range.replace('–', ' 到 ')} 元</p>
          <p className="mt-1 font-bold">
            {t.label}
            {t.best && '，最划算'}
          </p>
          <p className="mt-4 text-[17px] leading-relaxed">{t.get.join('、')}。</p>
          <p className="mt-3 border-t-2 border-ink/30 pt-3 leading-relaxed">但是：{t.miss.join('、')}。</p>
        </div>
      ))}
    </div>
  </Box>
);

/* ===== 拍面材質 ===== */
const FACES = [
  { name: '玻璃纖維', spin: 55, power: 75, forgive: 95, note: '彈性高、甜蜜點大，新手友善；旋轉最弱' },
  { name: '石墨', spin: 65, power: 72, forgive: 82, note: '手感細膩、回饋清晰的經典材質' },
  { name: 'T700 碳纖', spin: 85, power: 92, forgive: 80, note: '高模數碳纖，剛性與旋轉兼顧' },
  { name: '原始碳纖', spin: 96, power: 88, forgive: 84, note: '表面不上漆、摩擦力最高，旋轉主流選擇' },
  { name: 'Kevlar 編織', spin: 93, power: 86, forgive: 88, note: '韌性高、形變小，旋轉衰減較慢' },
];
const FaceDecoder = () => {
  const [i, setI] = useState(3);
  const f = FACES[i];
  return (
    <Box title="拍面用什麼做的，差在哪" note="分數只適合互相比，不是實測。">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="拍面材質">
        {FACES.map((x, k) => (
          <button key={x.name} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={PILL(k === i)}>
            {x.name}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="space-y-3">
        {(
          [
            ['旋轉', f.spin],
            ['力量', f.power],
            ['容錯', f.forgive],
          ] as const
        ).map(([k, v]) => (
          <div key={k} className="grid grid-cols-[48px_1fr_36px] items-center gap-3 text-[17px] font-bold">
            <span>{k}</span>
            <span className="relative h-[5px] bg-neutral-300">
              <span className="absolute inset-y-0 left-0 bg-ink transition-[width] duration-300" style={{ width: `${v}%` }} />
              <span className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-ink bg-ball transition-[left] duration-300" style={{ left: `${v}%` }} />
            </span>
            <span className="text-right tabular-nums">{v}</span>
          </div>
        ))}
        <p className="pt-2 text-[17px] leading-relaxed">{f.note}</p>
      </div>
    </Box>
  );
};

/* ===== 核心演進 ===== */
const CORE_ERA = [
  { era: '~2015', name: 'Nomex 紙蜂窩', desc: '出球脆彈、聲音大、震手感明顯。早期主流。' },
  { era: '2016–2022', name: '聚合物蜂窩', desc: '軟硬適中、成本與性能平衡，至今仍最普遍。缺點是會隨時間塌陷衰減。' },
  { era: '2023–', name: '熱壓成型', desc: '整支一體成型、邊框灌注發泡。剛性高、出球彈度大，中高階主流工藝。' },
  { era: '2025–', name: '發泡核心', desc: '以發泡取代蜂窩，甜蜜點分布均勻且不易衰減，耐用度明顯提升。' },
];

const CoreTimeline = () => (
  <Box title="拍子裡面換過四代">
    <ol className="ml-3 border-l-4 border-ink">
      {CORE_ERA.map((e, i) => (
        <li key={e.name} className="relative pb-7 pl-8 last:pb-0">
          <span aria-hidden className={`absolute -left-[16px] top-0.5 h-7 w-7 rounded-full border-4 border-ink ${i === CORE_ERA.length - 1 ? 'bg-ball' : 'bg-white'}`} />
          <p className="tabular-nums">{e.era.replace('~', '到 ').replace(/–$/, ' 起').replace('–', ' 到 ')}</p>
          <p className="font-round text-2xl leading-tight">{e.name}</p>
          <p className="mt-1 text-[17px] leading-relaxed">{e.desc}</p>
        </li>
      ))}
    </ol>
  </Box>
);

/* ===== 真實球拍 ===== */
const PaddleCards = ({ slugs, caption }: { slugs: string[]; caption?: string }) => {
  const items = slugs.map(getPaddleBySlug).filter((p) => !!p);
  if (!items.length) return null;
  return (
    <Box title={caption ?? '文中提到的球拍'}>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 md:gap-x-6">
        {items.map((p) => (
          <li key={p.slug} className="min-w-0">
            <Link to={`/paddles/${p.slug}`} className="group block">
              <span className="flex h-[210px] items-center justify-center bg-neutral-50 group-hover:bg-ball">
                <PaddleVisual paddle={p} className="h-[180px] w-[110px] object-contain mix-blend-multiply" />
              </span>
              <span className="mt-3 block text-[15px]">
                {p.brand}，{getArchetype(p)}
              </span>
              <span className="block text-lg font-bold leading-snug group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{p.model}</span>
              <span className="block font-bold tabular-nums">{p.priceTWD.toLocaleString()} 元</span>
            </Link>
            <div className="mt-3 hidden md:block">
              <RatingBars rating={p.rating} />
            </div>
          </li>
        ))}
      </ul>
    </Box>
  );
};

/* ===== 可勾選清單 ===== */
const Checklist = ({ title, items }: { title: string; items: { label: string; hint?: string }[] }) => {
  const [done, setDone] = useState<Set<number>>(new Set());
  const toggle = (i: number) =>
    setDone((p) => {
      const n = new Set(p);
      if (!n.delete(i)) n.add(i);
      return n;
    });
  return (
    <Box title={title} note={done.size === items.length ? '都打勾了。' : `打勾 ${done.size} 項，共 ${items.length} 項`}>
      <div className="border-t border-neutral-300">
        {items.map((it, i) => (
          <label key={i} className="flex cursor-pointer gap-4 border-b border-neutral-300 py-4 hover:bg-kitchen-light">
            <input type="checkbox" checked={done.has(i)} onChange={() => toggle(i)} className="peer sr-only" />
            <span aria-hidden className={`mt-0.5 h-7 w-7 shrink-0 rounded-full border-[3px] border-ink peer-focus-visible:ring-4 peer-focus-visible:ring-deck ${done.has(i) ? 'bg-ball' : 'bg-white'}`} />
            <span className="min-w-0 text-[17px] leading-relaxed">
              <span className="block font-bold">{it.label}</span>
              {it.hint && <span className="block">{it.hint}</span>}
            </span>
          </label>
        ))}
      </div>
    </Box>
  );
};

/* ===== 該做／不該做 ===== */
const DoDont = ({ dos, donts }: { dos: string[]; donts: string[] }) => (
  <div className="not-prose my-12 grid gap-1 sm:grid-cols-2">
    {[
      { t: '這樣做', list: dos, cls: 'bg-turf text-white', dot: 'bg-ball' },
      { t: '別這樣做', list: donts, cls: 'bg-neutral-100', dot: 'bg-rally' },
    ].map((c) => (
      <div key={c.t} className={`p-6 ${c.cls}`}>
        <h3 className="font-round text-[26px] leading-tight">{c.t}</h3>
        <ul className="mt-4 space-y-3 text-[17px] leading-relaxed">
          {c.list.map((d) => (
            <li key={d} className="flex gap-3">
              <span aria-hidden className={`mt-2 h-3 w-3 shrink-0 rounded-full border-2 border-ink ${c.dot}`} />
              {d}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

/* ===== 提示框 ===== */
const TONE = { tip: 'bg-ball', warn: 'bg-rally', info: 'bg-kitchen-light' };
const Callout = ({ tone, title, body }: { tone: 'tip' | 'warn' | 'info'; title: string; body: string }) => (
  <aside className={`not-prose my-12 p-6 text-ink md:p-8 ${TONE[tone]}`}>
    <h3 className="font-round text-[24px] leading-tight md:text-[28px]">{title}</h3>
    <p className="mt-3 text-[17px] leading-[1.8]">{body}</p>
  </aside>
);

/* ===== 分派 ===== */
const ArticleBlockRenderer = ({ block }: { block: ArticleBlock }) => {
  switch (block.type) {
    case 'paddle-quiz': return <Box title="回答四題，挑三支"><PickThree /></Box>;
    case 'thickness-explorer': return <ThicknessExplorer />;
    case 'swing-weight-scale': return <SwingWeightScale />;
    case 'price-tiers': return <PriceTiers />;
    case 'face-decoder': return <FaceDecoder />;
    case 'core-timeline': return <CoreTimeline />;
    case 'paddle-cards': return <PaddleCards slugs={block.slugs} caption={block.caption} />;
    case 'checklist': return <Checklist title={block.title} items={block.items} />;
    case 'do-dont': return <DoDont dos={block.dos} donts={block.donts} />;
    case 'callout': return <Callout tone={block.tone} title={block.title} body={block.body} />;
    default: return null;
  }
};

export default ArticleBlockRenderer;
