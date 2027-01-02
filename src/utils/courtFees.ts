// 場地費行情（/courts/fees）：一面雙打場、一小時、整面包下來的價格。
//
// 數字來自 courts.json 每座球場的 hourly_rate，填寫規則寫在 src/types/index.ts。
// 不從 price 原文自動抓，因為「每人球敘費」「年費」跟「每小時場租」混在一起，會抓錯。
// 價格改了要 price 和 hourly_rate 一起改，漏改的話 npm run check:data 會報錯。
import type { Court } from '../types';
import { dataYear } from './dataYear';

export interface Fee {
  court: Court;
  lo?: number;
  hi?: number;
  note?: string;
  isPublic: boolean;
}

/** 暫停營業的不列 */
export const feesOf = (courts: Court[]): Fee[] =>
  courts
    .flatMap((court) => (court.hourly_rate && !court.status ? [{ court, lo: court.hourly_rate.min, hi: court.hourly_rate.max, note: court.hourly_rate.note, isPublic: court.ownership === 'public' }] : []))
    .sort((a, b) => (a.lo ?? a.hi ?? 0) - (b.lo ?? b.hi ?? 0) || (a.hi ?? 0) - (b.hi ?? 0));

export const median = (xs: number[]): number | undefined => {
  if (!xs.length) return undefined;
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
};

const nums = (xs: (number | undefined)[]) => xs.filter((x): x is number => x !== undefined);

export interface FeeStat {
  n: number;
  lo?: number;
  hi?: number;
}
export const statOf = (fees: Fee[]): FeeStat => ({ n: fees.length, lo: median(nums(fees.map((f) => f.lo))), hi: median(nums(fees.map((f) => f.hi))) });

/** 少於這個家數就不算中位數，兩三家的「行情」沒有意義 */
export const MIN_SAMPLE = 3;

export const money = (n: number): string => `NT$${Math.round(n).toLocaleString('en-US')}`;
export const rangeText = ({ lo, hi }: { lo?: number; hi?: number }): string =>
  lo === undefined ? (hi === undefined ? '未公告' : `最高 ${money(hi)}`) : hi === undefined ? `${money(lo)} 起` : lo === hi ? money(lo) : `${money(lo)} 到 ${Math.round(hi).toLocaleString('en-US')}`;
export const statText = (s: FeeStat): string => (s.n === 0 ? '沒有資料' : s.n < MIN_SAMPLE ? `只有 ${s.n} 家，不算行情` : rangeText(s));

export const feeView = (courts: Court[]) => {
  const fees = feesOf(courts);
  const pub = statOf(fees.filter((f) => f.isPublic));
  const pri = statOf(fees.filter((f) => !f.isPublic));
  const cities = [...new Set(fees.map((f) => f.court.location.city))]
    .map((city) => {
      const mine = fees.filter((f) => f.court.location.city === city);
      return { city, n: mine.length, pub: statOf(mine.filter((f) => f.isPublic)), pri: statOf(mine.filter((f) => !f.isPublic)) };
    })
    .sort((a, b) => b.n - a.n);
  const free = courts.filter((c) => c.fee === 'free' && !c.status).length;
  const updated = fees.reduce((d, f) => ((f.court.last_updated ?? '') > d ? f.court.last_updated! : d), '');
  const oldest = fees.reduce((d, f) => (f.court.last_updated && f.court.last_updated < d ? f.court.last_updated : d), updated);
  const each = (n?: number) => (n === undefined ? '' : money(n / 4));
  return {
    fees,
    pub,
    pri,
    cities,
    free,
    updated,
    checked: `各家價格在 ${oldest} 到 ${updated} 之間查證。`,
    title: `匹克球場地費行情 ${dataYear(courts)}｜全台 ${fees.length} 座每小時租金比較`,
    description: `租一面匹克球場一小時多少錢？整理全台 ${fees.length} 座公告價：公營運動中心中位數 ${rangeText(pub)}，民營球館 ${rangeText(pri)}。可以按縣市比較，也能算每個人要分多少。`,
    lead: `整理全台 ${fees.length} 座球場公告的每小時租金，中位數是公營 ${rangeText(pub)}、民營 ${rangeText(pri)}，前面是離峰價，後面是尖峰價。`,
    faqs: [
      {
        q: '租匹克球場一小時多少錢？',
        a: `公營運動中心離峰中位數 ${money(pub.lo!)}、尖峰 ${money(pub.hi!)}；民營球館離峰 ${money(pri.lo!)}、尖峰 ${money(pri.hi!)}。都是一面場、一小時、整面包下來的價格。`,
      },
      { q: '四個人打，一個人要出多少？', a: `打一小時，公營每人大約 ${each(pub.lo)} 到 ${each(pub.hi)}，民營每人大約 ${each(pri.lo)} 到 ${each(pri.hi)}。多數人會租兩小時，要再乘以二。` },
      { q: '離峰和尖峰怎麼分？', a: '各家不同。多數場館把平日白天算離峰，平日晚上和假日算尖峰，訂場前看一下場館公告的時段。' },
      { q: '有不用錢的場地嗎？', a: `有，目前收錄 ${free} 座免費球場，多半是公園和河濱的戶外場，先到先打。` },
      { q: '球敘的 200、300 元是場地費嗎？', a: '不是。那是每人參加一場球敘的費用，場地由主辦的人租好，你一個人去也能打。這一頁只算整面出租的價格。' },
    ],
    method: [
      '只收公告了金額、而且算得出「一面場一小時」的球場。每人計費的球敘、課程、會員年費不算。',
      '場館只寫「每小時」的，當作一面場的價格。有練習場或 VIP 場的，只取一般雙打場。',
      '中位數是把價格排好後取正中間那個，不會被特別貴或特別便宜的一家拉走。少於 3 家的縣市不算行情。',
      '部分價格是試營運或優惠價，會另外註明。實際費用以場館公告為準。',
    ],
  };
};
