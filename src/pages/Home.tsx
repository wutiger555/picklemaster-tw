import { Suspense, lazy, type ReactNode } from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import { useInView } from '../hooks/useInView';
import SEOHead from '../components/common/SEOHead';
import CourtNav from '../components/layout/CourtNav';
import GameTrailerHero from '../components/hero/GameTrailerHero';

const ShotLab = lazy(() => import('../components/home/ShotLab'));
const TaiwanCourtMap = lazy(() => import('../components/home/TaiwanCourtMap'));
const SeasonRally = lazy(() => import('../components/home/SeasonRally'));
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
      <section className="overflow-hidden bg-turf text-white">
        <div className="container mx-auto max-w-6xl px-6 pb-14 pt-8 md:px-8 md:pb-16 md:pt-10">
          <div className="mb-6 md:mb-9 lg:flex lg:items-end lg:justify-between lg:gap-10">
            <h1 className="font-round text-[min(8.4vw,40px)] leading-[1.15] md:text-5xl lg:text-6xl">匹克球，從這一球開始</h1>
            <p className="mt-2 text-[17px] leading-relaxed text-white/90 lg:mt-0 lg:pb-1.5">選一塊場地，球就飛過去。<br className="hidden lg:block" />
              整個網站都在這面球場上。</p>
          </div>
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
            <h2 id="game" className="font-round text-[32px] leading-tight md:text-5xl">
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
    </>
  );
};

export default Home;
