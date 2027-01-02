// 場地費行情（/courts/fees）：一面雙打場、一小時、整面包下來的價格，新台幣。
//
// courts.json 的 price 是給人看的原文，「每人球敘費」「Open Play」「年費」跟「每小時場租」混在一起，
// 用程式抓會把 200 元的球敘費當成場租。所以這裡是逐筆讀過原文後抄下來的數字。
//
// 收錄規則：
//   只收整面出租、算得出每小時價的。每人計費、課程、沒寫單位的都不收。
//   有練習場、丁克場、VIP 場的，只取一般雙打場。
//   lo 是公告的最低時段價，hi 是最高時段價；只公告「多少起」的沒有 hi。
//
// 建置時 priceProblems() 會檢查每個數字都還在 courts.json 的原文裡，
// 原文改了價格而這裡沒跟上，建置就會失敗。自己換算過的要寫 note。
import type { Court } from '../types';

interface PriceRow {
  id: number;
  lo?: number;
  hi?: number;
  note?: string;
}

const r = (id: number, lo?: number, hi?: number, note?: string): PriceRow => ({ id, lo, hi, note });

export const COURT_PRICES: PriceRow[] = [
  r(2, 1200, 1500), r(3, 1000), r(5, 700, 900), r(7, 250, 400), r(8, 200, 350), r(10, 350, 350),
  r(16, 200, 350), r(18, 250, 400), r(19, 250, 400), r(24, 250, 350), r(28, 150, 250), r(29, 150, 250),
  r(31, 200, 300), r(34, 250, 400), r(36, 200, 350), r(37, 200, 350), r(38, 200, 300), r(39, 200, 200),
  r(40, 280, 350), r(54, 880, 1190), r(65, 50, 100, '18:00 後另加燈光費 50 元，合計 100 元'), r(66, 800, 1000),
  r(73, 1100, 1400), r(74, 300, 500), r(75, 700, 700, '須同時租 2 面'), r(86, 250, 700, '戶外 250 到 500 元，室內 700 元'),
  r(89, 290), r(91, 800, 1000), r(93, 800, 1000), r(95, 300, 450), r(96, 400, 700, '公告為 2 小時 800、1,400 元，除以 2'),
  r(97, 600, 700), r(104, 300, 700), r(105, 300, 700), r(106, 800, 800, '公告為 30 分鐘 400 元，乘以 2'), r(107, 400, 600),
  r(111, 300, 400), r(112, 300, 300), r(113, 300, 400), r(114, 400, 400), r(117, 300, 400), r(132, 480, 880),
  r(134, 300, 400), r(136, 1000, 1200), r(137, 600, 800), r(160, 400, 400), r(163, 650, 850), r(177, 1300, 1300),
  r(178, 600, 750), r(187, 800, 1200), r(191, 900, 1280), r(192, 600, 600, '開幕優惠價'), r(193, 850, 1150), r(195, 600, 950),
  r(197, 600, 880), r(199, 450, 700), r(209, 280), r(210, 430, 600, '試營運價'), r(213, 500, 500), r(225, 980, 1180),
  r(230, 900, 1200), r(237, undefined, 500), r(238, 250, 350), r(239, 550, 750), r(240, 800, 1100), r(241, 980, 1380),
  r(242, 800, 1800), r(244, 800, 1500), r(245, 800, 1000), r(246, 300, 500), r(247, 400, 800),
  r(248, 550, 550, '優惠價到 2027/2/28，原價 1,200 元'), r(250, 900, 1300), r(252, 400, 800), r(253, 600, 800), r(254, 800, 800),
  r(256, 600, 800), r(258, 450, 750), r(259, 650), r(262, 280, 430), r(263, 350, 500), r(264, 300, 400), r(265, 300),
  r(266, 200, 300), r(270, 250, 250), r(271, 290, 290), r(273, 300, 500), r(274, 300, 500), r(275, 300, 500), r(276, 300, 500),
  r(277, 500, 500), r(278, 300, 500), r(283, 280, 350), r(284, 250, 350), r(285, 250, 250),
];

export const priceProblems = (courts: Court[]): string[] => {
  const byId = new Map(courts.map((c) => [c.id, c]));
  const out: string[] = [];
  for (const p of COURT_PRICES) {
    const c = byId.get(p.id);
    if (!c) {
      out.push(`court-${p.id} 不在 courts.json`);
      continue;
    }
    const text = `${c.price ?? ''} ${JSON.stringify(c.price_details ?? {})}`.replace(/(\d),(\d{3})/g, '$1$2');
    const found = new Set(text.match(/\d+/g) ?? []);
    for (const n of [p.lo, p.hi]) if (n && !p.note && !found.has(String(n))) out.push(`court-${p.id} ${c.name}：原文沒有 ${n}（${c.price}）`);
  }
  return out;
};

export interface Fee {
  court: Court;
  lo?: number;
  hi?: number;
  note?: string;
  isPublic: boolean;
}

/** 暫停營業的不列 */
export const feesOf = (courts: Court[]): Fee[] => {
  const byId = new Map(courts.map((c) => [c.id, c]));
  return COURT_PRICES.flatMap(({ id, ...p }) => {
    const court = byId.get(id);
    return court && !court.status ? [{ court, ...p, isPublic: court.ownership === 'public' }] : [];
  }).sort((a, b) => (a.lo ?? a.hi ?? 0) - (b.lo ?? b.hi ?? 0) || (a.hi ?? 0) - (b.hi ?? 0));
};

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
    title: `匹克球場地費行情 2027｜全台 ${fees.length} 座每小時租金比較`,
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
