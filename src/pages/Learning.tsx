import { useState } from 'react';
import { Link } from 'react-router-dom';
import TechniqueMap from '../components/learning/TechniqueMap';
import LearningPathTimeline from '../components/learning/LearningPathTimeline';
import QuizCard from '../components/quiz/QuizCard';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import { usePageTitle } from '../hooks/usePageTitle';
import { ROUTES } from '../utils/constants';

const TABS = [
  { id: 'map', label: '技巧地圖' },
  { id: 'quiz', label: '規則小測驗' },
  { id: 'course', label: '課程進度' },
] as const;
type Tab = (typeof TABS)[number]['id'];

const Learning = () => {
  usePageTitle('匹克球學習');
  const [tab, setTab] = useState<Tab>('map');

  return (
    <div className="bg-white">
      <SEOHead page="learning" />
      <PageHero title="匹克球教學地圖" lead="站在球場的哪裡，就會用到哪一招。點一個位置，看球怎麼走。">
        <div role="tablist" aria-label="學習內容" className="flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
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
          <div key={t.id} id={`panel-${t.id}`} role="tabpanel" aria-labelledby={`tab-${t.id}`} hidden={tab !== t.id}>
            {t.id === 'map' ? <TechniqueMap /> : t.id === 'quiz' ? <QuizCard /> : <LearningPathTimeline />}
          </div>
        ))}
      </div>

      <section className="bg-kitchen-light">
        <div className="container mx-auto grid max-w-6xl gap-x-10 gap-y-6 px-4 py-10 sm:grid-cols-3 md:py-12">
          {[
            { to: ROUTES.RULES, title: '還不熟規則', desc: '在 3D 球場上看廚房、發球區與雙彈跳' },
            { to: ROUTES.PLAYBOOK, title: '會打，但常輸', desc: '戰術板：對方這樣打，你該怎麼回' },
            { to: ROUTES.TRAINING_PROGRAMS, title: '想照表練', desc: '一週一週排好的訓練菜單' },
          ].map((x) => (
            <Link key={x.to} to={x.to} className="group block">
              <h2 className="font-round text-xl underline-offset-4 group-hover:underline">{x.title}</h2>
              <p className="mt-1 text-ink/80">{x.desc}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Learning;
