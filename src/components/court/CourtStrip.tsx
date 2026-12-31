import type { Court } from '../../types';
import { TYPE_COLOR } from './courtTypes';
import { sizeText } from '../../utils/courtText';

const MAX = 12;

/** 有幾面場就畫幾面小球場，一眼看出場地大小 */
const CourtStrip = ({ court, className = '' }: { court: Court; className?: string }) => {
  const n = Math.max(1, Math.min(MAX, Number(court.courts_count) || 1));
  // 面數沒公告：只畫一面虛線空場，不假裝知道
  const known = !!court.courts_count;
  const color = TYPE_COLOR[court.type] ?? TYPE_COLOR.unknown;
  if (!known) {
    return (
      <svg viewBox="0 0 14 26" className={`block h-[26px] max-w-full ${className}`} role="img" aria-label="面數未公告" preserveAspectRatio="xMinYMid meet">
        <rect x={1} y={1} width={12} height={24} fill="none" stroke={color} strokeWidth={2} strokeDasharray="3 2" />
      </svg>
    );
  }
  return (
    <svg viewBox={`0 0 ${n * 19 - 5} 26`} className={`block h-[26px] max-w-full ${className}`} role="img" aria-label={sizeText(court)} preserveAspectRatio="xMinYMid meet">
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${i * 19} 0)`}>
          <rect width={14} height={26} fill={color} />
          <rect y={8.9} width={14} height={8.2} fill="#7CC0E6" />
          <path d="M7 0V8.9M7 17.1V26" stroke="#fff" strokeWidth={1} />
        </g>
      ))}
    </svg>
  );
};

export default CourtStrip;
