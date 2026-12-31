// 匹克球拍完整資料庫 - 2026
// 28 個品牌、69 款球拍規格對照（2027-01-01 更新）。價格記定價，不記特價。
// 選拍重點：初學者以「容錯、控球、價格」為優先，進階再追求力量與旋轉

export type PaddleBrand =
  | 'JOOLA' | 'Selkirk' | 'SLK by Selkirk' | 'Paddletek' | 'Six Zero' | 'Engage'
  | 'Franklin' | 'CRBN' | 'Gearbox' | 'PROLITE' | 'Vatic Pro' | 'Electrum'
  | 'Onix' | 'HEAD' | 'Niupipo' | '11SIX24' | 'Ronbus' | 'Friday'
  | 'Bread & Butter' | 'Volair' | 'Honolulu' | 'ProKennex' | 'LUZZ'
  | 'adidas' | 'RPM' | 'Facolos' | 'Diadem' | 'Spartus';

export type PaddleShape = '寬型 Widebody' | '長型 Elongated' | '混合 Hybrid';
export type CoreType = 'Polymer 聚合物' | 'Carbon 碳芯' | 'Foam 發泡芯' | 'Nomex 紙蜂窩' | 'Thermoformed 熱壓' | 'Kinetic 動能避震';
export type FaceMaterial = 'T300 碳纖' | 'T700 碳纖' | '玻璃纖維' | 'FiberFlex 玻璃纖維' | '複合材質' | 'Raw Carbon Fiber' | 'Kevlar 編織' | '石墨 Graphite';
export type PaddleLevel = '新手' | '中階' | '進階' | '職業';
export type PaddleTag = '小紅書熱門' | 'CP值首選' | '新手友善' | '近期熱搜' | '護肘友善' | '高顏值' | '電商爆款' | '經典長青';

/** 品牌所屬地／設計地。製造多集中於中國東莞、深圳、廈門一帶，此欄位指品牌歸屬而非代工地 */
export type PaddleOrigin = '美國' | '越南' | '中國' | '台灣' | '德國' | '奧地利' | '紐西蘭';

/**
 * 業界標準實測數據——僅收錄查得到公開實測來源者，查不到一律留空，不臆測。
 * 這些是第三方實驗室（Pickleball Studio / JohnKew / Pickleball Effect 等）
 * 以統一流程量測的數字，與廠商行銷數據不同。
 */
export interface LabSpec {
  /** 揮重 swing weight：揮動時的轉動慣量。新手 105-115、中階 112-118、進階 115-122 */
  swingWeight?: number;
  /** 扭轉慣量 twist weight：非甜蜜點擊球的穩定度。>6.5 容錯佳 */
  twistWeight?: number;
  /** 平衡點（距握把底端 mm）。數字越大越「頭重」 */
  balancePoint?: number;
  /** 實測旋轉轉速 RPM */
  spinRPM?: number;
  /** USAP PBCoR 彈性係數。上限自 2025-11-01 起收緊為 .43 */
  pbcor?: number;
  /** 數據來源說明 */
  source?: string;
}

/** 本站依公開規格推導的拍型定位（非實測，為分類標籤） */
export type PaddleArchetype = '爆發型' | '控制型' | '全能型' | '旋轉型';

export interface Paddle {
  slug: string;
  brand: PaddleBrand;
  model: string;
  year: number;
  level: PaddleLevel;
  shape: PaddleShape;
  weight: string;        // e.g. "7.8 oz"
  thickness: string;     // e.g. "16mm"
  core: CoreType;
  face: FaceMaterial;
  gripLength: string;    // e.g. "5.25"
  gripSize: string;      // e.g. "4.25"
  priceUSD?: number;
  /** 台灣通路定價。查不到台灣通路就留空，畫面改顯示美元定價，不要自己換算 */
  priceTWD?: number;
  rating: {
    power: number;       // 1-100
    control: number;
    spin: number;
    forgiveness: number;
  };
  endorser?: string;     // 代言選手
  highlights: string[];  // 2-4 個產品特色
  bestFor: string;       // 適合族群
  cons?: string;         // 缺點
  usapApproved: boolean; // USAP 認證
  discontinued?: boolean;
  /** 停產／被取代說明（顯示在卡片與詳情頁） */
  discontinuedNote?: string;
  /** 官方商品圖（public/paddles/<slug>.webp）。無圖者自動退回 SVG 示意圖。
   *  每張皆經人工目視比對確認為該型號本人，型號不符者一律不收。 */
  image?: string;
  /** 品牌所屬地 */
  origin?: PaddleOrigin;
  /** 第三方實測數據（僅在查得到來源時填寫） */
  lab?: LabSpec;
  /** 這支拍與眾不同之處：獨家技術、材料、設計取向 */
  specialty?: string;
  tags?: PaddleTag[];    // 熱門標籤（小紅書熱門 / CP值 / 新手友善…）
  colors: {              // 示意圖配色（拍面主色 / 點綴色）
    face: string;
    accent: string;
  };
}

