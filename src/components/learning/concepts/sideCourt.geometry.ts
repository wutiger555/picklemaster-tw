/** 從側面看的球場：單位是呎，球場長 44，網子在 22、中央高 34 吋 */
export const S = 19;
export const PAD = 46;
export const NET = 34 / 12;
export const px = (ft: number) => PAD + ft * S;
export const H = 392;
export const GROUND = 318;
export const py = (ft: number) => GROUND - ft * S;

export interface Pt {
  x: number;
  y: number;
}
export const toPath = (pts: Pt[]) => pts.map((p, i) => `${i ? 'L' : 'M'}${px(p.x).toFixed(1)} ${py(p.y).toFixed(1)}`).join('');
