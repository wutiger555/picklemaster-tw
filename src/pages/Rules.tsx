import { useState } from 'react';
import { Link } from 'react-router-dom';
import InteractiveCourt from '../components/court/InteractiveCourt';
import BallAnimation from '../components/court/BallAnimation';
import CourtViewer3D from '../components/learning/CourtViewer3D';
import GameTrailerHero from '../components/hero/GameTrailerHero';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import { usePageTitle } from '../hooks/usePageTitle';
import { ROUTES } from '../utils/constants';

const TABS = [
  { id: 'court', label: '點球場看規則', view: InteractiveCourt },
  { id: '3d', label: '3D 球場', view: CourtViewer3D },
  { id: 'path', label: '一分怎麼打', view: BallAnimation },
] as const;

const Rules = () => {
  usePageTitle('匹克球規則教學');
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('court');

  return (
    <div className="bg-white">
      <SEOHead page="rules" />
      <PageHero title="匹克球規則教學" lead="點球場上的任何一塊，看那裡能做什麼、不能做什麼。">
        <div role="tablist" aria-label="規則教學" className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`rule-tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`rule-panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`h-11 rounded-full border-2 px-5 font-bold transition-colors ${tab === t.id ? 'border-ball bg-ball text-ink' : 'border-white/70 hover:bg-white/15'}`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </PageHero>

      <div className="container mx-auto max-w-6xl px-4 py-8 md:py-12">
        {TABS.map((t) => (
          <div key={t.id} id={`rule-panel-${t.id}`} role="tabpanel" aria-labelledby={`rule-tab-${t.id}`} hidden={tab !== t.id}>
            {/* 3D 要等點開才載入，其他兩個的文字一直在頁面裡 */}
            {(t.id !== '3d' || tab === '3d') && <t.view />}
          </div>
        ))}
      </div>

      {/* 規則看懂了，到遊戲裡實際打一場（遊戲照比賽規則判，犯規會說明是哪一條） */}
      <section className="bg-turf-dark text-white">
        <div className="container mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-[1fr_1.5fr] md:py-16">
          <div>
            <h2 className="font-round text-[32px] leading-tight">看懂了？打一場就記住</h2>
            <p className="mt-3 text-lg leading-relaxed text-white/90">「匹克硬邦幫」照比賽規則判，雙彈跳、廚房犯規都會告訴你是哪一條。手機也能玩。</p>
            <p className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-bold">
              <Link to={ROUTES.LEARNING} className="underline decoration-2 underline-offset-4">
                做規則小測驗
              </Link>
              <Link to={ROUTES.NEWCOMER_GUIDE} className="underline decoration-2 underline-offset-4">
                跟網球、羽球差在哪
              </Link>
            </p>
          </div>
          <GameTrailerHero />
        </div>
      </section>
    </div>
  );
};

export default Rules;
