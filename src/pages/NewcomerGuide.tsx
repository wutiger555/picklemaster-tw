import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import CostCalculator from '../components/learning/CostCalculator';
import SportComparison from '../components/rules/SportComparison';
import PageHero from '../components/layout/PageHero';
import { usePageTitle } from '../hooks/usePageTitle';
import { ROUTES } from '../utils/constants';

const WHO = [
  { id: 'racket', name: '打過羽球、網球', text: '拿拍子的感覺、截擊和殺球的觀念都用得上。要重新學的是「輕」：網前的軟球才是勝負關鍵。', to: '/techniques/dink', cta: '先看軟球怎麼打' },
  { id: 'zero', name: '沒打過任何球', text: '發球是下手發，球速也慢，第一堂課通常就能來回對打。先搞懂廚房和雙彈跳兩條規則就夠了。', to: ROUTES.RULES, cta: '在球場上看規則' },
  { id: 'knee', name: '擔心膝蓋', text: '場地只有羽球雙打場那麼大，衝刺距離短。側向移動還是多，鞋子要穿有側向支撐的室內球鞋。', to: '/articles/2026-best-pickleball-shoes', cta: '球鞋怎麼挑' },
  { id: 'family', name: '想帶家人一起', text: '雙打是主流，大人小孩可以搭同一隊。球是塑膠的，打到也不太痛。', to: '/courts/free', cta: '找免費球場' },
];

const FIRST_DAY = [
  { title: '找一座有出借球拍的球場', desc: '先不用買，打過再決定。', to: ROUTES.COURTS, cta: '球場地圖' },
  { title: '穿室內球鞋、帶水', desc: '慢跑鞋側滑容易翻腳踝。', to: '/articles/2026-best-pickleball-shoes', cta: '球鞋怎麼挑' },
  { title: '記住兩條規則', desc: '廚房裡不能截擊；發球後雙方都要讓球先彈一次。', to: ROUTES.RULES, cta: '看規則' },
  { title: '打到第三次，再買自己的拍', desc: '那時候你就知道自己喜歡輕的還是有力的。', to: ROUTES.EQUIPMENT, cta: '挑拍小測驗' },
];

const NewcomerGuide = () => {
  usePageTitle();
  const [who, setWho] = useState('zero');
  const w = WHO.find((x) => x.id === who)!;

  return (
    <div className="bg-white">
      <SEOHead page="newcomer" />
      <PageHero title="匹克球新手懶人包" lead="第一次打要準備什麼、花多少錢、會不會很難。看完就可以去球場。" />

      <section className="container mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-2 md:gap-14 md:py-16" aria-labelledby="who">
        <div>
          <h2 id="who" className="font-round text-[32px] leading-tight">
            你比較像哪一種？
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-1 bg-white">
            {WHO.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={who === x.id}
                onClick={() => setWho(x.id)}
                className={`flex h-28 items-end p-4 text-left font-round text-xl leading-tight transition-colors sm:h-32 sm:text-2xl ${who === x.id ? 'bg-ball' : 'bg-deck text-white hover:bg-deck-light'}`}
              >
                {x.name}
              </button>
            ))}
          </div>
        </div>
        <div className="self-end" aria-live="polite">
          <p className="text-xl leading-relaxed">{w.text}</p>
          <Link to={w.to} className="mt-5 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
            {w.cta}
          </Link>
        </div>
      </section>

      <section className="bg-kitchen-light" aria-labelledby="first-day">
        <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 id="first-day" className="font-round text-[32px] leading-tight">
            第一次上場，照這個順序
          </h2>
          {/* 一顆球跳過四個落點 */}
          <ol className="relative mt-8 grid gap-8 border-l-4 border-ink pl-7 md:grid-cols-4 md:gap-6 md:border-l-0 md:pl-0 md:pt-24">
            <svg viewBox="0 0 400 80" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-24 w-full md:block" aria-hidden>
              <path d="M4,76Q52,-46 104,76Q152,-46 204,76Q252,-46 304,76Q350,-20 398,20" fill="none" stroke="#10263D" strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            {FIRST_DAY.map((s) => (
              <li key={s.title} className="relative">
                <span aria-hidden className="absolute -left-[41px] top-0 h-6 w-6 rounded-full border-[3px] border-ink bg-ball md:-top-3 md:left-0" />
                <h3 className="text-xl font-bold leading-snug md:mt-6">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed">{s.desc}</p>
                <Link to={s.to} className="mt-1 inline-flex min-h-10 items-center font-bold underline decoration-2 underline-offset-4">
                  {s.cta}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-12 md:py-16" aria-labelledby="cost">
        <h2 id="cost" className="font-round text-[32px] leading-tight">
          一年大概要花多少
        </h2>
        <div className="mt-6">
          <CostCalculator />
        </div>
      </section>

      <section className="border-t-4 border-kitchen-light" aria-labelledby="compare">
        <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 id="compare" className="font-round text-[32px] leading-tight">
            跟網球、羽球差在哪
          </h2>
          <div className="mt-6">
            <SportComparison />
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewcomerGuide;