export const PADDLE_DATABASE: Paddle[] = [
  // ===== JOOLA =====
  {
    slug: 'joola-perseus-pro-v-16mm',
    brand: 'JOOLA',
    model: 'Perseus Pro V 16mm',
    year: 2026,
    level: '職業',
    shape: '長型 Elongated',
    weight: '7.95 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: 'T700 碳纖',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 300,
    priceTWD: 9500,
    rating: { power: 95, control: 96, spin: 94, forgiveness: 89 },
    endorser: 'Ben Johns',
    highlights: ['2026 最新第五代旗艦', 'Ben Johns 親用款', 'KineticFrame 喉部彈性框架', '觸球吸震、出球更集中'],
    bestFor: 'DUPR 4.0+ 追求全能與精準的進階球員',
    cons: '入門者難駕馭，價格高',
    specialty: 'KineticFrame 把彈性框架做進拍頸，觸球時先吸震再回彈，是第五代與前代最大的結構差異。',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/joola-perseus-pro-v-16mm.webp',
    tags: ['近期熱搜', '小紅書熱門'],
    colors: { face: '#1a1a2e', accent: '#c9a86a' },
    lab: { swingWeight: 117, twistWeight: 6.26, balancePoint: 244, spinRPM: 2060, source: 'Pickleball Effect 實測（2026）' },
  },
  {
    slug: 'joola-perseus-pro-v-14mm',
    brand: 'JOOLA',
    model: 'Perseus Pro V 14mm',
    year: 2026,
    level: '職業',
    shape: '長型 Elongated',
    weight: '7.9 oz',
    thickness: '14mm',
    core: 'Thermoformed 熱壓',
    face: 'T700 碳纖',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 300,
    priceTWD: 9500,
    rating: { power: 98, control: 92, spin: 94, forgiveness: 83 },
    endorser: 'Ben Johns',
    highlights: ['2026 第五代 14mm 版', '更薄更快、揮速優勢', 'KineticFrame 喉部彈性框架', '單打與強攻首選'],
    bestFor: '攻擊型選手、單打愛好者',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/joola-perseus-pro-v-14mm.webp',
    colors: { face: '#1a1a2e', accent: '#c9a86a' },
  },
  {
    slug: 'joola-hyperion-cfs-16mm',
    brand: 'JOOLA',
    model: 'Hyperion CFS 16mm',
    year: 2022,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Polymer 聚合物',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 159.95,
    priceTWD: 6699,
    rating: { power: 91, control: 93, spin: 92, forgiveness: 85 },
    highlights: ['JOOLA 經典熱賣款', '均衡性能代名詞', 'CFS 碳摩擦面板旋轉佳', '二手市場流通量大'],
    bestFor: 'DUPR 3.5-4.5 中進階全能型',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/joola-hyperion-cfs-16mm.webp',
    tags: ['經典長青'],
    colors: { face: '#16213e', accent: '#e94560' },
  },
  {
    slug: 'joola-scorpeus-pro-iv',
    brand: 'JOOLA',
    model: 'Scorpeus Pro IV',
    year: 2024,
    level: '進階',
    shape: '寬型 Widebody',
    weight: '7.9 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: 'T700 碳纖',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceUSD: 229.95,
    priceTWD: 8800,
    rating: { power: 92, control: 95, spin: 93, forgiveness: 90 },
    endorser: 'Collin Johns',
    highlights: ['Collin Johns 使用', '寬型甜蜜點大', '控球型 Perseus 替代', '低震感手肘友善'],
    bestFor: '控球型進階選手',
    origin: '美國',
    discontinued: true,
    discontinuedNote: 'JOOLA Pro V 系列 2026 年 2 月上市取代 Pro IV，美國零售已清倉降價',
    usapApproved: true,
    image: '/paddles/joola-scorpeus-pro-iv.webp',
    colors: { face: '#0f3460', accent: '#e2b04a' },
  },
  {
    slug: 'joola-magnus-3',
    brand: 'JOOLA',
    model: 'Magnus Pro IV',
    year: 2024,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.1 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: 'T700 碳纖',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceTWD: 8800,
    rating: { power: 96, control: 88, spin: 90, forgiveness: 82 },
    endorser: 'Tyson McGuffin',
    highlights: ['Tyson McGuffin 簽名', '強力底線抽球', '長型進攻'],
    bestFor: '進攻型選手、底線主攻',
    cons: '略重、軟球手感較硬',
    origin: '美國',
    discontinued: true,
    discontinuedNote: 'JOOLA Pro V 系列 2026 年 2 月上市取代 Pro IV，美國零售已清倉降價',
    usapApproved: true,
    image: '/paddles/joola-magnus-3.webp',
    colors: { face: '#232323', accent: '#ff6b35' },
  },

  {
    slug: 'joola-agassi-graf-pro-iv',
    brand: 'JOOLA',
    model: 'Agassi / Graf Pro IV 16mm',
    year: 2025,
    level: '進階',
    shape: '混合 Hybrid',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: 'T700 碳纖',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 229.95,
    priceTWD: 8800,
    rating: { power: 91, control: 94, spin: 92, forgiveness: 91 },
    endorser: 'Andre Agassi / Steffi Graf',
    highlights: ['網球傳奇 Agassi 與 Graf 聯名', 'Tech Flex Power 底緣發泡擴大甜蜜點', '5.5" 長握把利雙手反拍', '網球轉項玩家的親切選擇'],
    bestFor: '網球轉打匹克球、想要大甜蜜點的中進階',
    origin: '美國',
    discontinued: true,
    discontinuedNote: 'JOOLA Pro V 系列 2026 年 2 月上市取代 Pro IV，美國零售已清倉降價',
    usapApproved: true,
    tags: ['近期熱搜'],
    colors: { face: '#14213d', accent: '#fca311' },
  },

  // ===== Selkirk =====
  {
    slug: 'selkirk-labs-boomstik',
    brand: 'Selkirk',
    model: 'LABS Project Boomstik',
    year: 2025,
    level: '職業',
    shape: '長型 Elongated',
    weight: '8.1 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 333,
    priceTWD: 10440,
    rating: { power: 97, control: 88, spin: 93, forgiveness: 80 },
    highlights: ['Selkirk LABS 實驗系列', '長型進攻火力頂級', '台灣有現貨通路（美版／亞版）'],
    bestFor: 'DUPR 4.5+ 純進攻流',
    cons: '容錯偏低，新手不易駕馭；美版與亞版規格略有差異',
    origin: '美國',
    discontinued: true,
    discontinuedNote: '後繼為 2026 年 6 月的 OMNI 與 11 月的 Boomstik ST',
    usapApproved: true,
    image: '/paddles/selkirk-labs-boomstik.webp',
    tags: ['近期熱搜'],
    colors: { face: '#1a1a1a', accent: '#ff4d00' },
  },
  {
    slug: 'selkirk-luxx-control-air-invikta',
    brand: 'Selkirk',
    model: 'LUXX Control Air Invikta',
    year: 2023,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '20mm',
    core: 'Foam 發泡芯',
    face: 'T700 碳纖',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceUSD: 250,
    priceTWD: 8500,
    rating: { power: 84, control: 99, spin: 92, forgiveness: 93 },
    highlights: ['20mm 超厚控球王', 'Float Foam 發泡邊框', 'Dink 對戰穩定度頂級', '手感極軟'],
    bestFor: '控球流、網前 Dink 戰術愛好者',
    cons: '力量偏弱，殺球需自帶揮速',
    specialty: '20mm 是市售最厚的核心之一，配合 Float Foam 發泡邊框，觸球停留時間長，小球控制力為資料庫之最。',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/selkirk-luxx-control-air-invikta.webp',
    tags: ['小紅書熱門'],
    colors: { face: '#2d132c', accent: '#f0a500' },
  },
  {
    slug: 'selkirk-vanguard-power-air',
    brand: 'Selkirk',
    model: 'Vanguard Power Air Invikta',
    year: 2023,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.1 oz',
    thickness: '16mm',
    core: 'Polymer 聚合物',
    face: 'T700 碳纖',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceTWD: 8200,
    rating: { power: 94, control: 89, spin: 91, forgiveness: 84 },
    highlights: ['空氣動力學開孔喉部', '揮拍速度快', '進攻火力充足'],
    bestFor: '進攻型中進階',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/selkirk-vanguard-power-air.webp',
    colors: { face: '#101820', accent: '#ee2737' },
  },
  {
    slug: 'selkirk-amped-s2',
    brand: 'Selkirk',
    model: 'Amped Epic / S2',
    year: 2021,
    level: '中階',
    shape: '寬型 Widebody',
    weight: '7.9 oz',
    thickness: '16mm',
    core: 'Polymer 聚合物',
    face: 'FiberFlex 玻璃纖維',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceTWD: 4900,
    rating: { power: 85, control: 92, spin: 87, forgiveness: 93 },
    highlights: ['新手友善的 Selkirk', 'S2 甜蜜點極大', '玻纖容錯高', '長青經典款'],
    bestFor: 'DUPR 2.5-3.5 新手進階',
    origin: '美國',
    usapApproved: true,
    tags: ['經典長青', '新手友善'],
    colors: { face: '#1b3b6f', accent: '#65c3ba' },
  },

  // ===== SLK by Selkirk（Selkirk 平價副牌）=====
  {
    slug: 'slk-halo-control-max',
    brand: 'SLK by Selkirk',
    model: 'Halo Control Max 16mm',
    year: 2024,
    level: '中階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Polymer 聚合物',
    face: 'Raw Carbon Fiber',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceUSD: 150,
    priceTWD: 4600,
    rating: { power: 85, control: 92, spin: 90, forgiveness: 90 },
    highlights: ['Selkirk 技術下放平價副牌', '原始碳纖面板', '半價體驗大廠品質'],
    bestFor: '想升級碳纖拍的新手/中階',
    origin: '美國',
    discontinued: true,
    discontinuedNote: 'Selkirk 2026 年 2 月宣布 Halo 系列退役，由 SLK Dauntless 接替',
    usapApproved: true,
    tags: ['CP值首選'],
    colors: { face: '#0b2545', accent: '#8da9c4' },
  },
  {
    slug: 'slk-neo-2',
    brand: 'SLK by Selkirk',
    model: 'NEO 2.0',
    year: 2024,
    level: '新手',
    shape: '寬型 Widebody',
    weight: '7.6 oz',
    thickness: '13mm',
    core: 'Polymer 聚合物',
    face: '玻璃纖維',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceUSD: 60,
    priceTWD: 1990,
    rating: { power: 75, control: 86, spin: 78, forgiveness: 94 },
    highlights: ['兩千有找的大廠入門拍', '輕量好上手', '甜蜜點大'],
    bestFor: '第一支拍、預算有限的完全新手',
    cons: '進步到中階後會想換',
    origin: '美國',
    usapApproved: true,
    tags: ['新手友善', 'CP值首選'],
    colors: { face: '#227c9d', accent: '#ffcb77' },
  },

  // ===== Paddletek =====
  {
    slug: 'paddletek-tempest-wave-pro',
    brand: 'Paddletek',
    model: 'Tempest Wave Pro',
    year: 2019,
    level: '中階',
    shape: '寬型 Widebody',
    weight: '7.8 oz',
    thickness: '13mm',
    core: 'Polymer 聚合物',
    face: '石墨 Graphite',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceUSD: 150,
    priceTWD: 4600,
    rating: { power: 82, control: 93, spin: 85, forgiveness: 91 },
    highlights: ['十年長青控球經典', '石墨面板手感細膩', '無數教練推薦的第二支拍'],
    bestFor: '重視手感與控球的新手升級',
    origin: '美國',
    usapApproved: true,
    tags: ['經典長青'],
    colors: { face: '#22333b', accent: '#5bc0be' },
  },
  {
    slug: 'paddletek-bantam-ts-5',
    brand: 'Paddletek',
    model: 'Bantam TS-5 Pro',
    year: 2023,
    level: '中階',
    shape: '寬型 Widebody',
    weight: '7.8 oz',
    thickness: '14.3mm',
    core: 'Polymer 聚合物',
    face: '玻璃纖維',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceTWD: 5200,
    rating: { power: 88, control: 90, spin: 86, forgiveness: 92 },
    highlights: ['Bantam 系列彈性核心', '甜蜜點大', '攻守均衡'],
    bestFor: '想要多一點力量的中階球員',
    origin: '美國',
    usapApproved: true,
    colors: { face: '#3d0000', accent: '#ffd23f' },
  },
  {
    slug: 'paddletek-bantam-alw-c',
    brand: 'Paddletek',
    model: 'Bantam TKO-C 14.3mm',
    year: 2024,
    level: '職業',
    shape: '混合 Hybrid',
    weight: '8.0 oz',
    thickness: '14.3mm',
    core: 'Polymer 聚合物',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceUSD: 199.99,
    priceTWD: 6850,
    rating: { power: 93, control: 94, spin: 93, forgiveness: 88 },
    endorser: 'Anna Leigh Waters',
    highlights: ['女子世界第一 ALW 親用款', '攻擊力與控球兼備', '細握把適合小手'],
    bestFor: '女性球員、全能型進階選手',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/paddletek-bantam-alw-c.webp',
    tags: ['近期熱搜', '小紅書熱門'],
    colors: { face: '#4b0082', accent: '#ff7bac' },
  },

  // ===== Six Zero =====
  {
    slug: 'six-zero-double-black-diamond',
    brand: 'Six Zero',
    model: 'Double Black Diamond Control 14mm',
    year: 2023,
    level: '進階',
    shape: '混合 Hybrid',
    weight: '7.9 oz',
    thickness: '14mm',
    core: 'Thermoformed 熱壓',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 180,
    priceTWD: 5300,
    rating: { power: 92, control: 93, spin: 95, forgiveness: 87 },
    highlights: ['海外論壇公認 CP 值神拍', '旋轉頂級', '性能接近旗艦、價格少 40%'],
    bestFor: '預算有限但要職業級性能',
    origin: '紐西蘭',
    usapApproved: true,
    image: '/paddles/six-zero-double-black-diamond.webp',
    tags: ['CP值首選', '近期熱搜'],
    colors: { face: '#111111', accent: '#00b4d8' },
  },
  {
    slug: 'six-zero-ruby',
    brand: 'Six Zero',
    model: 'Ruby',
    year: 2025,
    level: '職業',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '14mm',
    core: 'Foam 發泡芯',
    face: 'Kevlar 編織',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceTWD: 7900,
    rating: { power: 95, control: 92, spin: 94, forgiveness: 84 },
    highlights: ['全發泡核心新世代', 'Kevlar 紅色編織面板', '力量與手感兼得'],
    bestFor: 'DUPR 4.0+ 想嘗鮮發泡芯科技',
    specialty: '全發泡核心搭配 Kevlar 編織面板，Kevlar 的韌性讓面板在高速擊球下形變更小。',
    origin: '紐西蘭',
    usapApproved: true,
    image: '/paddles/six-zero-ruby.webp',
    tags: ['近期熱搜', '高顏值'],
    colors: { face: '#7b1e1e', accent: '#f4d35e' },
  },

  // ===== Engage =====
  {
    slug: 'engage-pursuit-pro1',
    brand: 'Engage',
    model: 'Pursuit Pro EX 6.0',
    year: 2024,
    level: '進階',
    shape: '混合 Hybrid',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Polymer 聚合物',
    face: 'Raw Carbon Fiber',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceUSD: 129.99,
    priceTWD: 7500,
    rating: { power: 89, control: 94, spin: 91, forgiveness: 92 },
    highlights: ['美國老牌品質穩定', '甜蜜點大', '控球與容錯兼顧'],
    bestFor: 'DUPR 3.0-4.5 全能型',
    origin: '美國',
    usapApproved: true,
    colors: { face: '#013a63', accent: '#61a5c2' },
  },

  // ===== Franklin =====
  {
    slug: 'franklin-signature-pro',
    brand: 'Franklin',
    model: 'Signature Pro Series 16mm',
    year: 2023,
    level: '中階',
    shape: '寬型 Widebody',
    weight: '7.9 oz',
    thickness: '16mm',
    core: 'Polymer 聚合物',
    face: '複合材質',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceUSD: 100,
    priceTWD: 3200,
    rating: { power: 84, control: 90, spin: 88, forgiveness: 92 },
    highlights: ['MaxGrit 高摩擦表面', '美國國民品牌', '新手升級首選之一'],
    bestFor: '新手進階到中階',
    origin: '美國',
    usapApproved: true,
    tags: ['新手友善', 'CP值首選'],
    colors: { face: '#1d3557', accent: '#e63946' },
  },
  {
    slug: 'franklin-c45',
    brand: 'Franklin',
    model: 'C45 16mm',
    year: 2024,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.1 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 229.99,
    priceTWD: 7200,
    rating: { power: 93, control: 91, spin: 93, forgiveness: 85 },
    endorser: 'Christian Alshon',
    highlights: ['Christian Alshon 使用', 'Franklin 首款頂級熱壓拍', '45° 碳纖編織'],
    bestFor: '進攻型進階選手',
    origin: '美國',
    usapApproved: true,
    colors: { face: '#212529', accent: '#4cc9f0' },
  },

  // ===== CRBN =====
  {
    slug: 'crbn-1x-power',
    brand: 'CRBN',
    model: '1X Power Series 14mm',
    year: 2023,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.1 oz',
    thickness: '14mm',
    core: 'Thermoformed 熱壓',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceUSD: 229.99,
    priceTWD: 7900,
    rating: { power: 96, control: 87, spin: 93, forgiveness: 81 },
    highlights: ['重量級進攻', '底線抽球威脅', '熱壓成型剛性強'],
    bestFor: '進攻型、手臂力量好',
    cons: '長時間打手肘易累',
    origin: '美國',
    usapApproved: true,
    colors: { face: '#0d0d0d', accent: '#d90429' },
  },
  {
    slug: 'crbn-trufoam-genesis',
    brand: 'CRBN',
    model: 'TruFoam Genesis 16mm',
    year: 2025,
    level: '職業',
    shape: '混合 Hybrid',
    weight: '7.9 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: 'Raw Carbon Fiber',
    gripLength: '5.25"',
    gripSize: '4.125"',
    priceTWD: 9800,
    rating: { power: 94, control: 94, spin: 95, forgiveness: 86 },
    highlights: ['100% 發泡核心先驅', '甜蜜點均勻不衰減', '耐用度大幅提升'],
    bestFor: '追求最新科技的職業級選手',
    specialty: '100% 發泡核心取代傳統蜂窩芯，甜蜜點分布更均勻，且不像蜂窩芯會隨使用時間塌陷衰減。',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/crbn-trufoam-genesis.webp',
    tags: ['近期熱搜'],
    colors: { face: '#001219', accent: '#94d2bd' },
  },

  // ===== Gearbox =====
  {
    slug: 'gearbox-pro-power-elongated',
    brand: 'Gearbox',
    model: 'Pro Power Elongated',
    year: 2023,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '14mm',
    core: 'Carbon 碳芯',
    face: 'T700 碳纖',
    gripLength: '5.625"',
    gripSize: '4.0"',
    priceTWD: 8900,
    rating: { power: 96, control: 86, spin: 90, forgiveness: 78 },
    highlights: ['SST 一體碳纖結構（無聚合物芯）', '力量怪獸', '獨家專利製程'],
    bestFor: '力量流、想要極致出球速度',
    cons: '握把偏細、手感獨特需適應；USAP 核准已於 2025-07-01 失效，不能用於 USAP 認證賽事；後繼為 Pro Ultimate Power 與 Pressure X',
    specialty: 'SST 一體碳纖結構完全不用聚合物蜂窩芯，整支拍由碳纖維構成，手感與出球邏輯與主流拍截然不同。',
    origin: '美國',
    usapApproved: false,
    image: '/paddles/gearbox-pro-power-elongated.webp',
    colors: { face: '#240046', accent: '#ff9e00' },
  },

  // ===== PROLITE =====
  {
    slug: 'prolite-titan-pro',
    brand: 'PROLITE',
    model: 'Titan Pro Black Diamond',
    year: 2021,
    level: '新手',
    shape: '寬型 Widebody',
    weight: '7.7 oz',
    thickness: '12.7mm',
    core: 'Polymer 聚合物',
    face: '玻璃纖維',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceTWD: 3400,
    rating: { power: 78, control: 89, spin: 80, forgiveness: 96 },
    highlights: ['美國最老匹克球品牌之一', '甜蜜點超大', '輕量手臂友善'],
    bestFor: 'DUPR 2.0-3.0 完全新手',
    cons: '力量較弱',
    origin: '美國',
    usapApproved: true,
    tags: ['新手友善'],
    colors: { face: '#343a40', accent: '#74c69d' },
  },

  // ===== Vatic Pro =====
  {
    slug: 'vatic-pro-prism-flash',
    brand: 'Vatic Pro',
    model: 'Prism Flash 16mm',
    year: 2023,
    level: '中階',
    shape: '長型 Elongated',
    weight: '7.9 oz',
    thickness: '16mm',
    core: 'Polymer 聚合物',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceUSD: 100,
    priceTWD: 3300,
    rating: { power: 86, control: 91, spin: 92, forgiveness: 88 },
    highlights: ['百元美金神拍', '海外新手社群推薦率極高', '控球與旋轉超越價位'],
    bestFor: '第一次換碳纖拍的預算型玩家',
    origin: '美國',
    usapApproved: true,
    tags: ['CP值首選', '小紅書熱門', '新手友善'],
    colors: { face: '#1a1b41', accent: '#baff29' },
  },
  {
    slug: 'vatic-pro-flash',
    brand: 'Vatic Pro',
    model: 'Flash 14mm',
    year: 2023,
    level: '進階',
    shape: '長型 Elongated',
    weight: '7.9 oz',
    thickness: '14mm',
    core: 'Thermoformed 熱壓',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceTWD: 4200,
    rating: { power: 91, control: 89, spin: 93, forgiveness: 85 },
    highlights: ['新興品牌高 CP', '熱壓成型力量足', '旋轉出色'],
    bestFor: '預算有限的進攻型玩家',
    origin: '美國',
    usapApproved: true,
    tags: ['CP值首選'],
    colors: { face: '#231942', accent: '#e0aaff' },
  },

  // ===== Electrum =====
  {
    slug: 'electrum-model-e-pro',
    brand: 'Electrum',
    model: 'Model E Elite',
    year: 2023,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '13mm',
    core: 'Polymer 聚合物',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceTWD: 7200,
    rating: { power: 94, control: 88, spin: 94, forgiveness: 82 },
    highlights: ['13mm 超薄手感直接', '旋轉頂級', '小眾高手品牌'],
    bestFor: '進階進攻型',
    origin: '美國',
    usapApproved: true,
    colors: { face: '#2b2d42', accent: '#ffd60a' },
  },

  // ===== Onix =====
  {
    slug: 'onix-z5',
    brand: 'Onix',
    model: 'Z5 Graphite',
    year: 2016,
    level: '新手',
    shape: '寬型 Widebody',
    weight: '7.8 oz',
    thickness: '12.7mm',
    core: 'Nomex 紙蜂窩',
    face: '石墨 Graphite',
    gripLength: '5"',
    gripSize: '4.25"',
    priceUSD: 90,
    priceTWD: 2800,
    rating: { power: 84, control: 85, spin: 78, forgiveness: 90 },
    highlights: ['史上最暢銷入門拍之一', 'Nomex 核心出球脆彈', '網球轉項玩家最愛'],
    bestFor: '喜歡直接手感的新手、網球轉匹克球',
    cons: 'Nomex 核心聲音大、震手感明顯',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/onix-z5.webp',
    tags: ['經典長青', '電商爆款'],
    colors: { face: '#1f7a8c', accent: '#ffbf00' },
  },
  {
    slug: 'onix-evoke-premier',
    brand: 'Onix',
    model: 'Evoke Premier',
    year: 2021,
    level: '中階',
    shape: '寬型 Widebody',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Polymer 聚合物',
    face: '複合材質',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceTWD: 4900,
    rating: { power: 88, control: 90, spin: 86, forgiveness: 89 },
    endorser: 'Matt Wright & Lucy Kovalova（曾用）',
    highlights: ['職業雙打冠軍曾用款', '平衡全面', '耐用度佳'],
    bestFor: '中階全能型',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/onix-evoke-premier.webp',
    colors: { face: '#264653', accent: '#e76f51' },
  },

  // ===== HEAD（實體通路好買）=====
  {
    slug: 'head-radical-elite',
    brand: 'HEAD',
    model: 'Radical Elite',
    year: 2022,
    level: '新手',
    shape: '寬型 Widebody',
    weight: '8.1 oz',
    thickness: '13mm',
    core: 'Polymer 聚合物',
    face: '玻璃纖維',
    gripLength: '5"',
    gripSize: '4.25"',
    priceUSD: 50,
    priceTWD: 1690,
    rating: { power: 78, control: 85, spin: 77, forgiveness: 93 },
    highlights: ['大廠背書的千元級入門拍', '台灣體育用品店好買', '耐操抗撞'],
    bestFor: '想先花小錢試試匹克球的人',
    cons: '性能天花板低',
    origin: '奧地利',
    usapApproved: true,
    tags: ['新手友善', 'CP值首選'],
    colors: { face: '#f77f00', accent: '#003049' },
  },
  {
    slug: 'head-radical-tour',
    brand: 'HEAD',
    model: 'Radical Tour Co',
    year: 2023,
    level: '中階',
    shape: '寬型 Widebody',
    weight: '8.0 oz',
    thickness: '14mm',
    core: 'Polymer 聚合物',
    face: '石墨 Graphite',
    gripLength: '5"',
    gripSize: '4.25"',
    priceUSD: 130,
    priceTWD: 3900,
    rating: { power: 85, control: 89, spin: 84, forgiveness: 90 },
    highlights: ['網球大廠工藝', '控制取向', '品質穩定保固完善'],
    bestFor: '網球/壁球轉項的中階玩家',
    origin: '奧地利',
    usapApproved: true,
    colors: { face: '#d62828', accent: '#fcbf49' },
  },

  // ===== Niupipo（電商爆款）=====
  {
    slug: 'niupipo-mx07',
    brand: 'Niupipo',
    model: 'MX-07',
    year: 2021,
    level: '新手',
    shape: '寬型 Widebody',
    weight: '8.0 oz',
    thickness: '13mm',
    core: 'Polymer 聚合物',
    face: '玻璃纖維',
    gripLength: '4.75"',
    gripSize: '4.25"',
    priceUSD: 45,
    priceTWD: 1290,
    rating: { power: 75, control: 84, spin: 76, forgiveness: 95 },
    highlights: ['Amazon / 蝦皮銷量王', 'USAPA 認證千元拍', '常見兩支組合裝更划算'],
    bestFor: '完全新手、想買一組全家一起玩',
    cons: '進階後必換，轉賣殘值低',
    origin: '中國',
    usapApproved: true,
    tags: ['電商爆款', '小紅書熱門', '新手友善'],
    colors: { face: '#023e8a', accent: '#48cae4' },
  },

  // ===== 11SIX24 =====
  {
    slug: 'elevensix24-jelly-bean',
    brand: '11SIX24',
    model: 'Jelly Bean',
    year: 2024,
    level: '新手',
    shape: '寬型 Widebody',
    weight: '7.7 oz',
    thickness: '16mm',
    core: 'Polymer 聚合物',
    face: '玻璃纖維',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceUSD: 100,
    priceTWD: 3300,
    rating: { power: 80, control: 88, spin: 82, forgiveness: 94 },
    highlights: ['馬卡龍配色高顏值', '社群曬拍熱門款', '軟彈手感新手不震手'],
    bestFor: '重視顏值與手感的新手',
    origin: '美國',
    discontinued: true,
    discontinuedNote: 'Jelly Bean 2 於 2026 年 8 月上市（但新款僅 UPA-A，未列 USAP 清單）',
    usapApproved: true,
    image: '/paddles/elevensix24-jelly-bean.webp',
    tags: ['高顏值', '小紅書熱門', '新手友善'],
    colors: { face: '#ffafcc', accent: '#a2d2ff' },
  },
  {
    slug: 'elevensix24-hurache-x',
    brand: '11SIX24',
    model: 'Hurache-X Control 16mm',
    year: 2024,
    level: '進階',
    shape: '混合 Hybrid',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 160,
    priceTWD: 5300,
    rating: { power: 88, control: 94, spin: 92, forgiveness: 90 },
    highlights: ['海外評測網高分常客', '控球容錯雙高', '中價位打旗艦性能'],
    bestFor: 'DUPR 3.5+ 控球流',
    origin: '美國',
    usapApproved: true,
    tags: ['CP值首選', '近期熱搜'],
    colors: { face: '#283618', accent: '#dda15e' },
  },

  // ===== Ronbus =====
  {
    slug: 'ronbus-r1-16',
    brand: 'Ronbus',
    model: 'R1.16',
    year: 2023,
    level: '中階',
    shape: '長型 Elongated',
    weight: '7.9 oz',
    thickness: '16mm',
    core: 'Polymer 聚合物',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceUSD: 80,
    priceTWD: 2690,
    rating: { power: 84, control: 91, spin: 90, forgiveness: 88 },
    highlights: ['80 美金碳纖拍天花板', '論壇 CP 值討論常勝軍', '控球旋轉遠超價位'],
    bestFor: '學生黨、預算 3 千內想要碳纖拍',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/ronbus-r1-16.webp',
    tags: ['CP值首選', '小紅書熱門'],
    colors: { face: '#10002b', accent: '#c77dff' },
  },

  // ===== Friday =====
  {
    slug: 'friday-original-2',
    brand: 'Friday',
    model: 'Original 2.0 16mm',
    year: 2024,
    level: '中階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 110,
    priceTWD: 3600,
    rating: { power: 89, control: 89, spin: 91, forgiveness: 86 },
    highlights: ['百元價位少見的熱壓工藝', '性能均衡無明顯短板', '新銳品牌口碑快速累積'],
    bestFor: '想一步到位買熱壓拍的預算玩家',
    origin: '美國',
    usapApproved: true,
    tags: ['CP值首選'],
    colors: { face: '#003566', accent: '#ffc300' },
  },

  // ===== Bread & Butter =====
  {
    slug: 'bread-butter-filth',
    brand: 'Bread & Butter',
    model: 'Filth 16mm',
    year: 2023,
    level: '進階',
    shape: '混合 Hybrid',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 165,
    priceTWD: 5900,
    rating: { power: 93, control: 88, spin: 93, forgiveness: 85 },
    highlights: ['塗鴉街頭風設計辨識度極高', '出球彈度大（Pop 強）', '社群話題度高'],
    bestFor: '進攻型、喜歡張揚設計的玩家',
    cons: '彈性大，細膩小球需適應',
    origin: '美國',
    usapApproved: true,
    tags: ['高顏值', '小紅書熱門'],
    colors: { face: '#e07be0', accent: '#231123' },
  },

  // ===== Volair =====
  {
    slug: 'volair-mach-1-forza',
    brand: 'Volair',
    model: 'Mach 1 Forza 16mm',
    year: 2023,
    level: '進階',
    shape: '混合 Hybrid',
    weight: '8.1 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 99.99,
    priceTWD: 5600,
    rating: { power: 90, control: 90, spin: 91, forgiveness: 88 },
    highlights: ['甜蜜點大的熱壓拍', '攻守轉換順', '新銳品牌評測高分'],
    bestFor: '中階升進階的全能型',
    origin: '美國',
    usapApproved: true,
    colors: { face: '#03045e', accent: '#00f5d4' },
  },

  // ===== Honolulu =====
  {
    slug: 'honolulu-j2k',
    brand: 'Honolulu',
    model: 'J2K 16mm',
    year: 2024,
    level: '進階',
    shape: '混合 Hybrid',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: 'Kevlar 編織',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 155,
    priceTWD: 5900,
    rating: { power: 91, control: 92, spin: 94, forgiveness: 87 },
    highlights: ['Kevlar 編織面板話題款', '2024-25 海外爆紅', '旋轉與手感兼得'],
    bestFor: '想嘗鮮 Kevlar 面板的中進階玩家',
    specialty: 'Kevlar 編織面板在 2024-25 帶起一波話題，抓球感與碳纖不同，旋轉衰減較慢。',
    origin: '美國',
    usapApproved: true,
    tags: ['近期熱搜', '小紅書熱門'],
    colors: { face: '#8338ec', accent: '#ffbe0b' },
  },

  // ===== ProKennex（護肘）=====
  {
    slug: 'prokennex-black-ace-pro',
    brand: 'ProKennex',
    model: 'Black Ace Pro',
    year: 2023,
    level: '進階',
    shape: '寬型 Widebody',
    weight: '7.9 oz',
    thickness: '14mm',
    core: 'Kinetic 動能避震',
    face: 'T700 碳纖',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceUSD: 200,
    priceTWD: 8300,
    rating: { power: 91, control: 92, spin: 89, forgiveness: 88 },
    highlights: ['獨家 Kinetic 動能避震艙', '網球肘/手腕傷球友救星', '台灣品牌代工淵源深'],
    bestFor: '有手肘手腕舊傷、重視健康打球的人',
    cons: '價格高、手感獨特需適應；USAP 核准已於 2025-07-01 失效，不能用於 USAP 認證賽事',
    specialty: '獨家 Kinetic 動能避震艙以可動配重吸收衝擊，是少數以「減少手肘負擔」為設計主軸的球拍；母公司光男企業為台灣老牌球拍製造商。',
    origin: '台灣',
    usapApproved: false,
    tags: ['護肘友善'],
    colors: { face: '#000000', accent: '#c0c0c0' },
  },

  // ===== LUZZ（台灣通路能見度最高的匹克球拍品牌之一）=====
  {
    slug: 'luzz-pro-4',
    brand: 'LUZZ',
    model: 'Pro 4（龍捲風／地獄火）',
    year: 2025,
    level: '中階',
    shape: '寬型 Widebody',
    weight: '7.9 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: 'T700 碳纖',
    gripLength: '5.25"',
    gripSize: '4.25"',
    priceTWD: 5280,
    rating: { power: 89, control: 91, spin: 90, forgiveness: 92 },
    highlights: ['UPA-A + USAP PBCoR .43 雙認證', 'PEBAZ 核心 + MPP 微孔泡棉吸震', '3D 凹槽碳纖拍面增旋轉', '台灣 momo／PChome／實體店都買得到'],
    bestFor: '想要台灣現貨、售後方便的中階球員',
    specialty: 'PEBAZ 核心加 MPP 微孔泡棉，主打吸收九成衝擊力；通過 UPA-A 與 USAP PBCoR .43 雙認證。',
    origin: '美國',
    usapApproved: true,
    tags: ['新手友善'],
    colors: { face: '#8b0000', accent: '#ffb703' },
  },

  // ===== adidas（大廠背書、台灣通路好找）=====
  {
    slug: 'adidas-metalbone-lp',
    brand: 'adidas',
    model: 'Metalbone LP',
    year: 2025,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Polymer 聚合物',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceTWD: 7500,
    rating: { power: 93, control: 90, spin: 93, forgiveness: 86 },
    highlights: ['三條線大廠出品、辨識度高', 'Spin Blade Max 表面處理增旋轉', '可調配重系統（側邊與頂部加重）', '低密度 PP 蜂窩芯 + 一體成型'],
    bestFor: '想要大廠品質保證的進攻型中進階',
    cons: '偏進攻取向，純新手容錯感不如寬型拍；USAP 核准清單查無此型號（零售標示多為 UPA-A），參加 USAP 認證賽事前請先確認',
    specialty: '可調配重系統可在側邊與頂部加掛配重片，等於讓使用者自行微調揮重與平衡點——這在市售拍中相當少見。',
    origin: '德國',
    usapApproved: false,
    tags: ['近期熱搜'],
    colors: { face: '#111111', accent: '#eeeeee' },
  },

  // ===== RPM =====
  {
    slug: 'rpm-friction-pro-v2-16mm',
    brand: 'RPM',
    model: 'Friction Pro V2 Elongated 16mm',
    year: 2025,
    level: '進階',
    shape: '長型 Elongated',
    weight: '7.9 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: 'Raw Carbon Fiber',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceUSD: 250,
    priceTWD: 8430,
    rating: { power: 92, control: 91, spin: 96, forgiveness: 89 },
    endorser: 'James Ignatowich',
    lab: { swingWeight: 117, twistWeight: 7.4, source: '品牌公開規格' },
    specialty: 'CarbonBite 面板搭配 Tri-Density 三密度核心與 EVA 發泡邊環，扭轉慣量 7.4 屬高容錯，甜蜜點在同級長型拍中偏大。',
    highlights: ['世界前十 James Ignatowich 共同設計', 'CarbonBite 面板旋轉頂尖', 'Tri-Density 核心 + EVA 發泡邊環', '甜蜜點大、旋轉導向'],
    bestFor: '旋轉流、想用弧線與落點壓制對手',
    origin: '美國',
    usapApproved: true,
    colors: { face: '#1d2d44', accent: '#a8e10c' },
  },

  // ===== Facolos（越南品牌，UPA／PPA Tour Asia 2026 官方球拍夥伴）=====
  {
    slug: 'facolos-elite-x-16mm',
    brand: 'Facolos',
    model: 'Elite X 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: 'T700 碳纖',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 160,
    priceTWD: 5300,
    rating: { power: 90, control: 93, spin: 93, forgiveness: 89 },
    highlights: ['UPA／PPA Tour Asia 2026 官方球拍夥伴', 'Gen3 結構 + T700 多向原始碳纖', '亞洲品牌中唯一與 JOOLA 並列巡迴賽計畫', '16mm 版偏穩定與控制'],
    bestFor: '想支持亞洲品牌又要巡迴賽級性能的中進階',
    specialty: '越南製造的 Gen3 熱壓拍。越南複合材料產業由航太／汽車供應鏈延伸而來，近年成為中國之外的第二個匹克球拍生產重鎮。',
    origin: '越南',
    cons: 'USAP 已於 2026-03-24 將 Elite X 自核准清單移除（表面粗糙度超標），不能用於 USAP 認證賽事',
    usapApproved: false,
    tags: ['近期熱搜', 'CP值首選'],
    colors: { face: '#0b3d2e', accent: '#ffd400' },
  },
  {
    slug: 'facolos-elite-x-14mm',
    brand: 'Facolos',
    model: 'Elite X 14mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '7.8 oz',
    thickness: '14mm',
    core: 'Thermoformed 熱壓',
    face: 'T700 碳纖',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 160,
    priceTWD: 5300,
    rating: { power: 94, control: 89, spin: 93, forgiveness: 84 },
    highlights: ['14mm 版靈活、偏進攻取向', 'Gen3 熱壓結構出球彈度高', 'T700 多向原始碳纖抓球佳'],
    bestFor: '進攻型、揮速快的中進階球員',
    specialty: '與 16mm 同結構但更薄，出球更快、手感更直接，適合單打與強攻。',
    origin: '越南',
    cons: 'USAP 已於 2026-03-24 將 Elite X 自核准清單移除（表面粗糙度超標），不能用於 USAP 認證賽事',
    usapApproved: false,
    tags: ['近期熱搜'],
    colors: { face: '#0b3d2e', accent: '#ffd400' },
  },

  // ===== 2026 下半年新款（2026-11-23 收錄；規格來自零售頁與評測站交叉比對）=====
  {
    slug: 'selkirk-boomstik-st-elongated',
    brand: 'Selkirk',
    model: 'Boomstik ST Elongated 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.1 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: 'T700 碳纖',
    gripLength: '5.8"',
    gripSize: '4.25"',
    priceUSD: 349.99,
    priceTWD: 11000,
    rating: { power: 94, control: 90, spin: 96, forgiveness: 88 },
    lab: { swingWeight: 118, twistWeight: 6.7, balancePoint: 244, spinRPM: 2214, source: 'Pickleball Effect 實測（2026）' },
    highlights: ['2026/11/10 上市，Boomstik 第二代', 'BoomCore 16mm PureFoam 發泡芯＋EVA 動力環', 'InfiniGrit Ultra 粗糙表面', '另有寬型 Widebody 版'],
    bestFor: '追求力量與旋轉、預算充足的進階球員',
    cons: '價格為資料庫最高之一',
    specialty: '拍面周邊的 Sharktooth Groove 溝槽讓拍面更容易形變、拉長擊球停留時間，搭配可調周邊配重。',
    origin: '美國',
    usapApproved: true,
    tags: ['近期熱搜'],
    colors: { face: '#111111', accent: '#ff4d00' },
  },
  {
    slug: 'joola-perseus-power-fx-16mm',
    brand: 'JOOLA',
    model: 'Perseus POWER FX 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '7.9 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceUSD: 179.95,
    priceTWD: 5900,
    rating: { power: 91, control: 88, spin: 91, forgiveness: 84 },
    lab: { swingWeight: 114, twistWeight: 6.1, balancePoint: 239, spinRPM: 2097, source: 'Pickleball Effect 實測（2026）' },
    highlights: ['2026/9/30 上市，JOOLA 第一支全發泡拍', 'EPP 發泡芯延伸至拍頸', '表面比 Pro V 粗糙，轉速較高'],
    bestFor: '想用 JOOLA 但預算低於 Pro V 的中進階球員',
    cons: '甜蜜點比多數發泡拍小，手感偏硬；台灣官方尚未上架',
    specialty: 'Adaptive Propulsion Core 把發泡芯延伸進拍頸，是 JOOLA 從熱壓碳芯轉向發泡結構的第一支。',
    origin: '美國',
    usapApproved: true,
    tags: ['近期熱搜'],
    colors: { face: '#0d1b2a', accent: '#00e0ff' },
  },
  {
    slug: 'gearbox-pressure-x-8e',
    brand: 'Gearbox',
    model: 'Pressure X 8E Elongated 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: 'T700 碳纖',
    gripLength: '5.5"',
    gripSize: '4"',
    priceUSD: 279.99,
    priceTWD: 9200,
    rating: { power: 93, control: 89, spin: 88, forgiveness: 82 },
    lab: { swingWeight: 119, twistWeight: 6.04, balancePoint: 243, spinRPM: 2056, source: 'Pickleball Effect 實測（2026）' },
    highlights: ['2026/10 上市', 'SST 2.0 碳纖肋條＋碳纖強化 EPP 發泡芯', 'SpinLock 耐久顆粒（磨耗後保留 93%）', '8E 偏軟紮實，另有偏硬的 8M 與混合款'],
    bestFor: '喜歡紮實手感、重視耐用度的進階球員',
    cons: '扭轉慣量偏低，偏離甜蜜點時較不穩',
    specialty: 'Gearbox 招牌的 SST 碳肋結構與 EPP 發泡結合，是品牌在 Pro Power 系列被 USAP 除名後的新主力。',
    origin: '美國',
    usapApproved: true,
    colors: { face: '#1b1b1b', accent: '#e10600' },
  },
  {
    slug: 'bread-butter-loco-2',
    brand: 'Bread & Butter',
    model: 'Loco 2 Elongated 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '7.9 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: 'T700 碳纖',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 220,
    priceTWD: 7890,
    rating: { power: 94, control: 88, spin: 93, forgiveness: 85 },
    lab: { swingWeight: 119, twistWeight: 6.22, balancePoint: 244, spinRPM: 2154, source: 'Pickleball Effect 實測（2026）' },
    highlights: ['2026/10 底出貨，Selkirk 收購後首款', 'EPP＋EVA 雙密度發泡芯', 'Space Dust 耐久顆粒（磨耗後保留 94%）', '另有混合 Hybrid 版'],
    bestFor: '喜歡 Loco 手感、想要更耐用表面的進階球員',
    specialty: '保留初代 Loco 的雙密度發泡芯，改用 Space Dust 顆粒表面，主攻耐用度。',
    origin: '美國',
    usapApproved: true,
    tags: ['近期熱搜'],
    colors: { face: '#f2e8d5', accent: '#e63946' },
  },
  {
    slug: 'rpm-jade-16mm',
    brand: 'RPM',
    model: 'Jade Elongated 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '7.8 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceUSD: 269.99,
    priceTWD: 9070,
    rating: { power: 95, control: 87, spin: 93, forgiveness: 82 },
    lab: { swingWeight: 113, twistWeight: 5.94, balancePoint: 240, spinRPM: 2170, source: 'Pickleball Effect 實測（2026）' },
    highlights: ['2026/10 上市，RPM 第一支 MPP 發泡拍', 'SICmatrix 碳化矽表面（耐久 Tier 1）', '另有 14mm 與寬型版', '重量輕、出球快'],
    bestFor: '追求輕量高力量的進階球員',
    cons: '扭轉慣量低、容錯普通；品牌承認早期批次顆粒耐久有問題',
    specialty: 'MPP 浮動發泡芯外圍包軟 EVA，搭配碳化矽拍面，是 RPM 從 Friction 系列轉向全發泡的新線。',
    origin: '美國',
    usapApproved: true,
    colors: { face: '#0f3d2e', accent: '#7cf5b0' },
  },
  {
    slug: 'elevensix24-jelly-bean-2',
    brand: '11SIX24',
    model: 'Ultré Jelly Bean 2 16mm',
    year: 2026,
    level: '中階',
    shape: '混合 Hybrid',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.35"',
    gripSize: '4.125"',
    priceUSD: 169.99,
    priceTWD: 5600,
    rating: { power: 87, control: 94, spin: 91, forgiveness: 90 },
    lab: { swingWeight: 118, twistWeight: 6.7, balancePoint: 242, spinRPM: 2142, source: 'Pickleball Effect 實測（2026）' },
    highlights: ['2026/8/21 上市', 'EMA 發泡芯，較軟較密', 'HexGrit 耐久顆粒', '長型、混合、寬型共四種拍型'],
    bestFor: '重視控球與手感的中階球員',
    cons: '僅 UPA-A 認證，未列 USAP 核准清單',
    specialty: '比 Power 2 系列更軟、pop 更低，走停留時間長的控球路線。',
    origin: '美國',
    usapApproved: false,
    colors: { face: '#ffd6e8', accent: '#7b2cbf' },
  },
  {
    slug: 'vatic-pro-v-sol-tour',
    brand: 'Vatic Pro',
    model: 'V-Sol Tour Elongated 16mm',
    year: 2026,
    level: '中階',
    shape: '長型 Elongated',
    weight: '8.05 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.5"',
    gripSize: '4.15"',
    priceUSD: 109.99,
    priceTWD: 3600,
    rating: { power: 90, control: 88, spin: 92, forgiveness: 85 },
    lab: { swingWeight: 117, twistWeight: 6.21, balancePoint: 240, source: 'Pickleball Effect 實測（2026）' },
    highlights: ['2026/9 上市', '美金 110 元的第四代發泡力量拍', 'EPP 浮動發泡芯＋EVA 周邊環', '另有混合 Flash 與寬型 Bloom'],
    bestFor: '預算有限但想要新世代發泡拍的中階球員',
    specialty: '碳纖／玻纖／碳纖三層拍面配 EverGrit 顆粒，以平價切入發泡拍市場。',
    origin: '美國',
    usapApproved: true,
    tags: ['CP值首選'],
    colors: { face: '#101820', accent: '#f2aa4c' },
  },
  {
    slug: 'onix-theory-16mm',
    brand: 'Onix',
    model: 'Theory 16mm',
    year: 2026,
    level: '中階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: 'Raw Carbon Fiber',
    gripLength: '5.4"',
    gripSize: '4.125"',
    priceUSD: 99.99,
    priceTWD: 3300,
    rating: { power: 86, control: 88, spin: 86, forgiveness: 84 },
    highlights: ['2026/7/30 發表', '100 美元內的實心發泡芯拍', '原始碳纖拍面', '另有 14mm 版'],
    bestFor: '第一次升級到碳纖發泡拍的新手與中階',
    specialty: 'Cyro Core 實心發泡芯配原始碳纖，主打大型通路平價款。',
    origin: '美國',
    usapApproved: true,
    tags: ['CP值首選', '新手友善'],
    colors: { face: '#1c1c1c', accent: '#ffcc00' },
  },
  {
    slug: 'diadem-edge-flex-pro-16',
    brand: 'Diadem',
    model: 'Edge Flex Pro 16',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.3 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.7"',
    gripSize: '4.125"',
    priceUSD: 250,
    priceTWD: 8300,
    rating: { power: 92, control: 90, spin: 92, forgiveness: 86 },
    lab: { swingWeight: 118, twistWeight: 6.25, balancePoint: 240, source: '原廠公布數據（非第三方實測）' },
    highlights: ['2026/9 上市', 'Flex System 拍面彈性回彈（專利申請中）', 'Dual Spine 雙脊結構', '另有 Pro 14 與 Hybrid 16'],
    bestFor: '喜歡長握把、雙手反拍的進階球員',
    specialty: 'Amplify 環形發泡芯配 18K 碳纖編織，原廠公布揮重 118、扭轉 6.25。',
    origin: '美國',
    usapApproved: true,
    colors: { face: '#0a0a0a', accent: '#2ec4b6' },
  },
  {
    slug: 'luzz-cannon-xpp-m1',
    brand: 'LUZZ',
    model: 'Cannon XPP M1 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.1 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.52"',
    gripSize: '4.13"',
    priceUSD: 179,
    priceTWD: 5900,
    rating: { power: 93, control: 86, spin: 96, forgiveness: 84 },
    lab: { swingWeight: 122, twistWeight: 6.23, balancePoint: 244, spinRPM: 2218, source: 'Pickleball Effect 實測（2026）' },
    highlights: ['2026 年第四代發泡拍', 'XPOP 發泡芯', '碳纖＋碳化矽顆粒，Pickleball Effect 測到其資料庫最高轉速', '顆粒磨耗後保留 93%'],
    bestFor: '追求旋轉、能駕馭頭重拍的進階球員',
    cons: '偏重、頭重，揮重 122 不適合新手',
    specialty: '碳化矽顆粒表面讓轉速衝到 Pickleball Effect 資料庫最高；台灣目前只見舊款 Cannon 加農砲 PRO 上架。',
    origin: '美國',
    usapApproved: true,
    colors: { face: '#0b2545', accent: '#8bc34a' },
  },

  // ===== 2026 下半年新款（2027-01-01 新增）=====
  {
    slug: 'franklin-whip-elongated-16mm',
    brand: 'Franklin',
    model: 'Whip Elongated 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '7.95 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.7"',
    gripSize: '4.1"',
    priceUSD: 259.99,
    rating: { power: 93, control: 85, spin: 95, forgiveness: 84 },
    highlights: ['2026/12/9 上市', '三層日製 EPP 發泡芯', 'GritLock 表面，磨耗測試後保留 94%', '另有長型 14mm 與混合 14mm'],
    bestFor: '喜歡近網快速反擊、出球要脆的進階球員',
    cons: '甜蜜點比同級 16mm 發泡拍小，pop 高、小球較難收',
    specialty: '拍面用一層 T700 碳纖加兩層 45 度玻纖，喉部上方設計彎折點，擊球時先彎再回彈。',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/franklin-whip-elongated-16mm.webp',
    lab: { swingWeight: 118, twistWeight: 6.0, balancePoint: 242, spinRPM: 2240, source: 'Pickleball Effect 實測（2026）' },
    colors: { face: '#1f1f1f', accent: '#1f5fd0' },
  },
  {
    slug: 'luzz-inferno2-m3',
    brand: 'LUZZ',
    model: 'Inferno2 M3 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '7.93 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.71"',
    gripSize: '4.13"',
    priceUSD: 239,
    rating: { power: 92, control: 88, spin: 96, forgiveness: 88 },
    highlights: ['2026/12/7 開賣、12/14 起出貨', 'MPP2 發泡芯', '綠碳化矽顆粒表面', '島袋玉（Tama Shimabukuro）簽名版 259 美元'],
    bestFor: '想要高旋轉、又嫌 Inferno2 M1 頭太重的進階球員',
    cons: '目前沒有找到可引用的完整第三方實測',
    specialty: '改成圓肩長型，原廠標示揮重從 M1 的 121 降到 114，扭轉慣量升到 6.5。',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/luzz-inferno2-m3.webp',
    lab: { swingWeight: 114, twistWeight: 6.5, source: '原廠公布數據（非第三方實測）' },
    colors: { face: '#2b2b2e', accent: '#e05aa0' },
  },
  {
    slug: 'rpm-diesel-1-16mm',
    brand: 'RPM',
    model: 'Diesel 1 16mm',
    year: 2026,
    level: '進階',
    shape: '寬型 Widebody',
    weight: '8.35 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '4.75"',
    gripSize: '4.125"',
    priceUSD: 279.99,
    priceTWD: 9850,
    rating: { power: 93, control: 89, spin: 93, forgiveness: 93 },
    highlights: ['2026/12/20 上市', '近方形拍面 16.1 x 7.9 吋', '原廠扭轉慣量 8.2，偏心球很穩', '多區 EPP 全發泡芯'],
    bestFor: '雙打、重視擋球與偏心球穩定度的球員',
    cons: '偏重；握把只有 4.75 吋，雙手反拍空間小',
    specialty: '把拍框四角做方、握把縮短，換取比一般寬型更高的扭轉慣量。',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/rpm-diesel-1-16mm.webp',
    lab: { swingWeight: 116, twistWeight: 8.2, pbcor: 0.43, source: '原廠公布數據（非第三方實測）' },
    colors: { face: '#1b1b1b', accent: '#e8e8e8' },
  },
  {
    slug: 'friday-aura-pro-tour-mpp-elongated',
    brand: 'Friday',
    model: 'Aura Pro Tour MPP Elongated 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 189,
    priceTWD: 6350,
    rating: { power: 92, control: 87, spin: 91, forgiveness: 86 },
    highlights: ['2026/11/20 上架', 'MPP 發泡芯、雙層熱壓碳纖框', '碳化矽耐久顆粒', '另有較軟的 EPP 版'],
    bestFor: '想要新世代發泡力量拍、價格低於 200 美元的球員',
    cons: '僅 UPA-A 認證，未在 USAP 核准清單查到',
    specialty: '拍框內側加一圈 ElasTECH 彈性配重與 EVA 發泡，用來拉高偏心球穩定度。',
    origin: '美國',
    usapApproved: false,
    image: '/paddles/friday-aura-pro-tour-mpp-elongated.webp',
    lab: { swingWeight: 115.7, twistWeight: 6.21, source: 'Pickleball Playbook 實測（2026）' },
    colors: { face: '#262626', accent: '#2fd3a0' },
  },
  {
    slug: 'honolulu-j6cr-m105',
    brand: 'Honolulu',
    model: 'J6CR M105 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.08 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '6"',
    gripSize: '4.125"',
    priceUSD: 195,
    priceTWD: 6880,
    rating: { power: 90, control: 91, spin: 93, forgiveness: 88 },
    highlights: ['2026/10 上架', 'MPP 發泡芯，手感比原版 J6CR 軟', '水晶藍耐久顆粒，磨耗評級最高一級', '2026 Pickleball Effect 最佳長型全能拍'],
    bestFor: '喜歡軟手感、靠近網變速得分的球員',
    cons: '僅 UPA-A 認證；手感偏悶，拍頭原廠狀態略虛',
    specialty: '同系列 J6CR 是 EPP 芯，M105 換成 MPP 芯，底速較軟、大力揮才出力。',
    origin: '美國',
    usapApproved: false,
    image: '/paddles/honolulu-j6cr-m105.webp',
    lab: { swingWeight: 115, twistWeight: 6.47, balancePoint: 238, spinRPM: 2138, source: 'Pickleball Effect 實測（2026）' },
    colors: { face: '#12304a', accent: '#39b7ff' },
  },
  {
    slug: 'paddletek-bantam-jolt-elongated',
    brand: 'Paddletek',
    model: 'Bantam Jolt Elongated 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: 'T700 碳纖',
    gripLength: '5.75"',
    gripSize: '4.125"',
    priceUSD: 224.99,
    priceTWD: 8030,
    rating: { power: 93, control: 87, spin: 92, forgiveness: 83 },
    highlights: ['2026/11 上市', 'FlexCore 格狀切割 EPP 芯＋EVA 外環', 'T700 原始碳纖拍面', '另有寬型版'],
    bestFor: '想從蜂窩芯 Bantam 換到發泡力量拍的球員',
    cons: '甜蜜點偏小；不是耐久顆粒表面',
    specialty: '在 EPP 芯上切出縱橫溝槽，讓拍面更容易壓縮回彈。',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/paddletek-bantam-jolt-elongated.webp',
    lab: { swingWeight: 114, twistWeight: 6.2, source: '原廠公布數據（非第三方實測）' },
    colors: { face: '#2e2e2e', accent: '#19b5d8' },
  },
  {
    slug: 'paddletek-tempest-veyra-elongated',
    brand: 'Paddletek',
    model: 'Tempest Veyra Elongated 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '7.7 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: 'T700 碳纖',
    gripLength: '5.75"',
    gripSize: '4.125"',
    priceUSD: 179.99,
    priceTWD: 6930,
    rating: { power: 87, control: 92, spin: 91, forgiveness: 88 },
    highlights: ['2026/11 上市', 'JW 與 Jorja Johnson 巡迴賽用拍', '冷壓一體 EPP 芯加兩支減震條', '手感軟、偏控球'],
    bestFor: '自己能發力、想要軟手感與控球的球員',
    cons: '拍面是一般原始碳纖，顆粒耐久度落後新款',
    specialty: '以冷壓單片發泡芯搭配外緣減震條，走控球路線，與同門 Jolt 的力量取向分開。',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/paddletek-tempest-veyra-elongated.webp',
    lab: { swingWeight: 115, twistWeight: 6.46, balancePoint: 243, spinRPM: 2159, source: 'Pickleball Effect 實測（2026）' },
    colors: { face: '#2c2c2c', accent: '#1fb6d9' },
  },
  {
    slug: 'six-zero-coral-pro-hybrid',
    brand: 'Six Zero',
    model: 'Coral Pro Hybrid 16mm',
    year: 2026,
    level: '進階',
    shape: '混合 Hybrid',
    weight: '8.2 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 229,
    priceTWD: 6990,
    rating: { power: 90, control: 91, spin: 92, forgiveness: 90 },
    highlights: ['2026 Pickleball Effect 最佳混合型全能拍', '雙倍鑽石顆粒表面，磨耗後保留 95%', '懸浮式發泡芯', '2026/10 補上 USAP 認證'],
    bestFor: '要一支控球、旋轉、力量都夠用的中高階球員',
    cons: '最大火力不如純力量拍；台灣通路常缺貨',
    specialty: '懸浮式發泡芯配鑽石顆粒，耐久度是主打；同系列另有長型、平頂長型與寬型。',
    origin: '紐西蘭',
    usapApproved: true,
    image: '/paddles/six-zero-coral-pro-hybrid.webp',
    lab: { swingWeight: 114, twistWeight: 6.79, balancePoint: 238, spinRPM: 2062, source: 'Pickleball Effect 實測（2026）' },
    colors: { face: '#4a473c', accent: '#4fd1b5' },
  },
  {
    slug: 'elevensix24-power-2-ultre',
    brand: '11SIX24',
    model: 'Ultré Power 2 16mm',
    year: 2026,
    level: '進階',
    shape: '混合 Hybrid',
    weight: '8.06 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceUSD: 209.99,
    rating: { power: 95, control: 87, spin: 93, forgiveness: 89 },
    highlights: ['2026/9/1 上架', '平頂混合拍型，介於混合與長型之間', 'HexGrit 顆粒，磨耗後保留率為評測站測得最高', 'John Kew 2026 年度球拍'],
    bestFor: '想要高火力又不想犧牲太多容錯的進階球員',
    cons: '僅 UPA-A 認證；pop 高，小球要更小心；手感偏硬；2026 年底官網各色都缺貨',
    specialty: '平頂外型把甜蜜點往上移，保有接近長型的攻擊距離。',
    origin: '美國',
    usapApproved: false,
    image: '/paddles/elevensix24-power-2-ultre.webp',
    lab: { swingWeight: 114, twistWeight: 6.69, balancePoint: 237, spinRPM: 2130, source: 'Pickleball Effect 實測（2026）' },
    colors: { face: '#26231f', accent: '#2a9d8f' },
  },
  {
    slug: 'spartus-spitfire-elongated',
    brand: 'Spartus',
    model: 'Spitfire Elongated 16mm',
    year: 2026,
    level: '中階',
    shape: '長型 Elongated',
    weight: '7.85 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceUSD: 109.99,
    rating: { power: 92, control: 87, spin: 93, forgiveness: 86 },
    highlights: ['Pickleball Effect 2026 年度球拍', '110 美元的發泡力量拍', 'PermaGritNano 表面，耐久評級最高一級', '手感比多數 EPP 發泡拍軟'],
    bestFor: '預算 110 美元上下、想要新世代發泡拍的中階球員',
    cons: '原廠狀態容錯中等，打軟或加配重後才更好；台灣未查到通路',
    specialty: '四層碳纖拍面配發泡芯，重量輕，留有自行加配重的空間。',
    usapApproved: true,
    image: '/paddles/spartus-spitfire-elongated.webp',
    lab: { swingWeight: 117, twistWeight: 6.18, balancePoint: 246, spinRPM: 2132, source: 'Pickleball Effect 實測（2026）' },
    tags: ['CP值首選'],
    colors: { face: '#1f2533', accent: '#e63946' },
  },
  {
    slug: 'volair-cmd-hybrid',
    brand: 'Volair',
    model: 'CMD HYB 16mm',
    year: 2026,
    level: '進階',
    shape: '混合 Hybrid',
    weight: '7.85 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.6"',
    gripSize: '4.125"',
    priceUSD: 179.99,
    rating: { power: 91, control: 88, spin: 93, forgiveness: 87 },
    highlights: ['2026/9/10 上架', '採用 11SIX24 授權的 HexGrit 顆粒', '懸浮式 EPP 芯', '另有寬型與長型'],
    bestFor: '想要輕、好調配重的全能型球員',
    cons: '僅 UPA-A 認證；拍頭兩角偏弱',
    specialty: '碳纖、玻纖、碳纖多層拍面，整支偏輕，可在兩側加鉛片調整。',
    origin: '美國',
    usapApproved: false,
    image: '/paddles/volair-cmd-hybrid.webp',
    lab: { swingWeight: 111, twistWeight: 6.4, balancePoint: 240, spinRPM: 2146, source: 'Pickleball Effect 實測（2026）' },
    colors: { face: '#23221f', accent: '#8fc7b0' },
  },
  {
    slug: 'engage-x3-pro',
    brand: 'Engage',
    model: 'X3 Pro Elongated 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: '複合材質',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 229.99,
    rating: { power: 94, control: 87, spin: 94, forgiveness: 86 },
    highlights: ['2026/11/6 上架', '四密度發泡芯', 'Durable Grit 粗糙碳纖表面', 'Engage 最新力量旗艦'],
    bestFor: '進攻型、重視旋轉的進階球員',
    cons: '未通過 USAP 認證；pop 強，擋球與過渡球較難收',
    specialty: '以四種密度發泡組成核心，並在框內加配重擴大有效擊球區。',
    origin: '美國',
    usapApproved: false,
    image: '/paddles/engage-x3-pro.webp',
    colors: { face: '#1c1c1c', accent: '#17b8c9' },
  },
  {
    slug: 'engage-axiom-elongated-16mm',
    brand: 'Engage',
    model: 'Axiom Elongated 16mm',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '8.0 oz',
    thickness: '16mm',
    core: 'Thermoformed 熱壓',
    face: '複合材質',
    gripLength: '5.5"',
    gripSize: '4.25"',
    priceUSD: 199.99,
    rating: { power: 93, control: 86, spin: 93, forgiveness: 84 },
    highlights: ['2026/8 上市', '保留聚合物蜂窩芯手感', '耐久顆粒磨耗後保留 93%', '接替 Alpha Pro'],
    bestFor: '不習慣全發泡拍、想要傳統蜂窩芯手感的進階球員',
    cons: '整體表現與舊世代熱壓拍相近，主要進步在顆粒耐久',
    specialty: '雙層發泡加聚合物的混合芯，是少數配上耐久顆粒的第三代熱壓拍。',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/engage-axiom-elongated-16mm.webp',
    lab: { swingWeight: 116, twistWeight: 6.08, balancePoint: 241, spinRPM: 2142, source: 'Pickleball Effect 實測（2026）' },
    colors: { face: '#1d1d1d', accent: '#1660e0' },
  },
  {
    slug: 'ronbus-refoam-2-r3-16',
    brand: 'Ronbus',
    model: 'Refoam 2 R3.16',
    year: 2026,
    level: '進階',
    shape: '長型 Elongated',
    weight: '7.95 oz',
    thickness: '16mm',
    core: 'Foam 發泡芯',
    face: 'T700 碳纖',
    gripLength: '5.5"',
    gripSize: '4.125"',
    priceUSD: 219.99,
    rating: { power: 95, control: 84, spin: 92, forgiveness: 84 },
    highlights: ['2026/12/17 上市', 'MPP 多環發泡芯', 'NanoBond II 蜂巢紋表面', '寬型 R2、混合型 R6 將於 2027/1 推出'],
    bestFor: '力量優先、出球要快的進階球員',
    cons: 'pop 高，第三拍小球需要適應；第三方實測還很少',
    specialty: '蜂巢狀立體紋路上加一層黏性塗層，用紋路和黏性一起抓球。',
    origin: '美國',
    usapApproved: true,
    image: '/paddles/ronbus-refoam-2-r3-16.webp',
    lab: { swingWeight: 118, twistWeight: 6.1, pbcor: 0.43, source: '原廠公布數據（非第三方實測）' },
    colors: { face: '#3a3733', accent: '#2fa8e0' },
  },
];

