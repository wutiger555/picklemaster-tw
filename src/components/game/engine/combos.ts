import type { ShotKind } from './shots';
import { COURT } from './constants';

/**
 * 球路連段（組合技）：不用新按鍵，靠同一分裡自己這隊連續打出的球路順序。
 * 每一招都是真實匹克球的戰術套路，打對順序，收尾那一拍會更快、更穩。
 * 雙打時隊友打的也算，兩個人接力完成就是「合體」。
 */
export type ComboId = 'dinkBait' | 'thirdDropRush' | 'lobSmash' | 'resetCounter';

/** 這一分某一隊打過的一拍 */
export interface ComboStep {
  kind: ShotKind;
  /** athletes 的索引 */
  hitter: number;
  /** 這一分的第幾拍（發球 = 1） */
  hit: number;
  /** 沒被打飛 */
  clean: boolean;
}

export interface ComboDef {
  id: ComboId;
  name: string;
  /** 招式表上的順序 */
  keys: string[];
  /** 真實比賽裡為什麼有效 */
  desc: string;
  /** 鋪好之後的提示：下一拍該怎麼收尾 */
  hint: string;
  /** 鋪陳用了幾拍（判斷雙打合體用） */
  setup: number;
  /** 鋪好了沒（這隊這一分打過的球，最新的在最後） */
  ready: (seq: ComboStep[]) => boolean;
  /** 收尾這一拍 */
  finish: (kind: ShotKind, depthFromNet: number, volley: boolean) => boolean;
  /** 收尾的球速倍率、誤差倍率 */
  pace: number;
  error: number;
}

const last = (seq: ComboStep[], n = 1) => seq.slice(-n);
const all = (steps: ComboStep[], n: number, kinds: ShotKind[]) => steps.length === n && steps.every((x) => x.clean && kinds.includes(x.kind));

export const COMBOS: ComboDef[] = [
  {
    id: 'dinkBait',
    name: '誘敵突擊',
    keys: ['軟', '軟', '抽'],
    desc: '互 dink 兩拍讓對手放鬆，抓到稍高的那顆球突然加速：比賽裡最常見的得分套路',
    hint: '等一顆稍高的球，按【抽】突擊',
    setup: 2,
    ready: (seq) => all(last(seq, 2), 2, ['dink']),
    finish: (kind) => kind === 'speedup' || kind === 'punch',
    pace: 1.2,
    error: 0.6,
  },
  {
    id: 'thirdDropRush',
    name: '第三拍搶網',
    keys: ['發球', '軟（第三拍）', '網前截擊'],
    desc: '發球方第三拍放小球進廚房，趁球在飛時衝到網前，下一拍在網前截擊或 dink 搶下主導權',
    hint: '衝到廚房線，球落地前截擊',
    setup: 1,
    ready: (seq) => {
      const s = last(seq)[0];
      return !!s && s.clean && s.kind === 'drop' && s.hit === 3;
    },
    finish: (kind, depth, volley) => volley && depth <= COURT.kitchen + 1 && (kind === 'punch' || kind === 'speedup' || kind === 'dink' || kind === 'block'),
    pace: 1.12,
    error: 0.55,
  },
  {
    id: 'lobSmash',
    name: '吊殺連段',
    keys: ['挑', '抽（殺）'],
    desc: '高吊把貼網的對手逼退，他退著回出來的高球直接跳殺',
    hint: '對方回高球就按【抽】跳殺',
    setup: 1,
    ready: (seq) => all(last(seq), 1, ['lob']),
    finish: (kind) => kind === 'smash',
    pace: 1.15,
    error: 0.6,
  },
  {
    id: 'resetCounter',
    name: '防守反擊',
    keys: ['軟（擋重球）', '抽'],
    desc: '被重抽時先卸力擋回廚房（Reset），對手一回高就反擊：防守轉進攻',
    hint: '對手回高球就按【抽】反擊',
    setup: 1,
    ready: (seq) => all(last(seq), 1, ['block']),
    finish: (kind) => kind === 'speedup' || kind === 'punch' || kind === 'smash' || kind === 'drive',
    pace: 1.15,
    error: 0.7,
  },
];

export const comboById = (id: ComboId) => COMBOS.find((c) => c.id === id)!;

/** 這隊目前鋪好了哪一招（沒有回 null） */
export const readyCombo = (seq: ComboStep[]): ComboId | null => COMBOS.find((c) => c.ready(seq))?.id ?? null;

/** 這一拍打出組合技了嗎：回傳招式與是不是隊友接力（雙打合體） */
export const detectCombo = (seq: ComboStep[], kind: ShotKind, depthFromNet: number, volley: boolean, hitter: number) => {
  const def = COMBOS.find((c) => c.ready(seq) && c.finish(kind, depthFromNet, volley));
  if (!def) return null;
  const teamUp = last(seq, def.setup).some((x) => x.hitter !== hitter);
  return { def, teamUp };
};
