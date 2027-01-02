import { ROUTES } from '../utils/constants';

/**
 * 全站功能區：整座球場就是網站地圖。
 * 一面球場剛好有 4 個發球區＋2 個廚房，對應 6 個功能區；首頁球場、頂部選單、
 * 手機選單、頁首小球場、同區分頁列都讀這一份，新增頁面只要在這裡加一行。
 */
export type ZoneId = 'learn' | 'courts' | 'tools' | 'game' | 'watch' | 'gear';

export interface ZoneLink {
  path: string;
  label: string;
  desc: string;
  /** 首頁球場與手機選單的空間有限，只放標記的這幾個 */
  key?: boolean;
}

export interface Zone {
  id: ZoneId;
  name: string;
  blurb: string;
  hub: string;
  groups: { title: string; links: ZoneLink[] }[];
}

/**
 * 揪團約打（/play）要不要出現在選單與首頁。
 * PR #42 當時刻意不放入口，等 Turnstile 在真手機上測過；要先收起來就改成 false。
 */
export const SHOW_PLAY_ENTRY = false;

const playLink: ZoneLink[] = SHOW_PLAY_ENTRY
  ? [{ path: ROUTES.PLAY, label: '揪團約打', desc: '取個暱稱就能報名，額滿自動候補', key: true }]
  : [];

export const ZONES: Zone[] = [
  {
    id: 'learn',
    name: '學打球',
    blurb: '規則、技巧、戰術，用看的學會',
    hub: ROUTES.LEARNING,
    groups: [
      {
        title: '第一次打',
        links: [
          { path: ROUTES.NEWCOMER_GUIDE, label: '新手懶人包', desc: '要花多少錢、該準備什麼', key: true },
          { path: ROUTES.RULES, label: '規則教學', desc: '點球場看規則，廚房、雙彈跳一次懂', key: true },
          { path: ROUTES.GLOSSARY, label: '術語字典', desc: '球友講的 dink、ERNE 是什麼' },
          { path: ROUTES.FAQ, label: '常見問題', desc: '從費用到受傷預防' },
        ],
      },
      {
        title: '練技術',
        links: [
          { path: ROUTES.LEARNING, label: '學球地圖', desc: '技巧放回球場上看，附測驗', key: true },
          { path: ROUTES.TECHNIQUES, label: '技巧百科', desc: '每招的步驟、錯誤與練習', key: true },
          { path: ROUTES.TRAINING_PROGRAMS, label: '訓練菜單', desc: '照週次練的完整課表' },
          { path: ROUTES.LEARNING_PATHS, label: '圖解觀念', desc: '握拍、拍面角度、站位的互動圖' },
        ],
      },
      {
        title: '打得更聰明',
        links: [
          { path: ROUTES.PLAYBOOK, label: '戰術板', desc: '對方這樣打，我該怎麼回', key: true },
          { path: ROUTES.VIDEOS, label: '教學影片', desc: '國際名師精選' },
          { path: ROUTES.ARTICLES, label: '深度專欄', desc: '器材、運動科學與戰術長文' },
        ],
      },
    ],
  },
  {
    id: 'courts',
    name: SHOW_PLAY_ENTRY ? '找場約打' : '找球場',
    blurb: SHOW_PLAY_ENTRY ? '全台球場地圖，今天哪裡有球敘' : '全台球場地圖，還能走進 3D 球場',
    hub: ROUTES.COURTS,
    groups: [
      {
        title: '找球場',
        links: [
          { path: ROUTES.COURTS, label: '球場地圖', desc: '全台球場，看得到現在有沒有開', key: true },
          { path: '/courts/free', label: '免費球場', desc: '不用場地費就能打', key: true },
          { path: '/courts/indoor', label: '室內球場', desc: '下雨、大太陽都能打' },
          { path: '/courts/24h', label: '24 小時球場', desc: '清晨、深夜也有場' },
          { path: '/courts/fees', label: '場地費行情', desc: '租一面場一小時多少錢，各縣市比一比', key: true },
          { path: ROUTES.COURT_TOUR, label: '走進球場', desc: '用 3D 逛台灣的球場，找找藏在場邊的小球', key: true },
        ],
      },
      {
        title: '找人打',
        links: [
          ...playLink,
          { path: '/courts/sessions', label: '今天的球敘', desc: '每週固定開打，一個人去也能打', key: true },
          { path: '/courts/updates', label: '球場動態', desc: '新開、搬家、歇業紀錄', key: true },
          { path: ROUTES.DATA_METHOD, label: '資料怎麼查證', desc: '每座球場都標查證日期' },
        ],
      },
    ],
  },
  {
    id: 'tools',
    name: '上場工具',
    blurb: '計分、輪轉、籤表',
    hub: ROUTES.TOOLS,
    groups: [
      {
        title: '現場用',
        links: [
          { path: ROUTES.TOOLS, label: '全部工具', desc: '免下載、免註冊' },
          { path: ROUTES.SCORER, label: '計分器', desc: '單打、雙打即時計分', key: true },
          { path: ROUTES.TOOL_ROTATION, label: '輪轉排程', desc: '一群人約球自動排輪次', key: true },
          { path: ROUTES.TOOL_BRACKET, label: '籤表產生器', desc: '單淘汰與循環賽', key: true },
        ],
      },
      {
        title: '算實力、畫場地',
        links: [
          { path: ROUTES.RATINGS, label: 'DUPR 評級', desc: '看懂分數代表的程度', key: true },
          { path: ROUTES.TOOL_DUPR, label: 'DUPR 模擬器', desc: '這場贏了分數會怎麼變' },
          { path: ROUTES.TOOL_COURT_LINES, label: '場地劃線', desc: '標準尺寸與羽球場改造' },
        ],
      },
    ],
  },
  {
    id: 'game',
    name: '打遊戲',
    blurb: '匹克硬邦幫，打開就能玩',
    hub: ROUTES.GAME,
    groups: [
      {
        title: '匹克硬邦幫',
        links: [
          { path: ROUTES.GAME, label: '馬上開打', desc: '3D 對戰，照真實規則判', key: true },
          { path: ROUTES.PICKLE_GANG, label: '手機版說明', desc: '手機遊戲「匹克球硬邦幫」的客服與常見問題' },
        ],
      },
    ],
  },
  {
    id: 'watch',
    name: '看比賽',
    blurb: '職業聯賽戰報、賽程、頂尖選手',
    hub: ROUTES.TOURNAMENTS,
    groups: [
      {
        title: '賽事',
        links: [
          { path: ROUTES.TOURNAMENTS, label: '賽事總覽', desc: '台灣全年賽程', key: true },
          { path: ROUTES.AEPL, label: 'AEPL 職業聯賽', desc: '各站戰報、球隊戰績', key: true },
        ],
      },
      {
        title: '人物與歷史',
        links: [
          { path: ROUTES.PRO_PLAYERS, label: '頂尖選手', desc: '打法、戰績與用拍', key: true },
          { path: ROUTES.HALL_OF_FAME, label: '名人堂', desc: '從三位後院父親說起' },
          { path: ROUTES.HISTORY, label: '匹克球編年史', desc: '1965 年到今天', key: true },
        ],
      },
    ],
  },
  {
    id: 'gear',
    name: '選裝備',
    blurb: '球拍規格對照、挑拍小測驗',
    hub: ROUTES.EQUIPMENT,
    groups: [
      {
        title: '球拍',
        links: [
          { path: ROUTES.EQUIPMENT, label: '挑拍指南', desc: '回答幾題，找到適合的拍', key: true },
          { path: ROUTES.PADDLE_DATABASE, label: '球拍資料庫', desc: '規格、價格、購買管道', key: true },
        ],
      },
      {
        title: '延伸閱讀',
        links: [
          { path: '/articles/beginner-first-paddle-2026', label: '第一支球拍怎麼買', desc: '新手避雷重點', key: true },
          { path: '/articles/2026-best-pickleball-shoes', label: '球鞋怎麼挑', desc: '側向支撐比品牌重要', key: true },
        ],
      },
    ],
  },
];