/* ===== 正版購買管道 =====
 * 查證日期：2026-08-29。每筆均逐頁查證品牌官網／通路網站原文，連結皆實測可開啟。
 *
 * 判定原則（寧可保守，不誇大授權層級）：
 *   tw-official 品牌在台灣的官方單位或其指定通路。目前僅 JOOLA 台灣（2022 年
 *               設立台灣辦公室，官網 joola.tw 指定蝦皮商城為購買管道）符合此標準。
 *   tw-store    台灣實體／網路匹克球通路，確認有販售該品牌，但站上未出現
 *               「總代理／原廠授權」等正式字樣，故不宣稱其為代理商。
 *   global      台灣查無販售管道，列品牌官網作為正版來源（多數美國新銳品牌
 *               不直郵台灣，需透過集運或代購）。
 *
 * 註：台灣目前絕大多數匹克球拍品牌並無正式總代理，蝦皮上的多為水貨／代購。
 */
export type PurchaseChannelType = 'tw-official' | 'tw-store' | 'global';

export interface PurchaseChannel {
  type: PurchaseChannelType;
  label: string;   // 顯示名稱
  url: string;
  note?: string;   // 補充說明（會顯示為 tooltip）
}

export const CHANNEL_TYPE_META: Record<PurchaseChannelType, { icon: string; badge: string }> = {
  'tw-official': { icon: '✅', badge: '台灣官方' },
  'tw-store': { icon: '🛒', badge: '台灣通路' },
  'global': { icon: '🌐', badge: '品牌官網' },
};

