import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import PageHero from '../components/layout/PageHero';
import RatingLadder from '../components/ratings/RatingLadder';
import { ROUTES } from '../utils/constants';

const WAYS = [
  { title: '參加 CTPF 認證賽事', desc: '中華民國匹克球協會主辦的全國與區域賽事，賽後由主辦單位上傳成績至 DUPR 系統。', to: ROUTES.TOURNAMENTS, cta: '看賽程' },
  { title: '參加球館的 DUPR 賽', desc: 'P.dang、DOPE 水獺綠洲等私人球館定期舉辦 DUPR 認證賽，門檻較低且頻率高。', to: ROUTES.COURTS, cta: '找球館' },
  { title: '跟球友登錄對戰', desc: '與已有 DUPR 評分的球友進行正式對戰（Verified Match），雙方在 App 中登錄比賽結果即可。', to: null, cta: '' },
];

const Ratings = () => (
  <div className="bg-white">
    <SEOHead page="ratings" />
    <PageHero title="匹克球 DUPR 評級" lead="拖一下，看每個分數打得到什麼程度，下一級還差什麼。">
      <Link to={ROUTES.TOOL_DUPR} className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck-dark">
        算這場贏了會加多少
      </Link>
    </PageHero>

    <section aria-label="評級對照" className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
      <RatingLadder />
    </section>

    <section className="bg-deck text-white">
      <div className="container mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:gap-14 md:py-16">
        <div>
          <h2 className="font-round text-[32px] leading-tight">什麼是 DUPR？</h2>
          <p className="mt-3 text-lg leading-relaxed">
            DUPR（Dynamic Universal Pickleball Rating）由 MLP 創辦人 Steve Kuhn 推動，是全球通用的匹克球評級，用演算法把每位球員的實力算成 1.0 到 8.0。
          </p>
        </div>
        <ul className="space-y-3 self-end text-lg">
          <li>
            <strong className="mr-3 text-ball">公開</strong>比賽結果都查得到
          </li>
          <li>
            <strong className="mr-3 text-ball">會動</strong>每打一場就更新一次
          </li>
          <li>
            <strong className="mr-3 text-ball">通用</strong>跨國賽事看同一個分數
          </li>
        </ul>
      </div>
    </section>

    <section className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
      <h2 className="font-round text-[32px] leading-tight">在台灣怎麼拿到分數</h2>
      <ul className="mt-6 grid gap-x-10 gap-y-8 border-t-2 border-ink pt-6 md:grid-cols-3">
        {WAYS.map((w) => (
          <li key={w.title}>
            <h3 className="text-xl font-bold">{w.title}</h3>
            <p className="mt-2 leading-relaxed text-neutral-700">{w.desc}</p>
            {w.to && (
              <Link to={w.to} className="mt-2 inline-flex min-h-10 items-center font-bold underline decoration-2 underline-offset-4">
                {w.cta}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  </div>
);

export default Ratings;
