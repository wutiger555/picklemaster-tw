import type { Court } from '../../types';
import { TYPE_NAME, TYPE_COLOR } from './courtTypes';
import { formatCourts, isCourtsCountUnknown } from '../../utils/courtsCount';

const MAX = 12;

/** 有幾面場就畫幾面小球場，一眼看出場地大小 */
const CourtStrip = ({ court, className = '' }: { court: Court; className?: string }) => {
  // 面數未公告就什麼都不畫——畫一面假的比不畫更糟，旁邊的文字會說明未公告
  if (isCourtsCountUnknown(court.courts_count)) return null;
  const n = Math.max(1, Math.min(MAX, court.courts_count));
  return (
    <svg viewBox={`0 0 ${n * 19 - 5} 26`} className={`block h-[26px] max-w-full ${className}`} role="img" aria-label={`${formatCourts(court.courts_count)}${TYPE_NAME[court.type] ?? '戶外'}場`} preserveAspectRatio="xMinYMid meet">
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${i * 19} 0)`}>
          <rect width={14} height={26} fill={TYPE_COLOR[court.type] ?? TYPE_COLOR.outdoor} />
          <rect y={8.9} width={14} height={8.2} fill="#7CC0E6" />
          <path d="M7 0V8.9M7 17.1V26" stroke="#fff" strokeWidth={1} />
        </g>
      ))}
    </svg>
  );
};

export default CourtStrip;