export const zoneLinks = (z: Zone): ZoneLink[] => z.groups.flatMap((g) => g.links);

const norm = (p: string) => p.replace(/\/+$/, '') || '/';

/** 詳細頁不在選單裡，用網址前綴歸到所屬的功能區 */
const PREFIX: [string, ZoneId][] = [
  ['/techniques/', 'learn'],
  ['/training-programs/', 'learn'],
  ['/courts/', 'courts'],
  ['/tools/', 'tools'],
  ['/players/', 'watch'],
  ['/news/', 'watch'],
  ['/paddles/', 'gear'],
  ['/articles/', 'learn'],
];

/** 目前網址屬於哪一區、選單裡哪個項目該亮（詳細頁亮它的上一層） */
export const locateZone = (pathname: string): { zone: Zone; link?: ZoneLink } | null => {
  const p = norm(pathname);
  // 完全相符優先，但專欄文章以「學打球」為家，不跟著裝備區的捷徑跑
  if (!p.startsWith('/articles/')) {
    for (const zone of ZONES) {
      const link = zoneLinks(zone).find((l) => norm(l.path) === p);
      if (link) return { zone, link };
    }
  }
  const hit = PREFIX.find(([pre]) => p.startsWith(pre));
  if (!hit) return null;
  const zone = ZONES.find((z) => z.id === hit[1])!;
  const parent = hit[0].startsWith('/players') ? ROUTES.PRO_PLAYERS : norm(hit[0]);
  return { zone, link: zoneLinks(zone).find((l) => norm(l.path) === parent) };
};
