import { Link } from 'react-router-dom';
import { ROUTES } from '../utils/constants';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import AngleLab from '../components/learning/concepts/AngleLab';
import ShotArcs from '../components/learning/concepts/ShotArcs';
import GripDial from '../components/learning/concepts/GripDial';
import WhoScores from '../components/learning/concepts/WhoScores';
import WinByTwo from '../components/learning/concepts/WinByTwo';

const H2 = 'font-round text-[36px] leading-[1.1] md:text-[56px]';
const WRAP = 'container mx-auto max-w-6xl px-4 py-14 md:py-20';

export default function LearningPaths() {
  return (
    <div className="bg-white">
      <SEOHead page="learning-paths" />
      <PageHero title="匹克球圖解觀念" lead="五個新手最常卡住的地方。用拖的、用猜的，一次弄懂。" />

      <section className="bg-kitchen" aria-labelledby="angle">
        <div className={WRAP}>
          <h2 id="angle" className={H2}>
            球為什麼老是飛太高
          </h2>
          <p className="mb-8 mt-3 max-w-[34em] text-[17px] leading-relaxed">多半是拍面仰太多。拉拉看，能把球打進去的角度其實很小。</p>
          <AngleLab />
        </div>
      </section>

      <section className={WRAP} aria-labelledby="arcs">
        <h2 id="arcs" className={`${H2} mb-8`}>
          三種球怎麼飛
        </h2>
        <ShotArcs />
      </section>

      <section className="bg-ball" aria-labelledby="grip">
        <div className={WRAP}>
          <h2 id="grip" className={H2}>
            手要握在哪一面
          </h2>
          <p className="mb-8 mt-3 max-w-[34em] text-[17px] leading-relaxed">從握把底部看過去，握把是八角形。右手虎口對到哪一面，就是哪一種握法。</p>
          <GripDial />
        </div>
      </section>

      <section className={WRAP} aria-labelledby="who">
        <h2 id="who" className={`${H2} mb-8`}>
          這球算誰的
        </h2>
        <WhoScores />
      </section>

      <section className="bg-ink text-white" aria-labelledby="two">
        <div className={WRAP}>
          <h2 id="two" className={H2}>
            10 比 10 之後怎麼辦
          </h2>
          <p className="mb-8 mt-3 max-w-[34em] text-[17px] leading-relaxed">一局打到 11 分，但要贏兩分才算贏。按按看，你要連拿幾分。</p>
          <WinByTwo />
        </div>
      </section>

      <div className="bg-turf text-white">
        <div className="container mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-5 px-4 py-12">
          <h2 className="mr-auto font-round text-[32px] leading-tight">接下來看站位</h2>
          <Link to={ROUTES.PLAYBOOK} className="inline-flex h-12 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white">
            打開戰術板
          </Link>
          <Link to={ROUTES.RULES} className="inline-flex h-12 items-center rounded-full border-2 border-white px-6 text-[17px] font-bold hover:bg-white hover:text-ink">
            看完整規則
          </Link>
        </div>
      </div>
    </div>
  );
}
