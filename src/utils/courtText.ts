import type { Court } from '../types';

// 查不到的就說查不到：面數、收費、室內外都可能還沒有公開資料。
// 畫面和 scripts/generate-static-pages.cjs 共用這幾句，兩邊才不會寫得不一樣。

type Info = Pick<Court, 'type' | 'fee' | 'courts_count'>;

const TYPE: Record<Court['type'], string> = { indoor: '室內', outdoor: '戶外', covered: '有遮雨棚', unknown: '室內外未確認' };
const TYPE_SHORT: Record<Court['type'], string> = { ...TYPE, covered: '風雨' };

export const typeText = (c: Pick<Court, 'type'>, short = false): string => (short ? TYPE_SHORT : TYPE)[c.type] ?? TYPE.unknown;

export const countText = (c: Pick<Court, 'courts_count'>): string => (c.courts_count ? `${c.courts_count} 面` : '面數未公告');

export const feeText = (c: Pick<Court, 'fee'>): string => (c.fee === 'free' ? '免費' : c.fee === 'paid' ? '收費' : '收費未公告');

/** 「室內 4 面」；面數不知道時是「室內，面數未公告」 */
export const sizeText = (c: Info): string => `${typeText(c)}${c.courts_count ? ' ' : '，'}${countText(c)}`;

/** 給搜尋結果用的一句話 */
export const courtSentence = (c: Info): string => {
  const kind = c.type === 'unknown' ? '' : typeText(c, true);
  const fee = c.fee ? feeText(c) : '';
  return `${kind}${fee}匹克球場，${c.courts_count ? `共 ${c.courts_count} 面` : '面數未公告'}`;
};

/** 標題尾巴：「室內4面收費」，不知道的部分直接省略 */
export const titleTail = (c: Info): string =>
  `${c.type === 'unknown' ? '' : typeText(c, true)}${c.courts_count ? `${c.courts_count}面` : ''}${c.fee ? feeText(c) : ''}`;

/** 面數多的排前面，不知道的排最後 */
export const byCount = (a: Pick<Court, 'courts_count'>, b: Pick<Court, 'courts_count'>): number => (b.courts_count ?? 0) - (a.courts_count ?? 0);
