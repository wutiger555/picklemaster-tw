// 每週球敘時刻表（/courts/sessions）：把各球場的固定球敘依星期排好。
// React 頁面和 scripts/generate-static-pages.cjs 讀同一份，文字與數字才會一致。
import type { Court } from '../types';
import { dataYear } from './dataYear';
import { getFixedSessions } from './fixedSessions';

export const DAY_NAMES = ['週日', '週一', '週二', '週三', '週四', '週五', '週六'];
/** 顯示順序：週一到週日 */
export const DAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

/** 時間軸範圍，分鐘 */
export const AXIS = { start: 6 * 60, end: 23 * 60 };

export interface BoardRow {
  courtId: number;
  name: string;
  city: string;
  district?: string;
  type: Court['type'];
  /** openEnd：原文只寫「18:30 起」，end 是推估的，畫圖可以用，文字不能寫出來 */
  times: { start: number; end: number; openEnd: boolean }[];
  /** 每人費用原文；沒寫就是 undefined，不拿整面場租來頂替 */
  fee?: string;
  verified?: string;
}

const pad = (n: number) => String(n).padStart(2, '0');
export const clock = (m: number): string => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
export const timeTexts = (r: BoardRow): string[] => r.times.map((t) => (t.openEnd ? `${clock(t.start)} 起` : `${clock(t.start)} 到 ${clock(t.end)}`));
export const timesText = (r: BoardRow): string => timeTexts(r).join('、');

const FEE = /NT\$|元|免費|場租/;

export const sessionBoard = (courts: Court[]) => {
  const byId = new Map(courts.map((c) => [c.id, c]));
  const sessions = getFixedSessions(courts);
  const days: BoardRow[][] = Array.from({ length: 7 }, () => []);
  for (const s of sessions) {
    const c = byId.get(s.courtId)!;
    const tail = s.schedule.split('，').pop()!;
    // 時段寫在 opening_hours 的是純球敘場，price 就是每人費用；其他場館的 price 是場租，不能用
    const own = c.opening_hours?.startsWith('球敘時段') ? c.price : undefined;
    const fee = s.schedule.includes('，') && FEE.test(tail) ? tail : own;
    for (const weekday of s.weekdays) {
      const times = s.slots
        .filter((x) => x.weekday === weekday)
        .map(({ start, end }) => ({ start, end, openEnd: new RegExp(`${clock(start)}\\s*(?:起|開始)`).test(s.schedule) }))
        .sort((a, b) => a.start - b.start);
      if (times.length) days[weekday].push({ courtId: c.id, name: c.name, city: c.location.city, district: c.location.district, type: c.type, times, fee, verified: s.verified });
    }
  }
  days.forEach((d) => d.sort((a, b) => a.times[0].start - b.times[0].start || a.courtId - b.courtId));
  const places = new Set(days.flat().map((r) => r.courtId));
  const cityCount = new Map<string, number>();
  for (const id of places) {
    const { city } = byId.get(id)!.location;
    cityCount.set(city, (cityCount.get(city) ?? 0) + 1);
  }
  const cities = [...cityCount].map(([city, n]) => ({ city, n })).sort((a, b) => b.n - a.n);
  const evening = DAY_ORDER.slice(0, 5).map((d) => ({ d, n: days[d].filter((r) => r.times.some((t) => t.end > 18 * 60)).length }));
  const weekend = new Set([...days[6], ...days[0]].map((r) => r.courtId)).size;
  const free = new Set(days.flat().filter((r) => r.fee?.includes('免費')).map((r) => r.courtId)).size;
  const updated = days.flat().reduce((m, r) => ((r.verified ?? '') > m ? r.verified! : m), '');
  const oldest = days.flat().reduce((m, r) => (r.verified && r.verified < m ? r.verified : m), updated);
  const top = cities.slice(0, 3).map((c) => `${c.city} ${c.n} 個`).join('、');
  return {
    days,
    total: places.size,
    cities,
    weekend,
    free,
    updated,
    checked: `時段在 ${oldest} 到 ${updated} 之間查證。`,
    title: `匹克球球敘時間表 ${dataYear(courts)}｜全台 ${places.size} 個固定球敘，週一到週日`,
    description: `一個人也能打匹克球。全台 ${places.size} 個每週固定球敘，${top}，依星期和縣市查時間、地點、每人費用，不用自己湊四個人。`,
    lead: `全台 ${places.size} 個地方每週固定開打，一個人也能參加，不用自己湊四個人。`,
    faqs: [
      { q: '什麼是球敘？', a: '主辦的人先把場地準備好，到場的人輪流組隊上場。你不用自己找滿四個人，也不用包場。' },
      { q: '平日下班後哪裡有得打？', a: `這張表上，晚上六點後還在打的有：${evening.map((e) => `${DAY_NAMES[e.d]} ${e.n} 個`).join('、')}。選那一天就看得到地點。` },
      { q: '週末有幾個地方可以去？', a: `週六或週日有固定球敘的地方共 ${weekend} 個。` },
      { q: '要先報名嗎？', a: '各團不一樣，有些要先在 LINE 群組登記，有些直接到場。出發前點進球場頁，照上面的聯絡方式問一下。' },
      { q: '新手可以去嗎？', a: '多數可以，但每團程度不同。先問主辦人有沒有適合新手的時段，也先看過基本規則和計分，到場會比較好上手。' },
    ],
  };
};
