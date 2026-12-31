import type { ZoneId } from '../../config/zones';

/** 六個功能區的圖示，同一套線寬，用在選單、球場與頁首 */
const PATHS: Record<ZoneId, JSX.Element> = {
  // 球過網的弧線
  learn: (
    <>
      <path d="M3 19c2-11 8-14 14-8" />
      <path d="M12 21v-6" />
      <circle cx="19" cy="14" r="2.2" fill="currentColor" stroke="none" />
      <path d="M2 21h20" />
    </>
  ),
  courts: (
    <>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.2" fill="currentColor" stroke="none" />
    </>
  ),
  // 計分板
  tools: (
    <>
      <rect x="3" y="5" width="18" height="13" rx="2" />
      <path d="M12 5v13M7.5 9v5M15.5 9h2v2.5h-2V14h2" />
      <path d="M8 21h8" />
    </>
  ),
  game: (
    <>
      <rect x="2.5" y="7" width="19" height="11" rx="5.5" />
      <path d="M8 10.5v4M6 12.5h4" />
      <circle cx="15.5" cy="13.8" r="1.2" fill="currentColor" stroke="none" />
      <circle cx="17.8" cy="11.3" r="1.2" fill="currentColor" stroke="none" />
    </>
  ),
  watch: (
    <>
      <path d="M7 4h10v5a5 5 0 0 1-10 0V4z" />
      <path d="M7 5H3.5c0 3.5 1.3 5 3.7 5M17 5h3.5c0 3.5-1.3 5-3.7 5M12 14v4M8 20.5h8" />
    </>
  ),
  // 匹克球拍（方頭、短柄）
  gear: (
    <>
      <rect x="6.5" y="2.5" width="11" height="12.5" rx="3.5" />
      <path d="M10.5 15v5.5a1.5 1.5 0 0 0 3 0V15" />
    </>
  ),
};

const ZoneIcon = ({ id, className = 'h-6 w-6' }: { id: ZoneId; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {PATHS[id]}
  </svg>
);

export default ZoneIcon;
