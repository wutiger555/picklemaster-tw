import { ROUTES } from '../utils/constants';
import { locateZone, type ZoneId } from './zones';

/**
 * 每個功能區一種球場配色。頁首畫面（public/scene/*.webp）的地板就是這裡的 bg，
 * 所以頁首、選單、畫面會連成同一塊場地；改 bg 要連圖一起重算（scripts/scenes/）。
 */
export interface Look {
  bg: string;
  fg: string;
  /** 目前所在頁、主要按鈕 */
  pop: string;
  onPop: string;
  /** 字是深色的（球黃、廚房藍底） */
  dark?: boolean;
}

const INK = '#10263D';
const BALL = '#E4F03F';

export const LOOKS: Record<ZoneId | 'site', Look> = {
  learn: { bg: '#2C7A57', fg: '#FFFFFF', pop: BALL, onPop: INK },
  courts: { bg: '#1F5FAE', fg: '#FFFFFF', pop: BALL, onPop: INK },
  tools: { bg: '#7CC0E6', fg: INK, pop: INK, onPop: '#FFFFFF', dark: true },
  game: { bg: INK, fg: '#FFFFFF', pop: BALL, onPop: INK },
  watch: { bg: INK, fg: '#FFFFFF', pop: BALL, onPop: INK },
  gear: { bg: BALL, fg: INK, pop: INK, onPop: BALL, dark: true },
  site: { bg: '#1D5A3F', fg: '#FFFFFF', pop: BALL, onPop: INK },
};

/** 選單面板與首頁球場用的代表畫面 */
export const ZONE_SCENE: Record<ZoneId, string> = {
  learn: 'rules',
  courts: 'courts',
  tools: 'tools',
  game: 'aepl',
  watch: 'tournaments',
  gear: 'equipment',
};

export const SCENES: Record<string, string> = {
  [ROUTES.LEARNING]: 'learning',
  [ROUTES.NEWCOMER_GUIDE]: 'newcomer',
  [ROUTES.RULES]: 'rules',
  [ROUTES.GLOSSARY]: 'glossary',
  [ROUTES.FAQ]: 'faq',
  [ROUTES.TECHNIQUES]: 'techniques',
  [ROUTES.TRAINING_PROGRAMS]: 'training',
  [ROUTES.LEARNING_PATHS]: 'concepts',
  [ROUTES.PLAYBOOK]: 'playbook',
  [ROUTES.VIDEOS]: 'videos',
  [ROUTES.ARTICLES]: 'articles',
  [ROUTES.COURTS]: 'courts',
  [ROUTES.PLAY]: 'play',
  '/courts/updates': 'updates',
  '/courts/fees': 'updates',
  '/courts/sessions': 'play',
  [ROUTES.DATA_METHOD]: 'updates',
  [ROUTES.TOURNAMENTS]: 'tournaments',
  [ROUTES.AEPL]: 'aepl',
  [ROUTES.PRO_PLAYERS]: 'players',
  [ROUTES.HALL_OF_FAME]: 'fame',
  [ROUTES.HISTORY]: 'history',
  [ROUTES.EQUIPMENT]: 'equipment',
  [ROUTES.PADDLE_DATABASE]: 'paddles',
  [ROUTES.TOOLS]: 'tools',
  [ROUTES.RATINGS]: 'ratings',
  [ROUTES.TOOL_DUPR]: 'ratings',
  [ROUTES.TOOL_ROTATION]: 'rotation',
  [ROUTES.TOOL_BRACKET]: 'tools',
  [ROUTES.TOOL_COURT_LINES]: 'lines',
};

const clean = (p: string) => p.replace(/\/+$/, '') || '/';

export const lookOf = (pathname: string): Look => LOOKS[clean(pathname) === '/' ? 'learn' : (locateZone(pathname)?.zone.id ?? 'site')];

export const sceneOf = (pathname: string): string => {
  const p = clean(pathname);
  return SCENES[p] ?? (p.startsWith('/courts/') ? 'courts' : p.startsWith('/training-programs/') ? 'training' : 'about');
};

export const sceneUrl = (id: string) => `/scene/${id}.webp`;