const GLOBAL_ONLY = (label: string, url: string, note = '台灣查無販售管道，需自品牌官網海外購買（多數不直郵台灣，需集運或代購）'): PurchaseChannel[] =>
  [{ type: 'global', label, url, note }];

export const BRAND_PURCHASE: Partial<Record<PaddleBrand, PurchaseChannel[]>> = {
  Spartus: [{ type: 'global', label: 'Spartus 官網', url: 'https://gospartus.com/', note: '還沒查到台灣通路' }],
  // 唯一查證到在台設有官方單位的品牌
  JOOLA: [
    { type: 'tw-official', label: 'JOOLA 台灣官方', url: 'https://joola.tw/', note: 'JOOLA 於 2022 年設立台灣辦公室，官網為繁中官方站' },
    { type: 'tw-store', label: '官方蝦皮商城', url: 'https://shopee.tw/joolataiwanofficial', note: 'JOOLA 台灣官網指定的購買管道' },
  ],

  // 台灣有實際販售通路（未宣稱代理層級）
  HEAD: [
    { type: 'tw-store', label: 'HEAD 台灣運動網', url: 'https://www.headsports.com.tw/categories/head-pickleball', note: '由 INFIN SPORT TECHNOLOGY 經營的 HEAD 台灣銷售網站，設有匹克球專區' },
    { type: 'global', label: 'HEAD 全球官網', url: 'https://www.head.com/', note: '品牌全球官網' },
  ],
  Selkirk: [
    { type: 'tw-store', label: '匹克窩 Pickle Nest', url: 'https://picklenest.tw/collections/selkirk-sports', note: '台灣匹克球通路，設有 Selkirk 專區（非原廠授權標示）' },
    { type: 'global', label: 'Selkirk 官網', url: 'https://www.selkirk.com/' },
  ],
  'SLK by Selkirk': [
    { type: 'tw-store', label: '匹克窩 Pickle Nest', url: 'https://picklenest.tw/collections/selkirk-sports', note: 'SLK 為 Selkirk 副牌，可於此通路的 Selkirk 專區查詢' },
    { type: 'global', label: 'Selkirk 官網', url: 'https://www.selkirk.com/' },
  ],
  Paddletek: [
    { type: 'tw-store', label: '匹克窩 Pickle Nest', url: 'https://picklenest.tw/', note: '台灣匹克球通路，有販售 Paddletek（非原廠授權標示）' },
    { type: 'global', label: 'Paddletek 官網', url: 'https://www.paddletek.com/' },
  ],
  ProKennex: [
    { type: 'tw-store', label: '匹克窩 Pickle Nest', url: 'https://picklenest.tw/', note: 'ProKennex 母公司為台灣光男企業，台灣可於此通路購得匹克球拍' },
    { type: 'global', label: 'ProKennex 官網', url: 'https://prokennex.com/collections/pickleball' },
  ],
  Honolulu: [
    { type: 'tw-store', label: 'PicklePickle 台北', url: 'https://www.picklepickle.tw/', note: '台北內湖匹克球專賣店，自述為「美國專業匹克球拍品牌代理」（未見原廠授權字樣）' },
    { type: 'global', label: 'Honolulu 官網', url: 'https://808pickle.com/', note: '官網幣別選單含 Taiwan (TWD)，直郵可能性高但無明文' },
  ],
  Friday: [
    { type: 'tw-store', label: 'PicklePickle 台北', url: 'https://www.picklepickle.tw/', note: '台北內湖匹克球專賣店，販售 Friday 全系列（AURA/Fever/Original）' },
    { type: 'global', label: 'Friday 官網', url: 'https://fridaypickle.com/', note: '官網 FAQ 明示僅寄送美國與加拿大，不直郵台灣' },
  ],

  // 台灣查無販售管道，僅列品牌官網
  'Six Zero': GLOBAL_ONLY('Six Zero 官網', 'https://www.sixzeropickleball.com/'),
  Engage: GLOBAL_ONLY('Engage 官網', 'https://engagepickleball.com/'),
  Franklin: GLOBAL_ONLY('Franklin 官網', 'https://franklinsports.com/', '台灣曾有嘖嘖官方集資首賣，但無常態官方通路；蝦皮多為平行輸入'),
  CRBN: GLOBAL_ONLY('CRBN 官網', 'https://crbnpickleball.com/'),
  Gearbox: GLOBAL_ONLY('Gearbox 官網', 'https://gearboxsports.com/'),
  PROLITE: GLOBAL_ONLY('PROLITE 官網', 'https://proliteusa.com/'),
  'Vatic Pro': GLOBAL_ONLY('Vatic Pro 官網', 'https://vaticpro.com/'),
  Electrum: GLOBAL_ONLY('Electrum 官網', 'https://www.electrumpickleball.com/'),
  Onix: GLOBAL_ONLY('Onix 官網', 'https://www.onixpickleball.com/'),
  Niupipo: GLOBAL_ONLY('Niupipo 官網', 'https://niupipo.com/', '官網運送政策僅限美國；台灣蝦皮所見多為第三方水貨／代購'),
  '11SIX24': GLOBAL_ONLY('11SIX24 官網', 'https://11six24.com/'),
  Ronbus: GLOBAL_ONLY('Ronbus 官網', 'https://ronbus.com/', '官網保固僅限美國境內出貨，海外需洽當地經銷（台灣查無）'),
  'Bread & Butter': [
    { type: 'tw-store', label: '匹克窩 Pickle Nest', url: 'https://picklenest.tw/products/bread-butter-loco-2', note: '台灣匹克球通路，有販售 Loco 2（非原廠授權標示）' },
    { type: 'global', label: 'Bread & Butter 官網', url: 'https://www.bnbpickleball.com/', note: '品牌設有亞洲站，經銷集中於馬來西亞、新加坡' },
  ],
  RPM: [
    { type: 'tw-store', label: '匹克窩 Pickle Nest', url: 'https://picklenest.tw/products/rpm-jade', note: '台灣匹克球通路，有販售 RPM Jade（非原廠授權標示）' },
    { type: 'global', label: 'RPM 官網', url: 'https://rpmpb.com/' },
  ],
  Volair: GLOBAL_ONLY('Volair 官網', 'https://volair.com/', '官網支援國際運送，運費於結帳時計算'),
  Diadem: GLOBAL_ONLY('Diadem 官網', 'https://diademsports.com/'),
};

