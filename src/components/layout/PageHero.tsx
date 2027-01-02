import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { lookOf, sceneOf, sceneUrl } from '../../config/scenes';

interface Props {
  title: string;
  lead?: ReactNode;
  /** 標題下方的按鈕、數字等 */
  children?: ReactNode;
  /** 換掉右側的畫面（戰術板、示範圖） */
  aside?: ReactNode;
  /** 換行時不能切開的詞，例如行政區名 */
  keep?: string;
  /** 指定畫面，不用網址對應的那張 */
  scene?: string;
}

/** 換行時不要把「匹克球」切開 */
const keepWord = (s: string, keep?: string) => s.split(new RegExp(`(${keep ? `${keep}|` : ''}匹克球)`)).map((x, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{x}</span> : x));

/**
 * 全站頁首：地板是這一區的球場漆，畫面從右邊進來，跟標題站在同一塊場地上。
 * 手機和直的平板：標題在上、畫面在下。
 */
const PageHero = ({ title, lead, children, aside, keep, scene }: Props) => {
  const { pathname } = useLocation();
  const look = lookOf(pathname);
  const url = sceneUrl(scene ?? sceneOf(pathname));
  return (
    <section className="relative isolate overflow-hidden" style={{ background: look.bg, color: look.fg }}>
      {!aside && (
        <img
          src={url}
          alt=""
          width={2000}
          height={760}
          {...{ fetchpriority: 'high' }}
          className="hero-fade pointer-events-none absolute right-0 top-0 -z-10 hidden h-full w-auto max-w-none lg:block"
        />
      )}
      <div className={`container relative z-10 mx-auto max-w-6xl px-4 pt-9 ${aside ? 'pb-10 md:flex md:min-h-[420px] md:items-center md:gap-12 md:py-14' : 'lg:flex lg:min-h-[420px] lg:items-center lg:py-14'}`}>
        <div className={aside ? 'md:w-[44%]' : 'lg:w-[54%]'}>
          <h1 className="text-balance font-round text-[clamp(40px,11vw,52px)] leading-[1.08] tracking-[-0.02em] md:text-[clamp(52px,5.6vw,76px)] md:leading-[1.04]">{keepWord(title, keep)}</h1>
          {lead && <p className="mt-4 max-w-[26em] text-[17px] leading-relaxed md:mt-5 md:text-xl md:leading-relaxed">{lead}</p>}
          {children && <div className="mt-6">{children}</div>}
        </div>
        {aside && <div className="mt-8 md:mt-0 md:flex-1">{aside}</div>}
      </div>
      {!aside && <img src={url} alt="" width={2000} height={760} className="hero-rise pointer-events-none -mt-4 h-[230px] w-full object-cover object-[84%_100%] md:mt-0 md:h-[320px] lg:hidden" />}
    </section>
  );
};

export default PageHero;
