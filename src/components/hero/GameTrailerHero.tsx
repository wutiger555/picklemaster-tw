import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';
import { ComicTitle } from '../game/ComicTitle';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const src = (file: string) => `${base}/game/trailer/${file}`;

/**
 * 首頁的遊戲預覽：實機錄下的對戰畫面（AI 對打、殺球、必殺技）循環播放，整塊點下去就進遊戲。
 * 只放影片不跑 3D，首頁不用下載遊戲素材；影片進到畫面才開始載入，偏好減少動態的使用者只看封面。
 */
const GameTrailerHero = () => {
  const frame = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const el = frame.current;
    if (!el || !('IntersectionObserver' in window)) {
      setLoad(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!load || !v) return;
    // 影片來源是之後才加的，要重新 load 才會開始抓
    v.load();
    v.play().catch(() => {});
  }, [load]);

  return (
    <Link
      ref={frame}
      to={ROUTES.GAME}
      aria-label="進入匹克硬邦幫對戰遊戲"
      className="group relative block aspect-[4/3] w-full sm:aspect-video overflow-hidden border-4 border-white bg-ink"
    >
      <video
        ref={video}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        poster={src('poster.webp')}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
      >
        {load && <source src={src('trailer.webm')} type="video/webm" />}
        {load && <source src={src('trailer.mp4')} type="video/mp4" />}
      </video>

      {/* 下方標題與按鈕 */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-4 pb-4 pt-12 text-left sm:px-6 sm:pb-6 sm:pt-16 md:px-8 md:pb-7 md:pt-24">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <ComicTitle as="div" stroke={4} className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl" />
            
          </div>
          <span className="inline-flex h-12 shrink-0 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink group-hover:bg-white">馬上開打</span>
        </div>
      </div>
    </Link>
  );
};

export default GameTrailerHero;
