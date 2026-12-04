/**
 * 必殺瞄準（熱血版）：必殺蓄勢後、球飛到身前的瞬間進入子彈時間，
 * 鏡頭轉到肩後，玩家拖準心決定必殺的落點。
 *
 * 匹克球的元素在「好落點」：打對手腳邊（最難回的球）、單打打反手、雙打打兩人中路
 * （"down the middle"）。落在好落點，對手下一拍就像在接殺球，誤差和被打飛的機率都變大。
 */
import { COURT } from './constants';
import type { SpecialId } from './paddles';

export const AIM = {
  /** 子彈時間的時間倍率 */
  scale: 0.08,
  /** 瞄準的真實時間上限（秒），到了自動出手 */
  window: 1.6,
  /** 預測擊球時間剩多少（遊戲秒）時進入瞄準 */
  trigger: 0.5,
  /** 準心移動速度（公尺／真實秒，搖桿推到底） */
  speed: 5.5,
  /** 準心晃動幅度（公尺，中性素質）；控球越好晃越小 */
  sway: 0.32,
  /** 落在好落點的判定半徑（公尺） */
  zoneR: 0.75,
  /** 瞄準完自動揮拍的擊球品質（不會被判破解，也不是隨便打） */
  quality: 0.92,
};

/** 準心左右的範圍（離中線，公尺） */
export const AIM_X = COURT.halfWidth - 0.25;

/** 每招必殺的落點深度範圍（離網，公尺）：和 planSpecial 的設計一致，放小球的幻影只能放短 */
export const SPECIAL_BAND: Record<SpecialId, [number, number]> = {
  inferno: [2.4, COURT.halfLength - 0.3],
  thunder: [2.5, COURT.halfLength - 0.3],
  phantom: [0.5, 2.6],
  frost: [2.4, COURT.halfLength - 0.3],
  cyclone: [2.4, COURT.halfLength - 0.3],
  quake: [2.6, COURT.halfLength - 0.3],
};

export type AimZoneId = 'feet' | 'backhand' | 'gap';

export interface AimZone {
  id: AimZoneId;
  label: string;
  /** 世界座標 */
  x: number;
  z: number;
}

export const AIM_ZONE_LABEL: Record<AimZoneId, string> = { feet: '腳邊', backhand: '反手', gap: '中路' };

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/**
 * 依對手站位算好落點。s：擊球者那一隊的半場正負號（teamSide），對手在 -s 那半場。
 * 落點要在這招必殺打得到的深度內；離太遠的就不列。
 */
export const aimZones = (s: number, opps: { x: number; z: number }[], band: [number, number]): AimZone[] => {
  const raw: { id: AimZoneId; x: number; d: number }[] = [];
  for (const o of opps) raw.push({ id: 'feet', x: o.x, d: Math.abs(o.z) - 0.45 });
  if (opps.length === 1) {
    // 對手面向網：他的反手在擊球者看過去的 s 那一側（和引擎判定正反手的方向一致）
    const o = opps[0];
    raw.push({ id: 'backhand', x: o.x + s * 1.1, d: Math.abs(o.z) });
  } else if (opps.length === 2) {
    raw.push({ id: 'gap', x: (opps[0].x + opps[1].x) / 2, d: (Math.abs(opps[0].z) + Math.abs(opps[1].z)) / 2 });
  }
  const out: AimZone[] = [];
  for (const r of raw) {
    const d = clamp(r.d, band[0], band[1]);
    if (Math.abs(d - r.d) > 1) continue;
    const x = clamp(r.x, -AIM_X, AIM_X);
    if (out.some((z) => Math.hypot(z.x - x, z.z + s * d) < 0.8)) continue;
    out.push({ id: r.id, label: AIM_ZONE_LABEL[r.id], x, z: -s * d });
  }
  return out;
};

/** 準心晃動：控球越好晃越小（traits.error 0.9–1.1 → 幅度約 0.22–0.42 m） */
export const aimSway = (t: number, error: number) => {
  const amp = AIM.sway * Math.max(0.4, 1 + (error - 1) * 3);
  return { x: amp * Math.sin(t * 2.3), z: amp * 0.8 * Math.sin(t * 1.7 + 1.3) };
};
