import type { ReactNode } from 'react';
import { PickleBall } from '../../board/CourtBoard';

/** 從側面看的球場：單位是呎，球場長 44，網子在 22、中央高 34 吋 */
export const S = 19;
export const PAD = 46;
export const NET = 34 / 12;
export const px = (ft: number) => PAD + ft * S;
const H = 392;
const GROUND = 318;
export const py = (ft: number) => GROUND - ft * S;

export interface Pt {
  x: number;
  y: number;
}
export const toPath = (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${px(p.x).toFixed(1)} ${py(p.y).toFixed(1)}`).join('');

const SideCourt = ({ label, floor, end, children }: { label: string; floor: string; end?: Pt; children?: ReactNode }) => (
  <svg viewBox={`0 0 ${PAD * 2 + 44 * S} ${H}`} className="block w-full overflow-visible" role="img" aria-label={label}>
    <rect x={px(0)} y={GROUND} width={44 * S} height={20} fill={floor} stroke="#10263D" strokeWidth={4} />
    <rect x={px(15)} y={GROUND} width={14 * S} height={20} fill="#C4E3F4" stroke="#10263D" strokeWidth={4} />
    <text x={px(22)} y={H - 8} textAnchor="middle" className="text-[42px] md:text-[26px]" fontWeight={700} fill="#10263D">
      廚房區
    </text>
    <text x={px(0)} y={H - 8} className="text-[42px] md:text-[26px]" fontWeight={700} fill="#10263D">
      你
    </text>
    <text x={px(44)} y={H - 8} textAnchor="end" className="text-[42px] md:text-[26px]" fontWeight={700} fill="#10263D">
      對方底線
    </text>
    <line x1={px(22)} x2={px(22)} y1={GROUND} y2={py(NET)} stroke="#10263D" strokeWidth={8} />
    <circle cx={px(22)} cy={py(NET)} r={6} fill="#fff" stroke="#10263D" strokeWidth={4} />
    {children}
    {end && <PickleBall x={px(end.x)} y={py(end.y)} r={13} />}
  </svg>
);

export default SideCourt;
