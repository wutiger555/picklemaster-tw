/**
 * 戰術板資料：把劇本庫與技巧百科的文字畫成站位與球路。
 *
 * 座標單位是英尺，直式俯視：x 0–20（左→右）、y 0–44（上→下），球網在 y = 22。
 * 我方在下半場（y > 22），廚房線是 y = 29；對方在上半場，廚房線是 y = 15。
 * 沒特別註明的選手都當右手持拍：我方正手在 x 較大那側，對方正手在 x 較小那側。
 */
export type Pt = [number, number];
export type Who = 'you' | 'mate' | 'a' | 'b';

export interface BoardStep {
  shot?: {
    from: Pt;
    to: Pt;
    /** them＝對方打來；us＝我方的回應；miss＝要避免的那一球 */
    by: 'them' | 'us' | 'miss';
    /** 弧度 0（平、快）～ 1（高吊），決定球放大的程度與飛行時間 */
    h?: number;
  };
  moves?: { who: Who; to: Pt }[];
  say?: { who: Who; text: string };
  /** 這一步在說什麼，播放時顯示在戰術板下方 */
  note: string;
}

export interface Board {
  start: Partial<Record<Who, Pt>>;
  /** 有人是左手持拍時標出來 */
  lefty?: Who;
  steps: BoardStep[];
}

const NET: Board['start'] = { you: [14, 30], mate: [6, 30], a: [6, 14], b: [14, 14] };