/* ===== 專業判讀：以下皆由公開規格推導，非實測數據 ===== */

/** 從厚度字串取出數值（mm） */
export const thicknessMm = (p: Paddle): number => parseFloat(p.thickness) || 0;

/** 從重量字串取出數值（oz） */
export const weightOz = (p: Paddle): number => parseFloat(p.weight) || 0;

/**
 * 拍型定位：依四項評分的相對強弱歸類。
 * 判準：先看最突出的維度領先平均多少，差距不明顯者歸為全能型。
 */
export const getArchetype = (p: Paddle): PaddleArchetype => {
  const { power, control, spin, forgiveness } = p.rating;
  const avg = (power + control + spin + forgiveness) / 4;
  const gaps: [PaddleArchetype, number][] = [
    ['爆發型', power - avg],
    ['控制型', control - avg],
    ['旋轉型', spin - avg],
  ];
  gaps.sort((a, b) => b[1] - a[1]);
  return gaps[0][1] >= 3 ? gaps[0][0] : '全能型';
};

export const ARCHETYPE_INFO: Record<PaddleArchetype, { desc: string; play: string; color: string }> = {
  爆發型: {
    desc: '力量明顯高於自身其他項目，出球速度快、殺球具威脅。',
    play: '適合底線抽球、第三拍直接下壓的打法。代價通常是容錯較低，小球需要更多手感。',
    color: '#f97316',
  },
  控制型: {
    desc: '控球明顯高於自身其他項目，觸球停留久、落點好拿捏。',
    play: '適合網前 Dink 纏鬥與 Reset 過渡球。想強攻時需要自己帶揮速。',
    color: '#10b981',
  },
  旋轉型: {
    desc: '旋轉明顯高於自身其他項目，面板抓球強，能做出弧線與側旋。',
    play: '適合用旋轉壓迫、把球拉出角度的打法。發球與第三拍下切效果特別明顯。',
    color: '#8b5cf6',
  },
  全能型: {
    desc: '四項發展均衡，沒有明顯短板也沒有極端強項。',
    play: '適合打法尚在成形、或需要一支拍應付所有情境的球員。新手期通常從這類開始最保險。',
    color: '#0ea5e9',
  },
};

