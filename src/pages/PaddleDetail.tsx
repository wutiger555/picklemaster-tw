import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PADDLE_DATABASE, getPaddleBySlug, getArchetype, ARCHETYPE_INFO, getThicknessClass, getWeightClass,
  getFaceNote, getCoreNote, getSwingWeightBand, thicknessMm,
  type Paddle, priceText } from '../data/paddleDatabase';
import PaddleVisual from '../components/equipment/PaddleVisual';
import BuyLinks from '../components/equipment/BuyLinks';
import RatingBars from '../components/equipment/RatingBars';
import SEOHead from '../components/common/SEOHead';

const H2 = 'font-round text-[32px] leading-tight md:text-[44px]';
const avgRating = (p: Paddle) =>
  (p.rating.power + p.rating.control + p.rating.spin + p.rating.forgiveness) / 4;

const SpecRow = ({ label, value, note }: { label: string; value: string; note?: string }) => (
  <div className="grid gap-x-8 gap-y-1 border-b border-neutral-300 py-4 md:grid-cols-[150px_260px_1fr]">
    <dt className="font-bold">{label}</dt>
    <dd className="font-round text-xl leading-snug">{value}</dd>
    <dd className="leading-relaxed text-neutral-700">{note}</dd>
  </div>
);

const PaddleDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const paddle = slug ? getPaddleBySlug(slug) : undefined;

  // 相似球拍：同拍型定位、厚度接近、排除自己
  const similar = useMemo(() => {
    if (!paddle) return [];
    const arch = getArchetype(paddle);
    const mm = thicknessMm(paddle);
    return PADDLE_DATABASE
      .filter(p => p.slug !== paddle.slug && getArchetype(p) === arch)
      .sort((a, b) => Math.abs(thicknessMm(a) - mm) - Math.abs(thicknessMm(b) - mm))
      .slice(0, 3);
  }, [paddle]);

  if (!paddle) {
    return (
      <div className="grid min-h-[60vh] place-content-center gap-4 px-4 text-center">
        <h1 className="font-round text-3xl">找不到這支球拍</h1>
        <Link to="/paddles" className="font-bold text-deck underline decoration-2 underline-offset-4">回球拍資料庫</Link>
      </div>
    );
  }

  const arch = getArchetype(paddle);
  const info = ARCHETYPE_INFO[arch];
  const thick = getThicknessClass(paddle);
  const wt = getWeightClass(paddle);
  const sw = getSwingWeightBand(paddle);

  const lab = (
    [
      ['揮重', paddle.lab?.swingWeight, '新手 105 到 115，進階 115 到 122'],
      ['扭轉慣量', paddle.lab?.twistWeight, '6.5 以上算很不怕打歪'],
      ['旋轉（每分鐘轉數）', paddle.lab?.spinRPM, ''],
      ['彈性係數', paddle.lab?.pbcor, 'USAP 2026 上限 .43'],
    ] as const
  ).filter((x) => x[1]);

  // 與 scripts/generate-static-pages.cjs 產生的靜態 <title>／description 保持一致，
  // 避免 hydration 後被資料庫總覽頁的通用標題蓋掉（45 支拍會共用同一個標題）。
  const fullName = `${paddle.brand} ${paddle.model}`;
  const seoTitle = `${fullName} 規格與評測｜匹克球拍資料庫`;
  const seoDesc = `${fullName}（${paddle.year}）完整規格：${paddle.shape}、核心 ${paddle.thickness} ${paddle.core}、拍面 ${paddle.face}、重量 ${paddle.weight}。拍型定位、力量控球旋轉容錯四項評比與台灣購買管道一次看。`;

  return (
    <div className="bg-white">
      <SEOHead page="paddle-database" customTitle={seoTitle} customDescription={seoDesc} />

      {/* 球拍站在自己的場上 */}
      <section className="bg-ball">
        <div className="container mx-auto grid max-w-6xl items-end gap-x-12 px-4 pt-8 md:grid-cols-[1fr_380px]">
          <div className="pb-10 md:self-center md:pb-16">
            <p className="text-lg font-bold">
              {paddle.brand}
              {paddle.origin && `（${paddle.origin}）`}，{paddle.year} 年
            </p>
            <h1 className="mt-1 font-round text-[clamp(40px,6.4vw,84px)] leading-[1.02] tracking-[-0.02em]">{paddle.model}</h1>
            {paddle.endorser && <p className="mt-3 text-lg">{paddle.endorser} 用的拍</p>}
            <p className="mt-5 font-round text-[34px] leading-none tabular-nums">{priceText(paddle)}</p>
            <p className="mt-1">{paddle.priceTWD ? `台灣行情參考價${paddle.priceUSD ? `，美國定價 ${paddle.priceUSD} 美元` : ''}` : '美國定價，還沒查到台灣通路'}</p>
            {paddle.discontinued && <p className="mt-4 max-w-[34em] font-bold leading-relaxed">已有新一代或停產。{paddle.discontinuedNote ?? '新品可能不好買，常有清倉價。'}</p>}
          </div>
          <div className="relative flex h-[340px] items-end justify-center md:h-[480px]">
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-full bg-white md:h-[86%]" />
            <PaddleVisual paddle={paddle} className="paddle-in relative mb-5 h-[300px] w-[200px] object-contain md:h-[390px] md:w-[260px]" />
          </div>
        </div>
      </section>

      <section className="container mx-auto grid max-w-6xl gap-x-16 gap-y-12 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h2 className={H2}>打起來像這樣</h2>
          <p className="mb-7 mt-3 text-[17px] leading-relaxed">
            <strong>{arch}。</strong>
            {info.desc}
            {info.play}
          </p>
          <RatingBars rating={paddle.rating} explain />
        </div>
        <div>
          <h2 className={H2}>適合誰</h2>
          <p className="mt-3 text-[17px] leading-relaxed">{paddle.bestFor}</p>
          <ul className="mt-5 space-y-2 text-[17px] leading-relaxed">
            {paddle.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span aria-hidden className="mt-[7px] h-3.5 w-3.5 shrink-0 rounded-full border-2 border-ink bg-ball" />
                {h}
              </li>
            ))}
          </ul>
          {paddle.specialty && <p className="mt-5 text-[17px] leading-relaxed">{paddle.specialty}</p>}
          {paddle.cons && (
            <p className="mt-5 border-l-[5px] border-rally pl-4 text-[17px] leading-relaxed">
              <strong>要注意：</strong>
              {paddle.cons}
            </p>
          )}
          <h2 className={`${H2} mb-4 mt-10`}>哪裡買</h2>
          <BuyLinks paddle={paddle} />
        </div>
      </section>

      {paddle.lab && lab.length > 0 && (
        <section className="bg-ink text-white">
          <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
            <h2 className={H2}>有人量過</h2>
            <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
              {lab.map(([n, v, note]) => (
                <div key={n} className="flex flex-col border-t-2 border-white/40 pt-3">
                  <dt className="order-2 font-bold">{n}</dt>
                  <dd className="order-1 font-round text-[52px] leading-none tabular-nums text-ball">{v}</dd>
                  <dd className="order-3 mt-1 text-[15px] text-white/80">{note}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[15px] text-white/80">{paddle.lab.source ?? '公開實測資料'}</p>
          </div>
        </section>
      )}

      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 className={`${H2} mb-5`}>規格</h2>
        <dl className="border-t-[3px] border-ink">
        <SpecRow label="核心厚度" value={paddle.thickness} note={`${thick.label}。${thick.note}`} />
        <SpecRow label="靜態重量" value={paddle.weight} note={`${wt.label}。${wt.note}`} />
        <SpecRow label="揮重" value={sw.label} note={sw.note} />
        <SpecRow label="拍面材質" value={paddle.face} note={getFaceNote(paddle)} />
        <SpecRow label="核心材質" value={paddle.core} note={getCoreNote(paddle)} />
        <SpecRow
          label="拍形"
          value={paddle.shape}
          note={
            paddle.shape.includes('長型') ? '觸球範圍遠、適合單手反拍與伸展救球，但甜蜜點較窄'
            : paddle.shape.includes('寬型') ? '甜蜜點最大、容錯最好，代價是觸球距離較短'
            : '長型與寬型的折衷，兼顧觸球範圍與甜蜜點'
          }
        />
        <SpecRow label="握把長度" value={paddle.gripLength} note={parseFloat(paddle.gripLength) >= 5.5 ? '5.5" 以上適合雙手反拍' : '標準長度，單手反拍為主的球員足夠'} />
        <SpecRow label="握把粗細" value={paddle.gripSize} note={parseFloat(paddle.gripSize) <= 4.125 ? '偏細，適合手掌較小者；也可自行加纏帶加粗' : '標準粗細'} />
        <SpecRow label="USAP 認證" value={paddle.usapApproved ? '通過' : '未認證'} note={paddle.usapApproved ? '可用於 USAP 認證賽事。PBCoR 上限自 2025-11-01 起為 .43；2026-10-01 起新送測球拍另須通過轉速測試' : '打 USAP 認證賽事不能用。有些賽事也收 UPA-A 認證的球拍，報名前先看規程'} />
        </dl>
        <p className="mt-6 max-w-[46em] text-[15px] leading-relaxed text-neutral-600">
          四項分數（綜合 {Math.round(avgRating(paddle))} 分）是本站依公開規格、原廠資料和國外評測綜合判讀的相對值，只適合互相比較，不是實驗室量測。每個人手感不同，能試打就先試打。
        </p>
      </section>

      {similar.length > 0 && (
        <section className="container mx-auto max-w-6xl px-4 pb-20">
          <h2 className={`${H2} mb-6`}>同樣是{arch}</h2>
          <ul className="grid grid-cols-3 gap-3 md:gap-8">
            {similar.map((p) => (
              <li key={p.slug} className="min-w-0">
                <Link to={`/paddles/${p.slug}`} className="group block">
                  <span className="flex h-[170px] items-center justify-center bg-neutral-50 group-hover:bg-ball md:h-[260px]">
                    <PaddleVisual paddle={p} className="h-[140px] w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:-rotate-6 md:h-[220px]" />
                  </span>
                  <span className="mt-3 block text-[15px]">{p.brand}</span>
                  <span className="block break-words text-lg font-bold leading-snug group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{p.model}</span>
                  <span className="block font-bold tabular-nums">{priceText(p)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/paddles" className="mt-10 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
            回球拍資料庫
          </Link>
        </section>
      )}
    </div>
  );
};

export default PaddleDetailPage;
