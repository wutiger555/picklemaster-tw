// 球場資料類型
export interface Court {
  id: number;
  name: string;
  location: {
    address: string;
    lat: number;
    lng: number;
    city: string; // 城市
    district?: string; // 行政區
  };
  type: 'indoor' | 'outdoor' | 'covered' | 'unknown'; // covered = 風雨球場；unknown = 還沒確認室內外
  fee: 'free' | 'paid' | null; // null = 官方沒公告收不收費
  price: string;
  /**
   * 一面雙打場整面包一小時的價格（新台幣），給 /courts/fees 統計用。
   * 只有 price 原文算得出「一面場一小時」才填；每人計費、課程、年費都不填。
   * 有練習場或 VIP 場的取一般雙打場；只公告「多少起」的不填 max。
   * null = 看過了，原文不是整面場的時租（例如羽球場價格、每人計費），不用再提醒。
   * 數字要跟 price 原文一致，自己換算過的寫 note（npm run check:data 會檢查）。
   */
  hourly_rate?: { min?: number; max?: number; note?: string } | null;
  price_details?: {
    weekday?: string; // 平日價格
    weekend?: string; // 假日價格
    peak?: string; // 尖峰時段
    offpeak?: string; // 離峰時段
    rental?: string; // 球具租借
    membership?: string; // 會員費用
  };
  courts_count: number | null; // null = 官方沒公告幾面，不要自己猜
  surface?: 'concrete' | 'wood' | 'synthetic' | 'acrylic' | 'grass'; // 場地材質
  net_type?: 'permanent' | 'portable' | 'self' | 'provided'; // 球網類型
  ownership: 'public' | 'private' | 'school' | 'community'; // 經營類型
  opening_hours: string;
  opening_details?: {
    weekday?: string;
    weekend?: string;
    holiday?: string;
    special_notes?: string;
  };
  contact?: string;
  contact_details?: {
    phone?: string;
    email?: string;
    line?: string;
    instagram?: string;
    facebook?: string;
  };
  facilities?: string[];
  features?: string[]; // 球場特色
  line_group?: string;
  booking_url?: string;
  booking_method?: string;
  website?: string;
  reviews?: string;
  rating?: number; // 1-5 評分
  is_new?: boolean; // 是否為新球場（近半年內開放）
  added_date?: string; // 加入日期
  last_updated?: string; // 最後更新日期

  // 營業狀態。省略＝正常營業（絕大多數場地不需要這個欄位）。
  // 只有在確認場地停止營業時才標記，並且一定要填 status_verified 說明查證日期，
  // 否則使用者無法判斷這個「已關閉」是不是自己也過期了。
  status?: 'temporarily_closed' | 'permanently_closed';
  status_note?: string; // 給使用者看的說明，例如「Google 地圖標示暫時關閉，官方粉專已移除」
  status_verified?: string; // 查證日期 YYYY-MM-DD
  images?: string[]; // 球場照片
  google_maps_url?: string; // Google Maps 連結
  navigation_tips?: string; // 導航提示

  // 運動部「全國運動場館資訊網 iPlay」官方場館資料
  // 授權：政府網站資料開放宣告（無償、可再授權，使用須註明出處）
  iplay?: {
    venue: string; // iPlay 上的正式場館名稱
    authority?: string; // 隸屬機關
    operator?: string; // 實際管理／營運單位
    tel?: string; // 官方電話（含分機）
    website?: string; // 官方網站
    park?: string; // 停車場種類
    open_condition?: string; // 開放條件（免費／付費／不對外開放）
    open_days?: string; // 開放日，如「一二三四五六日」
    rent?: string; // 場地租借狀態
    verified: string; // 本站對照該筆資料的日期
    note?: string; // 資料適用範圍的補充說明
    address?: string; // 官方登記地址（與本站 location.address 並存供對照）
    gym_id?: number; // iPlay 場館編號
    page?: string; // iPlay 場館頁網址
    transit?: string; // 大眾運輸抵達方式（含步行分鐘數）
    indoor_outdoor?: string; // 室內／室外／半室內
    lighting?: boolean; // 夜間照明
    air_conditioning?: boolean; // 空調
    open_time?: string; // 官方登記開放時間
    photos?: {
      src: string; // 本站鏡像路徑（依授權重製，須標示出處）
      caption: string; // iPlay 登記的設施名稱
      taken: string; // 照片上傳年月，YYYY-MM
      width: number;
      height: number;
    }[];
  };
}

// 球場資料回應
export interface CourtsData {
  courts: Court[];
}

// 學習課程
export interface Lesson {
  id: number;
  title: string;
  description: string;
  duration: number; // 分鐘
  level: 'beginner' | 'intermediate' | 'advanced';
  category: 'rules' | 'techniques' | 'strategy' | 'practice';
  completed?: boolean;
}

// 學習路徑
export interface LearningPath {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  description: string;
  lessons: Lesson[];
  progress: number; // 0-100
}

// 使用者進度
export interface UserProgress {
  completedLessons: number[];
  currentPath: string;
  badges: string[];
  totalTime: number; // 分鐘
}