export const PLAYBOOK_BOARDS: Record<string, Board> = {
  p1: {
    start: { you: [15, 45], mate: [6, 30], a: [5, -1], b: [15, 0] },
    steps: [
      { shot: { from: [5, -1], to: [15, 41], by: 'them', h: 0.35 }, note: '對方發深球，把你壓在底線' },
      { shot: { from: [15, 45], to: [10, 3], by: 'us', h: 0.6 }, moves: [{ who: 'you', to: [14, 30] }], note: '回到底線前 1 公尺，邊打邊往前跑' },
    ],
  },
  p2: {
    start: { you: [14, 43], mate: [6, 43], a: [6, 14], b: [14, 14] },
    steps: [
      { shot: { from: [14, 14], to: [14, 40], by: 'them', h: 0.1 }, note: '對方守在廚房線，把球打回你腳邊' },
      { shot: { from: [14, 42], to: [9, 18], by: 'us', h: 0.55 }, moves: [{ who: 'you', to: [14, 30] }, { who: 'mate', to: [6, 30] }], note: '下切進對方廚房，兩個人一起上網' },
    ],
  },
  p3: {
    start: { you: [14, 30], mate: [6, 30], a: [6, 1], b: [14, 1] },
    steps: [
      { shot: { from: [6, 1], to: [12, 30], by: 'them', h: 0.1 }, note: '第三球一直往你的反手來' },
      { shot: { from: [12, 30], to: [16, 5], by: 'us', h: 0.1 }, note: '拍頭先放反手側，雙手反手推回深處' },
    ],
  },
  p4: {
    start: NET,
    steps: [
      { shot: { from: [6, 14], to: [10, 27], by: 'them', h: 0.35 }, note: 'Dink 打在兩個人中間' },
      { shot: { from: [9.5, 28.5], to: [13, 18], by: 'us', h: 0.35 }, moves: [{ who: 'mate', to: [8.3, 30] }], say: { who: 'mate', text: '我的！' }, note: '左邊的人正手在中間，由他打' },
    ],
  },
  p5: {
    start: NET,
    steps: [
      { shot: { from: [6, 14], to: [14, 29], by: 'them', h: 0.4 }, note: '深 Dink 落在你腳邊，想把你推離廚房線' },
      { shot: { from: [14, 30], to: [7, 18], by: 'us', h: 0.4 }, note: '腳不退，蹲低把球軟回對方廚房' },
    ],
  },
  p6: {
    start: NET,
    steps: [
      { shot: { from: [14, 14], to: [14, 29.6], by: 'them', h: 0 }, note: '對方突然加速打過來' },
      { shot: { from: [14, 29.6], to: [12, 18], by: 'us', h: 0.4 }, note: '握鬆、拍面打開，吸掉球速放回廚房' },
    ],
  },
  p7: {
    start: NET,
    steps: [
      { shot: { from: [14, 29.5], to: [8.5, 18], by: 'us', h: 0.35 }, note: '對角線 Dink 到對方反手側' },
      { shot: { from: [8.5, 15], to: [14, 27], by: 'them', h: 0.35 }, note: '對方勉強挑回來' },
      { shot: { from: [14, 29], to: [9, 18.5], by: 'us', h: 0.35 }, note: '同一個位置再來一次，直到他失誤' },
    ],
  },
  p8: {
    start: NET,
    steps: [
      { shot: { from: [6, 14], to: [19.4, 27], by: 'them', h: 0.35 }, moves: [{ who: 'you', to: [18.6, 30] }], note: '球一直往邊線拉，把你帶出場' },
      { shot: { from: [19.4, 29], to: [3, 6], by: 'us', h: 0.45 }, moves: [{ who: 'you', to: [15, 30] }, { who: 'mate', to: [8, 30] }], note: '回深對角，換對方跑；搭檔往中間靠' },
    ],
  },
  p9: {
    start: { ...NET, you: [13, 32] },
    steps: [
      { shot: { from: [9, 13], to: [13, 31], by: 'them', h: 0 }, note: '扣殺直接打到你腳邊' },
      { shot: { from: [13, 32], to: [9, 18], by: 'us', h: 0.5 }, moves: [{ who: 'you', to: [13.5, 30] }], note: '重心放低、握拍放鬆，軟回廚房再站回線上' },
    ],
  },
  p10: {
    start: NET,
    steps: [
      { shot: { from: [6, 14], to: [15, 41], by: 'them', h: 1 }, moves: [{ who: 'mate', to: [13.5, 42] }], say: { who: 'mate', text: '我來！' }, note: '高吊球過頭頂，搭檔斜退去接' },
      { shot: { from: [14, 42], to: [10, 5], by: 'us', h: 0.6 }, moves: [{ who: 'mate', to: [6.5, 30] }], note: '你守住廚房線，搭檔回深球後再上網' },
    ],
  },
  p11: {
    start: { ...NET, you: [13, 42] },
    steps: [
      { shot: { from: [9, 13], to: [13, 41], by: 'them', h: 0.05 }, note: '被連續強攻打退到底線' },
      { shot: { from: [13, 42], to: [9, 18], by: 'us', h: 0.7 }, moves: [{ who: 'you', to: [14, 30] }], note: '高弧線放進廚房，換時間走回網前' },
    ],
  },
  p15: {
    start: NET,
    steps: [
      { shot: { from: [14, 14], to: [10, 29], by: 'them', h: 0.3 }, note: '球在中間，兩個人都想打' },
      { shot: { from: [10, 29.5], to: [10, 7], by: 'us', h: 0.2 }, moves: [{ who: 'mate', to: [8.6, 30] }], say: { who: 'mate', text: '我的！' }, note: '一個人喊「我的」，另一個人就讓開' },
    ],
  },
  p17: {
    start: NET,
    steps: [
      { shot: { from: [14, 14], to: [6, 29.5], by: 'them', h: 0.1 }, note: '對方一直打比較弱的搭檔' },
      { shot: { from: [8.5, 28.5], to: [10, 11], by: 'us', h: 0.05 }, moves: [{ who: 'you', to: [7.5, 29.6] }, { who: 'mate', to: [14, 30] }], say: { who: 'you', text: 'Switch！' }, note: '你橫切過去搶打，搭檔換到你原本的位置' },
    ],
  },
  p19: {
    start: { you: [10, 44], a: [10, 0] },
    steps: [
      { shot: { from: [10, 0], to: [2, 39], by: 'them', h: 0.2 }, moves: [{ who: 'you', to: [3, 42] }], note: '對方用角度讓你一直跑' },
      { shot: { from: [3, 42], to: [16, 3], by: 'us', h: 0.95 }, moves: [{ who: 'you', to: [10, 43] }, { who: 'a', to: [15, 0] }], note: '高吊到底線，換自己喘口氣，也讓對方跑' },
    ],
  },
  p20: {
    start: { you: [10, 44], a: [10, 0] },
    steps: [
      { moves: [{ who: 'a', to: [10, 14.5] }], note: '對方發完球立刻衝上網' },
      { shot: { from: [10, 43], to: [13, 4], by: 'us', h: 1 }, moves: [{ who: 'a', to: [12, 3] }], note: '吊過他的頭頂，逼他掉頭往回跑' },
    ],
  },
  p21: {
    start: { you: [11, 44], a: [10, 0] },
    steps: [
      { shot: { from: [11, 43], to: [17, 4], by: 'us', h: 0.3 }, moves: [{ who: 'a', to: [15.5, 0] }], note: '深球打到對方反手側' },
      { shot: { from: [16.5, 1], to: [11, 38], by: 'them', h: 0.4 }, moves: [{ who: 'a', to: [11, 0] }], note: '反手回球變軟' },
      { shot: { from: [11, 41], to: [17.5, 5], by: 'us', h: 0.2 }, note: '同一邊再打，直到他失誤或改變站位' },
    ],
  },
  p22: {
    start: NET,
    steps: [
      { shot: { from: [6, 14], to: [12, 29.5], by: 'them', h: 0.2 }, note: '第一球打你的反手' },
      { shot: { from: [12, 29.5], to: [7, 18], by: 'us', h: 0.35 }, note: '先軟回去' },
      { shot: { from: [6.5, 14.5], to: [12, 29], by: 'them', h: 0.15 }, note: '又是反手，節奏被你看穿了' },
      { shot: { from: [12, 28.8], to: [10, 12], by: 'us', h: 0 }, note: '反手提前準備好，主動往中間推' },
    ],
  },
  p23: {
    start: { you: [15, 30], mate: [5, 30], a: [6, 14], b: [14, 14] },
    lefty: 'mate',
    steps: [
      { shot: { from: [6, 14], to: [10, 28], by: 'them', h: 0.2 }, note: '左撇子站左邊時，中間是兩支反手' },
      { moves: [{ who: 'mate', to: [15, 30] }, { who: 'you', to: [5, 30] }], note: '疊站換位：左手到右邊、右手到左邊' },
      { shot: { from: [6, 14], to: [10, 28], by: 'them', h: 0.2 }, note: '對方再打中間' },
      { shot: { from: [9, 28.5], to: [10, 10], by: 'us', h: 0.05 }, moves: [{ who: 'you', to: [7.5, 30] }], note: '現在中間是兩支正手，直接進攻' },
    ],
  },
  p24: {
    start: NET,
    steps: [
      { shot: { from: [14, 14], to: [14, 29.6], by: 'them', h: 0 }, moves: [{ who: 'you', to: [16.2, 30] }], note: '球衝著身體來，先側移讓開' },
      { shot: { from: [14.4, 29.4], to: [12, 17.5], by: 'us', h: 0.15 }, note: '用反手短促推回對方廚房' },
    ],
  },
  p26: {
    start: NET,
    steps: [
      { shot: { from: [8, 15], to: [12, 28], by: 'them', h: 0.7 }, note: '對方回太高，機會球來了' },
      { shot: { from: [12, 28.5], to: [10, 11.5], by: 'us', h: 0 }, moves: [{ who: 'you', to: [12.5, 30] }], note: '往兩人中間、腳邊打，不要打正前方' },
    ],
  },
  p27: {
    start: { you: [14, 45], a: [5, 0] },
    steps: [
      { shot: { from: [14, 45], to: [5, 4], by: 'us', h: 0.4 }, note: '發球不求快，發深、發穩' },
      { shot: { from: [5, 1], to: [10, 36], by: 'them', h: 0.35 }, moves: [{ who: 'you', to: [11, 42] }], note: '等對方回來' },
      { shot: { from: [11, 41], to: [15, 4], by: 'us', h: 0.4 }, note: '回深、打弱邊，比誰先失誤' },
    ],
  },
  p28: {
    start: NET,
    steps: [
      { shot: { from: [6, 14], to: [2.5, 28], by: 'them', h: 0.3 }, moves: [{ who: 'mate', to: [3, 29.8] }, { who: 'you', to: [10, 30] }], note: '搭檔往左追球，你同時往中間補' },
      { shot: { from: [2.8, 29], to: [6, 18], by: 'us', h: 0.35 }, note: '兩個人像綁著繩子，距離不變' },
      { shot: { from: [6, 14.5], to: [10, 29], by: 'them', h: 0.1 }, note: '對方打中間，你已經站在那裡' },
    ],
  },
  p29: {
    start: { you: [15, 45], mate: [6, 45], a: [5, 0], b: [14, 14] },
    steps: [
      { shot: { from: [15, 45], to: [5, 18], by: 'miss', h: 0.35 }, note: '發進廚房就是失誤' },
      { shot: { from: [15, 45], to: [5, 5], by: 'us', h: 0.5 }, note: '瞄準對角發球區的後半，慢一點沒關係' },
    ],
  },
};

