import { Suspense, lazy, type ReactNode } from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import { useInView } from '../hooks/useInView';
import SEOHead from '../components/common/SEOHead';
import RallyHero from '../components/home/RallyHero';
import CourtNav from '../components/layout/CourtNav';
import GameTrailerHero from '../components/hero/GameTrailerHero';

const ShotLab = lazy(() => import('../components/home/ShotLab'));
const TaiwanCourtMap = lazy(() => import('../components/home/TaiwanCourtMap'));
const SeasonRally = lazy(() => import('../components/home/SeasonRally'));
const HomeFaq = lazy(() => import('../components/home/HomeFaq'));
const NewsList = lazy(() => import('../components/home/NewsList'));

/** 捲到附近才載入；佔位高度接近實際高度，避免版面跳動 */
const Later = ({ children, className }: { children: ReactNode; className: string }) => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0, rootMargin: '400px', once: true });
  return <div ref={ref}>{inView ? <Suspense fallback={<div className={className} />}>{children}</Suspense> : <div className={className} />}</div>;
};

const Home = () => {
  usePageTitle();
  return (
    <>
      <SEOHead page="home" />
      <RallyHero />
      <section aria-labelledby="zones" className="overflow-hidden bg-turf-dark text-white">
        <div className="container mx-auto max-w-6xl px-6 py-14 md:px-8 md:py-20">
          <h2 id="zones" className="mb-7 font-round text-[min(9.4vw,40px)] leading-[1.08] tracking-[-0.02em] md:mb-9 md:text-6xl">整個網站，一面球場</h2>
          <CourtNav />
        </div>
      </section>

      <Later className="h-[560px] bg-kitchen-light md:h-[760px]">
        <ShotLab />
      </Later>
      <Later className="h-[1200px] bg-kitchen md:h-[900px]">
        <TaiwanCourtMap />
      </Later>

      <section className="bg-turf-dark text-white" aria-labelledby="game">
        <div className="container mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 md:grid-cols-[1fr_1.7fr] md:gap-12 md:py-20">
          <div>
            <h2 id="game" className="font-round text-[40px] leading-[1.08] tracking-[-0.02em] md:text-6xl">
              <span className="inline-block">今天沒場地？</span>
              <span className="inline-block">在手機上打</span>
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-white/90">「匹克硬邦幫」照真實比賽規則判，雙彈跳、廚房犯規都會告訴你是哪一條。免下載，打開就能玩。</p>
          </div>
          <GameTrailerHero />
        </div>
      </section>

      <Later className="h-[760px] bg-deck md:h-[640px]">
        <SeasonRally />
      </Later>
      <Later className="h-[900px] bg-white">
        <NewsList />
      </Later>
      <Later className="h-[640px] bg-kitchen-light">
        <HomeFaq />
      </Later>
    </>
  );
};

export default Home;
