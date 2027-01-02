import type { Court } from '../types';

/**
 * 標題裡的年份：取球場資料最新的查證年份，不寫死、也不看今天日期。
 * 資料真的更新到新的一年，標題才會跟著換；沒更新就不假裝是新的。
 */
export const dataYear = (courts: Pick<Court, 'last_updated'>[]): string =>
  courts.reduce((y, c) => ((c.last_updated ?? '') > y ? c.last_updated! : y), '').slice(0, 4);
