// 行政區球場頁（/courts/taipei-neihu 等）的單一資料來源。
//
// 為什麼要有這些頁：大家搜的是「內湖 匹克球場」，不是「台北市匹克球場」。
// 只列 4 座以上的行政區；更少的留在縣市頁就好，拆開會變成沒內容的薄頁。
// 頁面上的每一句都從 courts.json 算出來，不另外手寫介紹，資料更新時才不會過期。
//
// scripts/generate-static-pages.cjs 會用 loadTsModule() 讀這支檔案做預渲染，
// 有行政區長到 4 座以上而這裡沒列，建置時會提醒。
import type { Court } from '../types';
import { is24h } from './courtAttributes';
import { byCount } from './courtText';
import { dataYear } from './dataYear';
import { getFixedSessions, type FixedSession } from './fixedSessions';
import { distanceKm } from './geo';

export const MIN_COURTS = 4;

export interface District {
  slug: string;
  city: string;
  district: string;
}

const of = (prefix: string, city: string, list: [string, string][]): District[] =>
  list.map(([slug, district]) => ({ slug: `${prefix}-${slug}`, city, district }));

export const DISTRICTS: District[] = [
  ...of('taipei', '台北市', [
    ['neihu', '內湖區'],
    ['beitou', '北投區'],
    ['zhongshan', '中山區'],
    ['daan', '大安區'],
    ['shilin', '士林區'],
    ['wanhua', '萬華區'],
    ['wenshan', '文山區'],
    ['datong', '大同區'],
  ]),
  ...of('new-taipei', '新北市', [
    ['sanchong', '三重區'],
    ['linkou', '林口區'],
    ['zhonghe', '中和區'],
    ['taishan', '泰山區'],
    ['banqiao', '板橋區'],
    ['xindian', '新店區'],
    ['xinzhuang', '新莊區'],
    ['tucheng', '土城區'],
    ['luzhou', '蘆洲區'],
  ]),
  ...of('taoyuan', '桃園市', [
    ['taoyuan', '桃園區'],
    ['zhongli', '中壢區'],
    ['guishan', '龜山區'],
    ['luzhu', '蘆竹區'],
  ]),
  ...of('hsinchu', '新竹縣', [
    ['baoshan', '寶山鄉'],
    ['zhubei', '竹北市'],
  ]),
  ...of('taichung', '台中市', [
    ['xitun', '西屯區'],
    ['nantun', '南屯區'],
    ['beitun', '北屯區'],
    ['north', '北區'],
    ['dali', '大里區'],
    ['wuri', '烏日區'],
  ]),
  ...of('changhua', '彰化縣', [['changhua-city', '彰化市']]),
  ...of('yunlin', '雲林縣', [['douliu', '斗六市']]),
  ...of('chiayi', '嘉義市', [['east', '東區']]),
  ...of('tainan', '台南市', [['yongkang', '永康區']]),
  ...of('kaohsiung', '高雄市', [
    ['fengshan', '鳳山區'],
    ['niaosong', '鳥松區'],
  ]),
  ...of('hualien', '花蓮縣', [['hualien-city', '花蓮市']]),
];

export const getDistrictBySlug = (slug?: string): District | undefined => DISTRICTS.find((d) => d.slug === slug);
export const getDistrictOf = (c: Pick<Court, 'location'>): District | undefined =>
  DISTRICTS.find((d) => d.city === c.location.city && d.district === c.location.district);
export const districtsIn = (city: string): District[] => DISTRICTS.filter((d) => d.city === city);

type Point = { lat: number; lng: number };

/** 直線距離 */
export const kmText = (km: number): string => (km < 1 ? `${Math.max(1, Math.round(km * 10)) * 100} 公尺` : `${km.toFixed(1)} 公里`);

export interface Near {
  court: Court;
  km: number;
}

/** 離這個點最近、還在營業的球場 */
export const nearestCourts = (from: Point, courts: Court[], n = 6, maxKm = Infinity): Near[] =>
  courts
    .filter((c) => !c.status)
    .map((court) => ({ court, km: distanceKm(from.lat, from.lng, court.location.lat, court.location.lng) }))
    .filter((x) => x.km <= maxKm)
    .sort((a, b) => a.km - b.km)
    .slice(0, n);

export const hasAircon = (c: Court): boolean =>
  !!c.iplay?.air_conditioning || [...(c.facilities ?? []), ...(c.features ?? [])].some((f) => /冷氣|空調/.test(f));

/** 收費欄有沒有寫出實際金額；「依官方預約頁公告」這種不算 */
export const hasPrice = (c: Court): boolean => c.fee === 'paid' && /\d{2,}/.test(c.price ?? '');

export const priceLine = (c: Court): string =>
  c.fee === 'free' ? '免費' : hasPrice(c) ? c.price! : c.fee === 'paid' ? '收費，金額看場館公告' : '收費未公告';

