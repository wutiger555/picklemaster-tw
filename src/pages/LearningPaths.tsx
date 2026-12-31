import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/constants';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import VisualSkillGrid from '../components/learning/VisualSkillGrid';

export default function LearningPaths() {
  return (
    <>
      <SEOHead page="learning-paths" />

      <PageHero title="匹克球圖解觀念" lead="握拍、拍面角度、站位。用拖的、用點的，一看就懂。" />
      <div className="min-h-screen bg-white pb-20 pt-10">
        <div className="container mx-auto px-4">
          {/* Main Content Grid */}
          <VisualSkillGrid />

          <div className="mt-16 flex flex-wrap items-center justify-between gap-5 bg-turf p-6 text-white md:p-8">
            <h2 className="font-round text-[28px] leading-tight">看懂了就上場試試</h2>
            <Link to={ROUTES.COURTS} className="inline-flex h-12 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white">
              找附近的球場
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
