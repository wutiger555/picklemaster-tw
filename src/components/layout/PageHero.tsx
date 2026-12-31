import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { locateZone } from '../../config/zones';
import MiniCourt from './MiniCourt';

interface Props {
  title: string;
  lead?: ReactNode;
  /** 標題下方的按鈕、數字等 */
  children?: ReactNode;
  /** 換掉右側的小球場 */
  aside?: ReactNode;
  /** 右側放大（戰術板、示範圖） */
  wideAside?: boolean;
}

/** 全站統一頁首：外圍綠底、白線收邊，右側小球場標出目前在哪一區 */
const PageHero = ({ title, lead, children, aside, wideAside }: Props) => {
  const { pathname } = useLocation();
  const here = locateZone(pathname);
  return (
    <section className="border-b-4 border-white bg-turf text-white">
      <div className={`container mx-auto grid max-w-6xl items-center gap-8 px-4 py-9 md:py-12 ${wideAside ? 'md:grid-cols-2' : 'md:grid-cols-[1fr_minmax(300px,360px)]'}`}>
        <div>
          <h1 className="font-round text-[34px] leading-[1.2] md:text-5xl md:leading-[1.15]">{title}</h1>
          {lead && <p className="mt-3 max-w-xl text-base leading-relaxed text-white/90 md:text-lg">{lead}</p>}
          {children && <div className="mt-5">{children}</div>}
        </div>
        {aside ?? <MiniCourt current={here?.zone.id} className="hidden md:block" />}
      </div>
    </section>
  );
};

export default PageHero;
