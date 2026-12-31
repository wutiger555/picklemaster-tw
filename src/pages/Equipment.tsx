import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import PaddleGuide from '../components/equipment/PaddleGuide';
import ProPlayerPaddles from '../components/equipment/ProPlayerPaddles';
import PaddleRecommender from '../components/equipment/PaddleRecommender';
import PaddleComparison from '../components/equipment/PaddleComparison';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import { usePageTitle } from '../hooks/usePageTitle';
import { ROUTES } from '../utils/constants';

const Part = ({ id, title, lead, tint, children }: { id: string; title: string; lead: string; tint?: boolean; children: ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-16 ${tint ? 'bg-kitchen-light' : ''}`}>
    <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
      <h2 id={`${id}-title`} className="font-round text-[32px] leading-tight">
        {title}
      </h2>
      <p className="mb-7 mt-2 max-w-2xl text-lg leading-relaxed">{lead}</p>
      {children}
    </div>
  </section>
);

const Equipment = () => {
  usePageTitle('匹克球裝備指南');
  return (
    <div className="bg-white">
      <SEOHead page="equipment" />
      <PageHero title="匹克球挑拍指南" lead="先回答幾題，我們挑幾支給你。想弄懂規格，再往下看。">
        <Link to={ROUTES.PADDLE_DATABASE} className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-ball hover:bg-deck-dark hover:text-white">
          直接看球拍資料庫
        </Link>
      </PageHero>
      <Part id="recommender" title="哪一支適合你" lead="照你的打法、力氣和預算來挑。">
        <PaddleRecommender />
      </Part>
      <Part id="guide" title="球拍的每個部位在做什麼" lead="材質、厚度、重量，會怎麼改變你打出去的球。" tint>
        <PaddleGuide />
      </Part>
      <Part id="compare" title="兩支擺在一起比" lead="重量、握把長度、核心厚度，直接看差多少。">
        <PaddleComparison />
      </Part>
      <Part id="pro-paddles" title="職業選手用什麼拍" lead="看他們選了什麼，以及為什麼。" tint>
        <ProPlayerPaddles />
      </Part>
    </div>
  );
};

export default Equipment;