/** 核心厚度分級——厚度直接決定觸球停留時間與軟硬手感 */
export const getThicknessClass = (p: Paddle): { label: string; note: string } => {
  const mm = thicknessMm(p);
  if (!mm) return { label: '—', note: '' };
  if (mm <= 13) return { label: '薄芯 ≤13mm', note: '出球快、回饋直接，力量取向；小球需要更細膩的手感' };
  if (mm < 15) return { label: '中薄 14mm', note: '力量與手感的折衷，揮速快，是進攻型的主流厚度' };
  if (mm < 18) return { label: '標準 16mm', note: '目前市場主流。停留時間較長，控球與容錯明顯較好' };
  return { label: '厚芯 ≥18mm', note: '極長觸球停留，小球控制力最佳，但需自帶揮速才打得出力量' };
};

/** 重量分級——靜態重量影響揮動負擔與穩定度 */
export const getWeightClass = (p: Paddle): { label: string; note: string } => {
  const oz = weightOz(p);
  if (!oz) return { label: '—', note: '' };
  if (oz < 7.7) return { label: '輕量 <7.7oz', note: '揮動負擔小、手速快，適合網前對抗與手腕手肘有疑慮者' };
  if (oz <= 8.0) return { label: '中量 7.7-8.0oz', note: '最普遍的區間，力量與靈活度平衡' };
  return { label: '重量級 >8.0oz', note: '擊球穩定、力量足，但長時間打對手臂負擔較大' };
};

