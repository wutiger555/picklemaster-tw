import type { Court } from '../../types';

export const TYPE_NAME: Record<string, string> = { indoor: '室內', outdoor: '戶外', covered: '有遮雨棚' };
/** 室內藍、戶外綠、風雨珊瑚：地圖上的球也用同一組顏色 */
export const TYPE_COLOR: Record<string, string> = { indoor: '#1F5FAE', outdoor: '#2C7A57', covered: '#D9502F' };
const MAX = 12;

/** 有幾面場就畫幾面小球場，一眼看出場地大小 */
const CourtStrip = ({ court, className = '' }: { court: Court; className?: string }) => {
  const n = Math.max(1, Math.min(MAX, Number(court.courts_count) || 1));
  return (
    <svg viewBox={`0 0 ${n * 19 - 5} 26`} className={`block h-[26px] max-w-full ${className}`} role="img" aria-label={`${court.courts_count} 面${TYPE_NAME[court.type] ?? '戶外'}場`} preserveAspectRatio="xMinYMid meet">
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