/** 心理、溝通類的情境不是站位問題，改用三個動作提示卡 */
export const PLAYBOOK_CUES: Record<string, string[]> = {
  p12: ['叫暫停', '深呼吸 3 次', '跟搭檔擊掌'],
  p13: ['不看 11 分', '只想下一球', '一球一球追'],
  p14: ['他是教練', '每球都在學', '不急著贏'],
  p16: ['「沒關係」', '「下一球」', '主動擊掌'],
  p18: ['賽前聊 5 分鐘', '選一個主題', '全場只做它'],
  p25: ['不回應', '跟搭檔說笑', '專心呼吸'],
  p30: ['找對球友', '互相尊重', '少打也沒關係'],
};

export const TECHNIQUE_BOARDS: Record<string, Board> = {
  'continental-grip': {
    start: { you: [10, 34], a: [10, 10] },
    steps: [
      { shot: { from: [10, 11], to: [13, 33], by: 'them', h: 0.1 }, note: '正手來，不用換握法' },
      { shot: { from: [12.5, 33], to: [10, 12], by: 'us', h: 0.1 }, note: '同一個握法直接推回' },
      { shot: { from: [10, 11], to: [7, 33], by: 'them', h: 0.1 }, note: '反手來，還是同一個握法' },
      { shot: { from: [7.5, 33], to: [10, 12], by: 'us', h: 0.1 }, note: '一種握法應付兩邊' },
    ],
  },
  dink: {
    start: NET,
    steps: [
      { shot: { from: [14, 29.5], to: [5, 18], by: 'us', h: 0.4 }, note: '對角線放進對方廚房' },
      { shot: { from: [5, 15], to: [14.5, 26], by: 'them', h: 0.4 }, note: '對方也只能軟回來' },
      { shot: { from: [14.5, 29], to: [6, 18.5], by: 'us', h: 0.4 }, note: '比耐心，等對方打高' },
    ],
  },
  'third-shot-drop': {
    start: { you: [14, 43], mate: [6, 43], a: [6, 14], b: [14, 14] },
    steps: [
      { shot: { from: [14, 42], to: [9, 18], by: 'us', h: 0.6 }, moves: [{ who: 'you', to: [14, 30] }, { who: 'mate', to: [6, 30] }], note: '高過網、落在廚房，趁這段時間上網' },
    ],
  },
  'forehand-drive': {
    start: { you: [14, 43], mate: [6, 43], a: [6, 14], b: [14, 14] },
    steps: [{ shot: { from: [15, 42], to: [10, 8], by: 'us', h: 0.05 }, note: '又平又快，瞄準兩個人中間' }],
  },
  'backhand-drive': {
    start: { you: [6, 43], mate: [14, 43], a: [6, 14], b: [14, 14] },
    steps: [{ shot: { from: [4.5, 42], to: [10, 8], by: 'us', h: 0.05 }, note: '非慣用側也能進攻' }],
  },
  serve: {
    start: { you: [15, 45], mate: [6, 45], a: [5, 0], b: [14, 14] },
    steps: [{ shot: { from: [15, 45], to: [5, 5], by: 'us', h: 0.5 }, note: '一定要發到對角發球區，越深越好' }],
  },
  'return-of-serve': {
    start: { you: [15, 45], mate: [6, 30], a: [5, -1], b: [15, 0] },
    steps: [
      { shot: { from: [5, -1], to: [15, 38], by: 'them', h: 0.4 }, note: '先讓球落地一次' },
      { shot: { from: [15, 43], to: [10, 3], by: 'us', h: 0.6 }, moves: [{ who: 'you', to: [14, 30] }], note: '回深球，跟著球往前上網' },
    ],
  },
  volley: {
    start: NET,
    steps: [
      { shot: { from: [10, 13], to: [14, 29.6], by: 'them', h: 0.15 }, note: '球還沒落地' },
      { shot: { from: [14, 29.6], to: [10, 10], by: 'us', h: 0 }, note: '在廚房線後方直接推出去' },
    ],
  },
  reset: {
    start: { ...NET, you: [14, 34] },
    steps: [
      { shot: { from: [14, 14], to: [14, 34], by: 'them', h: 0 }, note: '對方用力攻過來' },
      { shot: { from: [14, 34], to: [10, 18], by: 'us', h: 0.5 }, moves: [{ who: 'you', to: [14, 30] }], note: '吸掉力道，放回廚房重新開始' },
    ],
  },
  erne: {
    start: { ...NET, you: [17, 30] },
    steps: [
      { shot: { from: [15, 14.5], to: [19.6, 24.5], by: 'them', h: 0.3 }, moves: [{ who: 'you', to: [21.6, 25] }], note: '看準邊線的 Dink，繞過廚房跳到場外' },
      { shot: { from: [20.6, 24], to: [13, 9], by: 'us', h: 0 }, note: '在網邊直接攔截，腳沒踩到廚房就合法' },
    ],
  },
  atp: {
    start: { ...NET, you: [17, 30] },
    steps: [
      { shot: { from: [4, 15], to: [23.5, 30], by: 'them', h: 0.35 }, moves: [{ who: 'you', to: [24, 32.5] }], note: '球被拉到場外很遠' },
      { shot: { from: [24.3, 31], to: [17.5, 5], by: 'us', h: 0 }, moves: [{ who: 'you', to: [18, 31] }], note: '從網柱外側繞過去，不用高過網子' },
    ],
  },
  stacking: {
    start: { you: [15, 30], mate: [5, 30], a: [6, 14], b: [14, 14] },
    steps: [
      { moves: [{ who: 'mate', to: [15, 30] }, { who: 'you', to: [5, 30] }], note: '擊球後兩個人換邊，站回自己擅長的那側' },
      { shot: { from: [6, 14], to: [10, 28], by: 'them', h: 0.2 }, note: '對方打中間' },
      { shot: { from: [8.5, 28.5], to: [10, 10], by: 'us', h: 0.05 }, moves: [{ who: 'you', to: [7.5, 30] }], note: '強的那支正手剛好在中間' },
    ],
  },
};