/** 面板材質的旋轉潛力判讀 */
export const getFaceNote = (p: Paddle): string => {
  const f = p.face;
  if (f.includes('Kevlar')) return 'Kevlar 編織：韌性高、形變小，抓球感與碳纖不同，旋轉衰減較慢';
  if (f.includes('Raw Carbon')) return '原始碳纖：表面未上漆，摩擦力最高，是目前旋轉表現的主流選擇';
  if (f.includes('T700')) return 'T700 碳纖：高模數碳纖維，剛性與旋轉兼顧';
  if (f.includes('T300')) return 'T300 碳纖：入門級碳纖，剛性略低但價格友善';
  if (f.includes('石墨')) return '石墨：手感細膩、回饋清晰，經典材質，旋轉不如原始碳纖';
  if (f.includes('玻璃纖維') || f.includes('FiberFlex')) return '玻璃纖維：彈性高、出球彈，甜蜜點大且容錯佳，是新手友善的材質';
  return '複合材質：多層混合，特性依配方而異';
};

/** 核心材質判讀 */
export const getCoreNote = (p: Paddle): string => {
  const c = p.core;
  if (c.includes('Foam')) return '發泡核心：甜蜜點分布均勻，且不像蜂窩芯會隨使用時間塌陷衰減';
  if (c.includes('Thermoformed')) return '熱壓成型：整支一體成型、邊框灌注發泡，剛性高、出球彈度大';
  if (c.includes('Carbon')) return '碳芯：以碳纖維取代聚合物蜂窩，剛性極高、力量直接';
  if (c.includes('Nomex')) return 'Nomex 紙蜂窩：出球脆彈、聲音大，早期主流，現多見於經典款';
  if (c.includes('Kinetic')) return 'Kinetic 動能避震：以可動配重吸收衝擊，主打降低手肘負擔';
  return '聚合物蜂窩：最普遍的核心，軟硬適中、成本與性能平衡';
};

