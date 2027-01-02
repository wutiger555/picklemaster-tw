// 球場資料檢查（不連網）。npm run check:data 和 npm run build 都會跑。
//   errors   資料有矛盾，建置中止
//   warnings 有東西該補，不擋建置
// 連外部網站查連結、查證日期過久的，是另一支 scripts/audit-courts.cjs。
import type { Court } from '../types';
import { DISTRICTS, MIN_COURTS } from './districtData';
import { getFixedSessions } from './fixedSessions';
import { DAY_NAMES } from './sessionBoard';

const numbersIn = (c: Court) => new Set(`${c.price ?? ''} ${JSON.stringify(c.price_details ?? {})}`.replace(/(\d),(\d{3})/g, '$1$2').match(/\d+/g) ?? []);

export const checkCourtData = (courts: Court[]): { errors: string[]; warnings: string[] } => {
  const errors: string[] = [];
  const warnings: string[] = [];
  const at = (c: Court) => `court-${c.id} ${c.name}`;

  const seen = new Set<number>();
  for (const c of courts) {
    if (seen.has(c.id)) errors.push(`${at(c)}：id 重複`);
    seen.add(c.id);

    // 場地費
    const h = c.hourly_rate;
    if (h) {
      if (h.min === undefined && h.max === undefined) errors.push(`${at(c)}：hourly_rate 沒有填數字`);
      if (h.min !== undefined && h.max !== undefined && h.min > h.max) errors.push(`${at(c)}：hourly_rate 的 min 大於 max`);
      if (c.fee !== 'paid') errors.push(`${at(c)}：有 hourly_rate，但 fee 不是 paid`);
      if (c.ownership !== 'public' && c.ownership !== 'private') errors.push(`${at(c)}：有 hourly_rate，但 ownership 不是 public 或 private，場地費頁會分錯類`);
      if (!h.note) {
        const found = numbersIn(c);
        for (const n of [h.min, h.max]) if (n !== undefined && !found.has(String(n))) errors.push(`${at(c)}：hourly_rate 的 ${n} 不在 price 原文「${c.price}」裡。價格改了要兩邊一起改；自己換算的請寫 note`);
      }
    } else if (h === undefined && !c.status && c.fee === 'paid' && /每面|每場|每小時|\/\s*(?:小時|時|hr)/.test(c.price ?? '') && /\d{2,}/.test(c.price ?? '')) {
      warnings.push(`${at(c)}：price 看起來是每小時場租「${c.price}」，但沒有 hourly_rate，不會出現在場地費頁。確定不是場租就填 null`);
    }
  }

  // 球敘：寫法解析不出來，那一場就會從時刻表消失
  for (const s of getFixedSessions(courts)) {
    const missing = s.weekdays.filter((d) => !s.slots.some((x) => x.weekday === d));
    if (!s.slots.length) errors.push(`court-${s.courtId} ${s.courtName}：看不懂球敘時段「${s.schedule}」，請寫成「每週二、四 18:30~22:00／每週六 14:00~18:00」`);
    else if (missing.length) errors.push(`court-${s.courtId} ${s.courtName}：球敘時段「${s.schedule}」的${missing.map((d) => DAY_NAMES[d]).join('、')}沒有對到時間`);
  }

  // 行政區頁
  const count = new Map<string, number>();
  for (const c of courts) {
    const key = `${c.location.city}${c.location.district ?? ''}`;
    count.set(key, (count.get(key) ?? 0) + 1);
  }
  const listed = new Set(DISTRICTS.map((d) => `${d.city}${d.district}`));
  for (const [key, n] of count) if (n >= MIN_COURTS && !listed.has(key)) warnings.push(`${key} 已有 ${n} 座球場，可以加進 src/utils/districtData.ts 的 DISTRICTS，就會多一頁`);
  for (const key of listed) if (!count.has(key)) errors.push(`行政區頁「${key}」一座球場都沒有，請從 DISTRICTS 拿掉`);

  return { errors, warnings };
};
