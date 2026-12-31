import type { Who } from '../scene3d/athlete';

/**
 * 每個技巧對應的動作。階段時間以擊球那一刻為 0（秒），動作本身在 public/3d/*.glb 裡，
 * 都來自 APP「匹克球硬邦幫」的動作庫。
 */
export interface Move {
  name: string;
  clip: string;
  who: Who;
  /** 站在哪：net 廚房線後、base 底線後、mid 過渡區、erne 廚房外側、atp 網柱外側 */
  at: 'net' | 'base' | 'mid' | 'erne' | 'atp';
  /** 球怎麼來：bounce 先落地、air 凌空、toss 自己拋、drop 自己放手讓球彈起 */
  ball: 'bounce' | 'air' | 'toss' | 'drop';
  /** 擊出去的球：幾秒後飛到前方幾公尺、多高 */
  out: [number, number, number];
  /** 來球從哪邊來、出球往哪邊去（x，往球員左手邊為正）；沒寫就照擊球點推 */
  from?: number;
  aim?: number;
  /** 球拍在身體哪一側，決定鏡頭站哪邊 */
  side: 'fh' | 'bh';
  /** 名稱、時間、這一刻的要點（選填） */
  stages: [string, number, string?][];
}

const SOFT: [number, number, number] = [0.85, 3.4, 0.04];

export const MOVES: Record<string, Move[]> = {
  dink: [
    { name: '正手', clip: 'fh_dink', who: 'woman', at: 'net', ball: 'bounce', out: SOFT, side: 'fh', stages: [['架拍', -0.34], ['引拍到底', -0.14], ['擊球', 0], ['收拍', 0.24]] },
    { name: '單手反手', clip: 'bh1_dink', who: 'man', at: 'net', ball: 'bounce', out: SOFT, side: 'bh', stages: [['架拍', -0.34], ['引拍到底', -0.18], ['擊球', 0], ['收拍', 0.24]] },
    { name: '雙手反手', clip: 'bh2_dink', who: 'woman', at: 'net', ball: 'bounce', out: SOFT, side: 'bh', stages: [['架拍', -0.34], ['引拍到底', -0.15], ['擊球', 0], ['收拍', 0.24]] },
    { name: '跨步救低球', clip: 'fh_dink_wide', who: 'man', at: 'net', ball: 'bounce', out: SOFT, side: 'fh', stages: [['跨出', -0.26], ['擊球', 0], ['送拍', 0.18], ['撐回', 0.42]] },
  ],
  'third-shot-drop': [
    { name: '正手下切', clip: 'fh_drop', who: 'man', at: 'base', ball: 'bounce', out: [1.25, 7.8, 0.04], side: 'fh', stages: [['轉身', -0.55], ['引拍到底', -0.24], ['擊球', 0], ['送拍', 0.08], ['收拍起步', 0.34]] },
  ],
  'forehand-drive': [
    { name: '正手抽球', clip: 'fh_drive', who: 'man', at: 'base', ball: 'bounce', out: [0.62, 11, 0.3], side: 'fh', stages: [
      ['轉身', -0.55, '對手一出手就分腿墊步；判斷是正手，立刻轉肩側身。'],
      ['引拍到底', -0.2, '拍頭只拉到腰部後方，不超過身體線。接著重心從後腳壓到前腳，髖部先轉、肩膀跟上。'],
      ['擊球', 0, '在身體斜前方、大腿高度擊球，拍面接近垂直。'],
      ['送拍', 0.035, '拍頭由低往高，順著球送出去。'],
      ['收拍', 0.26, '收到左肩前方，身體轉回面向球網。'],
    ] },
  ],
  'backhand-drive': [
    { name: '雙手反手抽球', clip: 'bh2_drive', who: 'woman', at: 'base', ball: 'bounce', out: [0.66, 11, 0.3], side: 'bh', stages: [['轉身', -0.5], ['引拍到底', -0.2], ['擊球', 0], ['送拍', 0.04], ['收拍', 0.27]] },
    { name: '單手反手切球', clip: 'bh1_slice', who: 'man', at: 'base', ball: 'bounce', out: [0.95, 11, 0.04], side: 'bh', stages: [['轉身', -0.55], ['引拍頂', -0.24], ['擊球', 0], ['送拍', 0.05], ['收拍', 0.3]] },
  ],
  serve: [
    { name: '凌空發球', clip: 'serve_volley', who: 'man', at: 'base', ball: 'toss', out: [1.0, 12, 0.04], side: 'fh', stages: [['起勢', -1], ['放球', -0.28], ['引拍到底', -0.2], ['擊球', 0], ['送拍', 0.04], ['收拍', 0.28]] },
    { name: '落地發球', clip: 'serve_drop', who: 'woman', at: 'base', ball: 'drop', out: [1.05, 12, 0.04], side: 'fh', stages: [['放手', -0.93], ['等球彈起', -0.2], ['擊球', 0], ['送拍', 0.045], ['收拍', 0.28]] },
  ],
  'return-of-serve': [
    { name: '接發球', clip: 'fh_return', who: 'woman', at: 'base', ball: 'bounce', out: [1.1, 12, 0.04], side: 'fh', stages: [['轉身踏前', -0.42], ['引拍到底', -0.19], ['擊球', 0], ['送拍跟進', 0.08], ['收拍跑起來', 0.32]] },
  ],
  volley: [
    { name: '正手截擊', clip: 'fh_volley', who: 'man', at: 'net', ball: 'air', out: [0.5, 6, 0.04], side: 'fh', stages: [['架拍', -0.11], ['擊球', 0], ['收拍', 0.11]] },
    { name: '反手截擊', clip: 'bh_volley', who: 'woman', at: 'net', ball: 'air', out: [0.5, 6, 0.04], side: 'bh', stages: [['架拍', -0.13], ['擊球', 0], ['收拍', 0.11]] },
  ],
  reset: [
    { name: '反手卸力', clip: 'bh_reset', who: 'woman', at: 'mid', ball: 'air', out: [1.0, 5, 0.04], side: 'bh', stages: [['架拍', -0.12], ['擊球', 0], ['吸收', 0.07]] },
    { name: '正手卸力', clip: 'fh_reset', who: 'man', at: 'mid', ball: 'air', out: [1.0, 5, 0.04], side: 'fh', stages: [['架拍', -0.12], ['擊球', 0], ['吸收', 0.07]] },
  ],
  erne: [
    { name: 'Erne 跳擊', clip: 'erne', who: 'man', at: 'erne', ball: 'air', out: [0.42, 4.2, 0.04], from: 1.2, aim: 1.4, side: 'bh', stages: [['左腳蓄力', -0.45], ['騰空跨出', -0.16], ['擊球', 0], ['場外落地', 0.14]] },
  ],
  atp: [
    { name: '繞柱擊球', clip: 'atp', who: 'woman', at: 'atp', ball: 'bounce', out: [0.7, 6, 0.04], from: 2.2, aim: -0.4, side: 'fh', stages: [['全速側跑', -0.4], ['踩住引拍', -0.16], ['擊球', 0], ['收拍煞車', 0.26]] },
  ],
};

export const hasMotion = (slug: string) => slug in MOVES;