/** 揮重推估級距——沒有實測值時，以靜態重量與拍形給出概略區間 */
export const getSwingWeightBand = (p: Paddle): { label: string; note: string; measured: boolean } => {
  if (p.lab?.swingWeight) {
    const sw = p.lab.swingWeight;
    const label = sw < 112 ? '低揮重' : sw <= 118 ? '中揮重' : '高揮重';
    return { label: `${label}（實測 ${sw}）`, note: '數值來自公開實測', measured: true };
  }
  const oz = weightOz(p);
  const elongated = p.shape.includes('長型');
  const score = oz + (elongated ? 0.35 : 0);
  const label = score < 7.9 ? '偏低（推估）' : score <= 8.25 ? '中等（推估）' : '偏高（推估）';
  return {
    label,
    note: '本站依靜態重量與拍形推估，非實測值。長型拍質量分布較遠，同重量下揮重通常更高。',
    measured: false,
  };
};

export const PADDLE_ARCHETYPES: PaddleArchetype[] = ['爆發型', '控制型', '旋轉型', '全能型'];
export const PADDLE_ORIGINS: PaddleOrigin[] = ['美國', '越南', '中國', '台灣', '德國', '奧地利', '紐西蘭'];

export const getPurchaseChannels = (brand: PaddleBrand): PurchaseChannel[] =>
  BRAND_PURCHASE[brand] ?? [];

/* ===== 蝦皮分潤連結 =====
 * 這些是站方的蝦皮分潤（聯盟行銷）連結，透過它們下單站方會獲得回饋，
 * 售價與你自己搜尋進去完全相同。頁面上會明確揭露此事。
 *
 * 收錄原則（重要）：
 *   1. 只收「本站資料庫實際推薦的型號」，不放無品牌雜牌拍衝分潤——
 *      那會讓整個資料庫的可信度歸零。
 *   2. 每筆都標明賣場與是否為水貨／平行輸入，讓使用者自行判斷。
 *   3. 官方管道（BRAND_PURCHASE）永遠優先顯示於分潤連結之上。
 */
export interface AffiliateOffer {
  shop: string;          // 賣場名稱
  url: string;           // 蝦皮分潤短連結
  variant?: string;      // 版本／規格說明（如「美版」「14/16mm」）
  parallelImport?: boolean; // 是否為水貨／平行輸入（無原廠保固）
}

// 商品層級：直接對應到某一支球拍
export const PADDLE_AFFILIATES: Record<string, AffiliateOffer[]> = {
  'joola-scorpeus-pro-iv': [
    { shop: 'JR 育樂', url: 'https://s.shopee.tw/4VeaIByOju', variant: 'Pro IV 系列 14／16mm（下單時選 Scorpeus）' },
  ],
  'joola-magnus-3': [
    { shop: 'JR 育樂', url: 'https://s.shopee.tw/4VeaIByOju', variant: 'Pro IV 系列 14／16mm（下單時選 Magnus）' },
  ],
  'joola-perseus-power-fx-16mm': [
    { shop: '丘林體育 Chilling', url: 'https://s.shopee.tw/4LLA5sz24t', variant: 'POWER FX FREEZE 全泡棉' },
  ],
  'selkirk-boomstik-st-elongated': [
    { shop: '丘林體育 Chilling', url: 'https://s.shopee.tw/qlHvSCMBE', variant: 'Boomstik ST' },
  ],
  'franklin-c45': [
    { shop: '台灣匹克熊', url: 'https://s.shopee.tw/gRrj9CzWD', variant: 'C45° 14mm 版（本站規格為 16mm，下單前確認厚度）' },
  ],
  'vatic-pro-v-sol-tour': [
    { shop: '匹克病毒 PickleVirus', url: 'https://s.shopee.tw/60TO4yqqfd', variant: 'V-Sol Tour' },
  ],
  'vatic-pro-prism-flash': [
    { shop: '匹克病毒 PickleVirus', url: 'https://s.shopee.tw/6VPeftowek', variant: 'Prism Flash 紫拍' },
    { shop: '典將體育', url: 'https://s.shopee.tw/6L6ETapZzj', variant: 'Prism Flash 紫拍（附拍套）' },
  ],
  'bread-butter-loco-2': [
    { shop: '匹克窩 Pickle Nest', url: 'https://s.shopee.tw/6q2V4Vnfyq', variant: 'Loco 2（附球拍套）' },
  ],
  'joola-perseus-pro-v-16mm': [
    { shop: '力揚體育', url: 'https://s.shopee.tw/1qbcGNhaEh', variant: '600558 / 600555' },
    { shop: '丘林體育 Chilling', url: 'https://s.shopee.tw/6q0IDb6ch9', variant: '14 / 16mm 可選' },
  ],
  'joola-perseus-pro-v-14mm': [
    { shop: '丘林體育 Chilling', url: 'https://s.shopee.tw/6q0IDb6ch9', variant: '14 / 16mm 可選' },
    { shop: '力揚體育', url: 'https://s.shopee.tw/1qbcGNhaEh', variant: '600558 / 600555' },
  ],
  'joola-agassi-graf-pro-iv': [
    { shop: 'JOOLA 官方旗艦店', url: 'https://s.shopee.tw/3qMgfUwabS', variant: 'Agassi / Graf Pro 4' },
  ],
  'selkirk-labs-boomstik': [
    { shop: '匹克魂', url: 'https://s.shopee.tw/5LBUQs4249', variant: '美版（長／寬版）', parallelImport: true },
    { shop: '古大體育 匹克魂', url: 'https://s.shopee.tw/7VFz10Toy1', variant: '亞版 Raw Carbon', parallelImport: true },
    { shop: '匹克窩 Pickle Nest', url: 'https://s.shopee.tw/6fj4sCoJJp', variant: 'LABS Project BOOMSTIK' },
  ],
  'selkirk-luxx-control-air-invikta': [
    { shop: 'JR 育樂', url: 'https://s.shopee.tw/6AkbRl9YCK', variant: 'InfiniGrit / INVICTA / EPIC', parallelImport: true },
  ],
  'luzz-pro-4': [
    { shop: '美國 LUZZ 官方賣場', url: 'https://s.shopee.tw/1LfLfaoqem', variant: '龍捲風／地獄火' },
    { shop: '現貨免運賣場', url: 'https://s.shopee.tw/1Vylt7F7A5', variant: '買 1 送 4（拍套＋球＋握把布）' },
    { shop: '庫鎷尹戶外', url: 'https://s.shopee.tw/3LQQ3JkyLa', variant: 'Inferno 地獄火 極光藍套餐' },
  ],
  'adidas-metalbone-lp': [
    { shop: '蝦皮現貨', url: 'https://s.shopee.tw/6AkbRjo1ah', variant: 'Metalbone LP 國際雙認證' },
  ],
  'rpm-friction-pro-v2-16mm': [
    { shop: 'JR 育樂', url: 'https://s.shopee.tw/5VUuedDRhd', variant: '14mm / 16mm Elongated', parallelImport: true },
  ],
  'crbn-1x-power': [
    { shop: '威盛國際', url: 'https://s.shopee.tw/4LIxGXj4Eg', variant: '同店另有 3X Power Series', parallelImport: true },
    { shop: '台灣匹克熊', url: 'https://s.shopee.tw/1BO8K4B5VK', variant: '1X Power Series' },
  ],
};

// 賣場層級：該賣場確認有經營此品牌，作為找不到單品連結時的入口
export const BRAND_SHOP_AFFILIATES: Partial<Record<PaddleBrand, AffiliateOffer[]>> = {
  JOOLA: [
    { shop: '力揚體育 蝦皮賣場', url: 'https://s.shopee.tw/gPesTfl8M' },
    { shop: '力揚體育 · Perseus 3S DUAL', url: 'https://s.shopee.tw/6AkbS1pPpG', variant: '600121 / 600119 前代款' },
  ],
  Selkirk: [{ shop: '力揚體育 蝦皮賣場', url: 'https://s.shopee.tw/gPesTfl8M' }],
  LUZZ: [{ shop: '力揚體育 蝦皮賣場', url: 'https://s.shopee.tw/gPesTfl8M' }],
  adidas: [{ shop: '力揚體育 蝦皮賣場', url: 'https://s.shopee.tw/gPesTfl8M' }],
  Paddletek: [{ shop: '匹克窩 Pickle Nest 蝦皮賣場', url: 'https://s.shopee.tw/3LScu6SABq', variant: '有 Honeyfoam、Bantam 系列' }],
  ProKennex: [{ shop: '匹克窩 Pickle Nest 蝦皮賣場', url: 'https://s.shopee.tw/3LScu6SABq', variant: '有 Black Ace 系列' }],
  'Bread & Butter': [{ shop: '匹克窩 Pickle Nest 蝦皮賣場', url: 'https://s.shopee.tw/3LScu6SABq' }],
  Honolulu: [{ shop: 'Pikomi 匹克迷 蝦皮賣場', url: 'https://s.shopee.tw/3Vm36PRWqt', variant: '有 J2CR／J6CR 系列' }],
  Franklin: [{ shop: '台灣匹克熊 蝦皮賣場', url: 'https://s.shopee.tw/4LLA5wOMA4', variant: '有 C45 系列' }],
  CRBN: [{ shop: '台灣匹克熊 蝦皮賣場', url: 'https://s.shopee.tw/4LLA5wOMA4', variant: '有 1X／3X Power Series' }],
  HEAD: [{ shop: '台灣匹克熊 蝦皮賣場', url: 'https://s.shopee.tw/4LLA5wOMA4', variant: '有 HEAD Radical 系列' }],
  'Vatic Pro': [{ shop: '匹克病毒 PickleVirus 蝦皮賣場', url: 'https://s.shopee.tw/4VeaIFNip7', variant: '有 V-Sol、Prism 系列' }],
};

/** 有台灣定價就寫台幣，沒有就寫美元 */
export const priceText = (p: Pick<Paddle, 'priceTWD' | 'priceUSD'>): string =>
  p.priceTWD ? `${p.priceTWD.toLocaleString('en-US')} 元` : p.priceUSD ? `${p.priceUSD} 美元` : '價格未公告';

/** 依台幣定價排序；沒有台灣定價的一律排最後 */
export const byPrice = (dir: 1 | -1) => (a: Paddle, b: Paddle): number =>
  a.priceTWD && b.priceTWD ? (a.priceTWD - b.priceTWD) * dir : Number(!a.priceTWD) - Number(!b.priceTWD);

export const getAffiliateOffers = (paddle: Paddle): AffiliateOffer[] => {
  const direct = PADDLE_AFFILIATES[paddle.slug];
  if (direct?.length) return direct;
  return BRAND_SHOP_AFFILIATES[paddle.brand] ?? [];
};

export const hasAffiliate = (paddle: Paddle): boolean => getAffiliateOffers(paddle).length > 0;

// 依品牌取得
export const getPaddlesByBrand = (brand: PaddleBrand) =>
  PADDLE_DATABASE.filter(p => p.brand === brand);

// 依等級取得
export const getPaddlesByLevel = (level: PaddleLevel) =>
  PADDLE_DATABASE.filter(p => p.level === level);

// 依 slug 取得
export const getPaddleBySlug = (slug: string) =>
  PADDLE_DATABASE.find(p => p.slug === slug);

// 品牌列表（依資料庫實際出現順序去重）
export const PADDLE_BRANDS: PaddleBrand[] = Array.from(
  new Set(PADDLE_DATABASE.map(p => p.brand))
);

export const PADDLE_LEVELS: PaddleLevel[] = ['新手', '中階', '進階', '職業'];

export const PADDLE_TAGS: PaddleTag[] = [
  '新手友善', 'CP值首選', '小紅書熱門', '近期熱搜', '電商爆款', '高顏值', '護肘友善', '經典長青',
];

// 比較功能上限
export const MAX_COMPARE = 4;