export interface DistrictView {
  /** 「台北市內湖區」 */
  name: string;
  title: string;
  description: string;
  lead: string;
  /** 營業中的在前，暫停的在最後 */
  courts: Court[];
  open: Court[];
  closed: Court[];
  stats: { indoor: number; outdoor: number; free: number; open24h: number; aircon: number };
  sessions: FixedSession[];
  transit: { court: Court; text: string }[];
  nearby: Near[];
  faqs: { q: string; a: string }[];
}

const names = (list: Court[], n = 5) => `${list.slice(0, n).map((c) => c.name).join('、')}${list.length > n ? ' 等' : ''}`;

export const districtView = (d: District, all: Court[]): DistrictView => {
  const mine = all.filter((c) => c.location.city === d.city && c.location.district === d.district);
  const rank = (c: Court) => (hasPrice(c) || c.fee === 'free' ? 0 : 1);
  const open = mine.filter((c) => !c.status).sort((a, b) => rank(a) - rank(b) || byCount(a, b));
  const closed = mine.filter((c) => c.status);
  const courts = [...open, ...closed];
  const name = `${d.city}${d.district}`;

  const indoor = open.filter((c) => c.type === 'indoor');
  const outdoor = open.filter((c) => c.type === 'outdoor' || c.type === 'covered');
  const covered = open.filter((c) => c.type === 'indoor' || c.type === 'covered');
  const free = open.filter((c) => c.fee === 'free');
  const h24 = open.filter((c) => is24h(c.opening_hours));
  const aircon = open.filter(hasAircon);
  const priced = open.filter(hasPrice);

  const kinds = [indoor.length && `室內 ${indoor.length} 座`, outdoor.length && `戶外或風雨 ${outdoor.length} 座`].filter(Boolean).join('、');
  const extras = [free.length && `${free.length} 座免費`, h24.length && `${h24.length} 座 24 小時開放`].filter(Boolean).join('，');
  const lead = `${d.district}現在有 ${open.length} 座匹克球場可以打${kinds ? `：${kinds}` : ''}。${extras ? `其中 ${extras}。` : ''}${closed.length ? `${names(closed)}目前暫時關閉。` : ''}`;

  const sessions = getFixedSessions(mine);
  const center = {
    lat: mine.reduce((s, c) => s + c.location.lat, 0) / (mine.length || 1),
    lng: mine.reduce((s, c) => s + c.location.lng, 0) / (mine.length || 1),
  };
  const ids = new Set(mine.map((c) => c.id));

  const faqs: { q: string; a: string }[] = [];
  if (priced.length)
    faqs.push({
      q: `${d.district}打匹克球要多少錢？`,
      a: `${priced.slice(0, 6).map((c) => `${c.name}：${c.price}`).join('\n')}\n價格會變，預約前再看一次場館公告。`,
    });
  faqs.push(
    free.length
      ? { q: `${d.district}有免費的匹克球場嗎？`, a: `有，${free.length} 座：${names(free)}。免費場多半先到先打，人多時要輪流。` }
      : { q: `${d.district}有免費的匹克球場嗎？`, a: `目前沒有收錄到免費的。可以看看${d.city}其他區的免費球場。` },
  );
  if (covered.length) faqs.push({ q: `下雨天在${d.district}哪裡打？`, a: `${covered.length} 座有室內或遮雨棚：${names(covered)}。` });
  if (h24.length) faqs.push({ q: `${d.district}半夜或清晨可以打嗎？`, a: `標示 24 小時的有 ${h24.length} 座：${names(h24)}。多數要先在線上預約，公園場晚上不一定有燈。` });
  if (sessions.length)
    faqs.push({ q: `一個人去${d.district}，找得到人一起打嗎？`, a: `可以參加固定球敘：\n${sessions.map((s) => `${s.courtName}：${s.schedule}`).join('\n')}` });

  const has = [free.length && `免費 ${free.length} 座`, h24.length && `24 小時 ${h24.length} 座`, aircon.length && `有冷氣 ${aircon.length} 座`].filter(Boolean);
  const transit = open.filter((c) => c.iplay?.transit).map((court) => ({ court, text: court.iplay!.transit! }));
  const nearby = nearestCourts(center, all.filter((c) => !ids.has(c.id)), 6, 8);
  // 摘要只寫這一區真的有的資料
  const extrasText = [sessions.length && '固定球敘', transit.length && '大眾運輸', nearby.length && '附近球場'].filter(Boolean).join('、');
  return {
    name,
    title: `${name}匹克球場 ${dataYear(all)}｜${courts.length} 座收費、時間、面數比較`,
    description: `${name}匹克球場（皮克球場）${courts.length} 座比較表：${has.length ? `${has.join('、')}。` : ''}每座的收費、開放時間、面數和地址一次看完${extrasText ? `，另有${extrasText}` : ''}。`,
    lead,
    courts,
    open,
    closed,
    stats: { indoor: indoor.length, outdoor: outdoor.length, free: free.length, open24h: h24.length, aircon: aircon.length },
    sessions,
    transit,
    nearby,
    faqs,
  };
};
