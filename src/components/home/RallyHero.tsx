import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';
import { prefersReduced } from '../scene3d/ballPath';

/**
 * 首頁主視覺：兩位球員在廚房線對打的循環影片（scripts/scenes/ 算出來的，球照重力飛）。
 * 先出靜態圖，影片能播了才蓋上去；使用者要求減少動態時只留靜態圖。
 */
const RallyHero = () => {
  const video = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced()) return;
    const wide = window.matchMedia('(min-width: 1024px)');
    const pick = () => {
      setReady(false);
      setSrc(wide.matches ? '/scene/rally-wide.mp4' : '/scene/rally-tall.mp4');
    };
    pick();
    wide.addEventListener('change', pick);
    return () => wide.removeEventListener('change', pick);
  }, []);

  // 捲出畫面就停，省電
  useEffect(() => {
    const v = video.current;
    if (!v || !src) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !paused) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [src, paused]);

  return (
    <section className="relative isolate h-[min(calc(100svh-64px),720px)] min-h-[560px] overflow-hidden bg-turf text-white md:h-[min(calc(100svh-64px),820px)] md:min-h-[600px]">
      <picture>
        <source media="(min-width: 1024px)" srcSet="/scene/rally-wide.webp" />
        <img src="/scene/rally-tall.webp" alt="兩位球員在廚房線隔著球網對打" {...{ fetchpriority: 'high' }} className="absolute inset-0 -z-20 h-full w-full object-cover object-bottom" />
      </picture>
      {src && (
        <video
          ref={video}
          key={src}
          src={src}
          muted
          loop
          playsInline
          autoPlay
          aria-hidden
          onPlaying={() => setReady(true)}
          className={`absolute inset-0 -z-10 h-full w-full object-cover object-bottom ${ready ? '' : 'opacity-0'}`}
        />
      )}
      <div className="container mx-auto max-w-6xl px-5 pt-7 md:px-4 md:pt-12">
        <h1 className="font-round text-[clamp(50px,15.4vw,72px)] leading-[1.02] tracking-[-0.03em] md:text-[clamp(64px,8.6vw,112px)]">
          <span className="block md:inline">匹克球，</span>
          <span className="block md:inline">從這球開始</span>
        </h1>
        <div className="mt-5 flex flex-wrap gap-3 md:mt-7">
          <Link to={ROUTES.COURTS} className="inline-flex h-[52px] items-center rounded-full bg-ball px-6 text-lg font-bold text-ink hover:bg-white">
            找附近球場
          </Link>
          <Link to={ROUTES.NEWCOMER_GUIDE} className="inline-flex h-[52px] items-center rounded-full bg-white px-6 text-lg font-bold text-ink hover:bg-ball">
            我第一次打
          </Link>
        </div>
      </div>
      {src && (
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? '繼續播放背景影片' : '暫停背景影片'}
          className="absolute bottom-4 right-4 grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-white hover:bg-ink"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
            {paused ? <path d="M7 4.5v15l12.5-7.5z" /> : <path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z" />}
          </svg>
        </button>
      )}
    </section>
  );
};

export default RallyHero;
