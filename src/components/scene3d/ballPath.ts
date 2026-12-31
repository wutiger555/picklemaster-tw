/** 球的路徑：每兩個點之間照重力走拋物線 */
export type P3 = [number, number, number];
export interface BallKey {
  t: number;
  p: P3;
}

export const ballAt = (keys: BallKey[], t: number): P3 | null => {
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t < a.t || t > b.t) continue;
    const T = b.t - a.t;
    const u = t - a.t;
    const k = u / T;
    return [a.p[0] + (b.p[0] - a.p[0]) * k, a.p[1] + ((b.p[1] - a.p[1] + 4.905 * T * T) / T) * u - 4.905 * u * u, a.p[2] + (b.p[2] - a.p[2]) * k];
  }
  return null;
};

export const hasWebGL = () => {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
};

export const prefersReduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
