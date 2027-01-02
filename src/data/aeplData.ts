// AEPL 亞洲菁英匹克球聯盟 — 專區資料
// 資料來源：中央社（2026-05-22、08-17）、自由體育、聯合新聞網、Newtalk（08-25）等公開報導
// 誠實原則:僅收錄可查證事實；未公布資訊以 confirmed: false 或 'TBA' 標示,不臆測
// 最後更新：2027-01-01（創始賽季結束：八站雲豹六冠、YANKEY ACE 兩冠；年度總決賽由台南旭日雷霆奪冠）

export interface AeplTeam {
  id: string;
  name: string;               // 官方隊名（未公布正式隊名者用企業名）
  nameEn?: string;
  backer: string;             // 出資／經營母體
  industry: string;           // 產業背景
  homeBase?: string;          // 地緣（依公開資訊）
  group?: 'A' | 'B';          // 創始賽季分組（Newtalk 首站戰報公布）
  emoji: string;              // 本站視覺識別（非官方隊徽）
  gradient: string;           // 本站視覺識別配色 Tailwind gradient
  captain?: string;
  knownPlayers: { name: string; note: string }[];  // 已公開證實的成員
  rosterConfirmed: boolean;   // 完整陣容是否已官方公布
  facts: string[];            // 已查證的隊伍事實
  analysis: string;           // 本站編輯部賽前觀察（依公開資訊撰寫）
  confirmed: boolean;         // 隊伍本身是否已證實參賽
}

export interface AeplStation {
  station: number;
  city: string;
  name?: string;              // 不叫「第 N 站」的場次，例如年度總決賽
  venue: string;
  dateLabel: string;
  status: 'done' | 'live' | 'scheduled' | 'tba';
  note?: string;
}

export const AEPL_LEAGUE = {
  name: 'AEPL 亞洲菁英匹克球聯盟',
  nameEn: 'Asia Elite Pickleball League',
  founded: '2026-05-22',
  operator: '亞洲菁英匹克球股份有限公司',
  ceo: '張智維',
  ambassador: '林志穎',
  season: '2026 創始賽季（8 - 12 月）・台南旭日雷霆奪下年度總冠軍',
  totalPrize: '新台幣 100 萬元',
  teamsCount: 6,
  stationsPlanned: 8,
  positioning: '台灣匹克球賽事的最高殿堂',
  roadmap: [
    { year: '2026', milestone: '創始賽季：全台 8 站 + 宜蘭總決賽，12 月 20 日結束' },
    { year: '2027', milestone: '第二季：已接觸香港、新加坡、馬來西亞，韓國也有企業想加入' },
    { year: '2028', milestone: '目標擴大為全亞洲巡迴賽' },
  ],
  lastUpdated: '2027-01-01',
};

// 賽制規則（依公開報導整理）
export const AEPL_FORMAT = [
  { icon: '🏢', title: '企業隊際制', desc: '6 支企業球隊整季對抗，而非傳統個人報名錦標賽。企業冠名經營，球迷有明確支持對象。' },
  { icon: '👥', title: '每隊 6-10 人', desc: '球隊編制 6 至 10 名選手，每個分站可登錄 4 人出賽——陣容調度與輪換是隊伍策略的一環。' },
  { icon: '🗺️', title: '全台 8 站巡迴', desc: '分站遍及雙北、桃園、新竹、宜蘭、台中、台南、高雄，刻意選在人潮聚集的公共場域舉行。' },
  { icon: '🏆', title: '年度總決賽', desc: '整季積分決定總決賽席次，全季總獎金新台幣 100 萬元。總決賽 12 月 19、20 日在宜蘭運動公園舉行。' },
];

// 六支球隊
export const AEPL_TEAMS: AeplTeam[] = [
  {
    id: 'tainan-sunrise-thunder',
    name: '台南旭日雷霆',
    nameEn: 'Tainan Sunrise Thunder',
    backer: '尚騰汽車集團 × 寶嘉聯合',
    industry: '汽車產業',
    homeBase: '台南',
    group: 'B',
    emoji: '⚡',
    gradient: 'from-amber-500 to-red-500',
    captain: '蔡萱',
    knownPlayers: [
      { name: '蔡萱', note: '隊長。小學三年級起打網球、超過 20 年網球底子，疫情期間轉項匹克球；總決賽女雙、混雙兩點都拿下' },
      { name: '毛銘', note: '總決賽男雙、混雙兩點都拿下' },
      { name: '洪浚中', note: '總決賽男雙首點 21:10 獲勝' },
      { name: '張玫琪', note: '總決賽女雙 21:20 險勝' },
    ],
    rosterConfirmed: false,
    facts: [
      '第一支繳交 AEPL 申請書的球隊',
      '由尚騰汽車集團與寶嘉聯合（Peugeot 總代理）於 8 月 11 日宣布共同成立',
      '集團執行長吳睿弘親自擔任領隊',
      '🥈 首站台中站亞軍：4 強直落三勝新北蘆沐，冠軍戰纏鬥至第 5 回合 Dreambreaker 惜敗',
      '🥉 第 2 站高雄站季軍：4 強 1:3 不敵雲豹，季軍戰擊敗新北蘆沐',
      '🥈 第 3 站宜蘭站亞軍：冠軍戰與雲豹再度打滿 5 回合，最後兩回合皆 19:21 惜敗',
      '🥉 第 4 站新竹站季軍：4 強 1:3 不敵 YANKEY ACE，季軍戰 3:0 勝高雄富瑞特',
      '第 6 站台北站分組賽首戰 3:2 擊敗雲豹',
      '第 7 站桃園站季軍戰 2:0 領先下被台北 Ahhh 逆轉 2:3，名列第 4',
      '🥉 第 8 站台南站季軍：4 強 2:3 不敵雲豹，季軍戰 3:0 勝 YANKEY ACE',
      '🏆 年度總冠軍：總決賽 3:0 擊敗新北蘆沐，隊史首冠',
    ],
    analysis: '八個分站拿了兩亞三季，一座冠軍都沒有，卻在最後的年度總決賽登頂。前兩次打進冠軍戰都被雲豹以 3:2 擊退，其中一次就在宜蘭；總決賽回到同一個場地，三點直落收下。最驚險的是女雙，蔡萱／張玫琪以 21:20 收下。球隊由尚騰汽車集團與寶嘉聯合出資，領隊吳睿弘開季時說「除了拚成績，更希望把匹克球推廣到每個角落」。',
    confirmed: true,
  },
  {
    id: 'taoyuan-leopards',
    name: '桃園永豐雲豹',
    nameEn: 'Taoyuan Leopards',
    backer: 'TPBL 台啤永豐雲豹體系',
    industry: '職業運動經營',
    homeBase: '桃園',
    group: 'A',
    emoji: '🐆',
    gradient: 'from-sky-600 to-indigo-600',
    captain: '鍾振煒',
    knownPlayers: [
      { name: '鍾振煒', note: '隊長。26 歲，14 年網球底子，2021 年轉項；過去每月自費出國比賽 2-3 站' },
      { name: '邱子恩', note: '15 歲、本季最年輕職業球員。6 年網球底子，網球／匹克球雙棲；宜蘭站拿下冠軍點' },
      { name: '林洸賢', note: '季前暖身賽男單冠軍；高雄站 Dreambreaker 獨得 8 分、宜蘭站 10 分，新北站冠軍戰男雙、混雙兩點都拿下' },
      { name: '鍾汶㚬', note: '季前暖身賽女單冠軍，常和哥哥鍾振煒搭混雙' },
      { name: '莊佩庭', note: '本業是科技業工程師，下班和假日練球；台南站 4 強 Dreambreaker 獨得 7 分' },
    ],
    rosterConfirmed: false,
    facts: [
      '與 TPBL 職籃台啤永豐雲豹同體系，執行長張建偉原本個人就贊助匹克球選手',
      '計畫在台啤建國廠打造符合國際標準的匹克球場地，原訂 2026 年底落成',
      '陣中擁有本季最年輕（15 歲邱子恩）與最具代表性的轉項選手（鍾振煒）',
      '🏆 首站台中站冠軍：4 強 3:2 力退新竹 YANKEY ACE，冠軍戰 Dreambreaker 21:18 險勝旭日雷霆',
      '🏆 第 2 站高雄站冠軍：4 強 3:1 勝旭日雷霆，冠軍戰 1:2 落後逆轉 3:2 擊敗新竹 YANKEY ACE',
      '🏆 第 3 站宜蘭站冠軍：冠軍戰 3:2 再勝旭日雷霆，兩天每一階段都打滿第 5 回合，三站三冠',
      '🥈 第 4 站新竹站亞軍：4 強 3:0 勝高雄富瑞特，冠軍戰 1:3 不敵 YANKEY ACE，開季連勝止於三站',
      '🏆 第 5 站新北站冠軍：冠軍戰 3:1 擊敗 YANKEY ACE 討回一城，本季第 4 冠',
      '🏆 第 6 站台北站冠軍：分組首戰 2:3 輸旭日雷霆，雨延後 11/20 一日三戰——晉級戰 Dreambreaker 逆轉 YANKEY ACE、4 強 3:0 勝 Ahhh、冠軍戰 3:1 勝新北蘆沐，本季第 5 冠',
      '🥈 第 7 站桃園站亞軍：冠軍戰兩點混雙追成 2:2，Dreambreaker 20:22 惜敗 YANKEY ACE',
      '🏆 第 8 站台南站冠軍：4 強 1:2 落後逆轉旭日雷霆，冠軍戰 3:0 勝新北蘆沐，本季第 6 冠，也終結女雙在冠軍戰的七連敗',
      '🥉 年度總決賽季軍：季軍戰 3:1 勝新竹 YANKEY ACE',
    ],
    analysis: '目前資訊最透明、故事性最強的隊伍。職業籃球的經營經驗直接移植——懂賽事包裝、懂球迷經營，還押注了硬體（建國廠國際標準場地）。三站三冠，而且幾乎全靠第 5 回合 Dreambreaker 收下——這不是運氣，是陣容設計：林洸賢的單打火力在決勝回合連兩站獨得 8、10 分，最年輕的邱子恩在宜蘭親手拿下冠軍點。前三站冠軍戰比數全是 3:2，新竹站終於在主場作戰的 YANKEY ACE 手上失守；但隔兩週的新北站馬上以 3:1 討回來，台北站更在首戰落敗、雨延補賽的劣勢下一日三勝奪冠，八個分站六冠兩亞，分站打完時奪冠數和獎金都是全聯盟第一。只是總決賽止步四強，年度冠軍讓給了旭日雷霆。',
    confirmed: true,
  },
  {
    id: 'ahhh',
    name: 'Ahhh',
    nameEn: 'Ahhh',
    backer: 'Ahhh Social Pickleball Hub（台北）',
    industry: '匹克球場館經營',
    homeBase: '台北',
    group: 'A',
    emoji: '🌀',
    gradient: 'from-teal-500 to-emerald-600',
    knownPlayers: [],
    rosterConfirmed: false,
    facts: [
      '由台北知名匹克球場館品牌 Ahhh Social Pickleball Hub 跨足職業球隊經營',
      '是六隊中唯一「本業就是匹克球」的隊伍',
      '第 3 站宜蘭站 4 強，季軍戰 0:3 不敵新竹 YANKEY ACE',
      '第 5 站新北站 4 強，季軍戰 2:3 不敵新北蘆沐',
      '第 6 站台北站 4 強，0:3 不敵雲豹',
      '🥉 第 7 站桃園站季軍：季軍戰 0:2 落後連扳三點，3:2 逆轉台南旭日雷霆，本季首度站上頒獎台',
    ],
    analysis: '六隊中唯一從球場文化裡長出來的隊伍：自有場館、自有教學體系與球友社群，選材池就在自家場上。企業隊比的是資源，Ahhh 比的是 DNA——如果場館派能贏過企業派，對台灣基層球館生態會是極大鼓舞。',
    confirmed: true,
  },
  {
    id: 'lumu',
    name: '新北蘆沐',
    nameEn: 'New Taipei Lumu',
    backer: '蘆沐',
    industry: '企業隊（產業背景待官方介紹）',
    homeBase: '新北',
    group: 'A',
    emoji: '🌿',
    gradient: 'from-lime-500 to-teal-600',
    captain: '王駿澤',
    knownPlayers: [
      { name: '王駿澤', note: '隊長。季前暖身賽男單亞軍' },
      { name: '羅彥翔', note: '總決賽男雙、混雙出賽' },
      { name: '蔡瀚琛', note: '總決賽男雙出賽' },
      { name: '陳曦', note: '台南站、總決賽女雙出賽' },
      { name: '張芮瑜', note: '台南站、總決賽女雙與混雙出賽' },
    ],
    rosterConfirmed: false,
    facts: ['創始賽季五支首發公布球隊之一（2026-08-17 記者會）', '首站台中站 4 強（不敵旭日雷霆）', '首站戰報揭露正式隊名冠上「新北」地緣', '第 2 站高雄站 4 強（0:3 不敵新竹 YANKEY ACE），季軍戰不敵旭日雷霆', '🥉 第 5 站新北站季軍：主場季軍戰 3:2 擊敗台北 Ahhh', '🥈 第 6 站台北站亞軍：首度打進冠軍戰，1:3 不敵雲豹', '🥈 第 8 站台南站亞軍：冠軍戰 0:3 不敵雲豹', '🥈 年度總決賽亞軍：冠軍戰 0:3 不敵台南旭日雷霆'],
    analysis: '進步最明顯的一隊。隊長王駿澤說，隊員都是 7、8 月組隊時才認識；前五站最好是季軍，後半季卻三次打進冠軍戰，包括年度總決賽。三次都拿亞軍。',
    confirmed: true,
  },
  {
    id: 'frt-tech',
    name: '富瑞特科技',
    nameEn: 'FRT Technology',
    backer: '富瑞特科技',
    industry: '科技產業',
    group: 'B',
    emoji: '🔷',
    gradient: 'from-blue-600 to-violet-600',
    knownPlayers: [],
    rosterConfirmed: false,
    facts: ['創始賽季五支首發公布球隊之一（2026-08-17 記者會）', '第 4 站新竹站 4 強（0:3 不敵雲豹），季軍戰 0:3 不敵旭日雷霆，戰報以「高雄富瑞特」稱之'],
    analysis: '科技業投入匹克球的代表隊。台灣匹克球的成長重鎮之一正是新竹科技聚落（竹科下班就開打的球友文化），科技企業隊的參與具有指標意義；陣容公布前先保留評價。',
    confirmed: true,
  },
  {
    id: 'hsinchu-yankey-ace',
    name: '新竹 YANKEY ACE',
    nameEn: 'Hsinchu Yankey Ace',
    backer: '待官方介紹',
    industry: '企業隊（背景待官方介紹）',
    homeBase: '新竹',
    group: 'B',
    emoji: '♠️',
    gradient: 'from-slate-500 to-cyan-700',
    knownPlayers: [],
    rosterConfirmed: false,
    facts: [
      '隊名首見於首站台中站官方戰報（2026-08-30）',
      '首站台中站 4 強：與最終冠軍雲豹纏鬥到 3:2 才落敗',
      '🥈 第 2 站高雄站亞軍：4 強直落三勝新北蘆沐，冠軍戰 2:1 領先下被雲豹逆轉',
      '🥉 第 3 站宜蘭站季軍：季軍戰直落三勝台北 Ahhh',
      '🏆 第 4 站新竹站冠軍：主場 4 強 3:1 勝旭日雷霆，冠軍戰 3:1 終結雲豹開季三連冠，隊史首冠',
      '🥈 第 5 站新北站亞軍：冠軍戰再遇雲豹，女雙王亭文／陳懷恕扳平後 1:3 落敗',
      '第 6 站台北站晉級戰 2:3 不敵雲豹（Dreambreaker 一度大幅領先遭逆轉）',
      '🏆 第 7 站桃園站冠軍：冠軍戰 3:2 擊敗雲豹，Dreambreaker 22:20 由陳懷恕連拿最後 2 分，本季第 2 冠',
      '第 8 站台南站季軍戰 0:3 不敵旭日雷霆，名列第 4',
      '年度總決賽季軍戰 1:3 不敵雲豹，名列第 4',
      '註：8 月中執行長曾透露第六隊「來自台中」，與本隊的新竹地緣關係待官方釐清',
    ],
    analysis: '開季前最神祕的一隊，三站全部打進 4 強、拿下一亞一季，高雄站更一度 2:1 領先雲豹。第 4 站移師新竹，果然在主場終結雲豹連勝：易楷芬、陳懷恕的女雙與混雙是致勝關鍵，最後一點 21:20 驚險拿下。桃園站更在 Dreambreaker 22:20 擊敗雲豹，成為本季唯一能在冠軍戰拿下雲豹的隊伍。八個分站兩冠二亞一季，是唯一在分站冠軍戰贏過雲豹的隊伍；總決賽打進四強，最後排名第 4。',
    confirmed: true,
  },
];

// 分站賽程（已公布的據點；其餘依聯盟公布陸續補上）
export const AEPL_STATIONS: AeplStation[] = [
  { station: 1, city: '台中', venue: '台中火車站空中廊道（二樓平台）', dateLabel: '8 月 29 - 30 日', status: 'done', note: '🏆 冠軍：桃園永豐雲豹' },
  { station: 2, city: '高雄', venue: '高雄駁二特區', dateLabel: '9 月 19 - 20 日', status: 'done', note: '🏆 冠軍：桃園永豐雲豹' },
  { station: 3, city: '宜蘭', venue: '宜蘭運動公園', dateLabel: '10 月 3 - 4 日', status: 'done', note: '🏆 冠軍：桃園永豐雲豹' },
  { station: 4, city: '新竹', venue: '新竹孔廟前廣場', dateLabel: '10 月 17 - 18 日', status: 'done', note: '🏆 冠軍：新竹 YANKEY ACE' },
  { station: 5, city: '新北', venue: '新北市政府市民廣場', dateLabel: '10 月 31 日 - 11 月 1 日', status: 'done', note: '🏆 冠軍：桃園永豐雲豹' },
  { station: 6, city: '台北', venue: '台北 101 水舞廣場（11/15 因雨延賽，11/20 移至桃園藝文廣場補賽）', dateLabel: '11 月 14 日、20 日', status: 'done', note: '🏆 冠軍：桃園永豐雲豹' },
  { station: 7, city: '桃園', venue: '桃園藝文廣場', dateLabel: '11 月 21 - 22 日', status: 'done', note: '🏆 冠軍：新竹 YANKEY ACE' },
  { station: 8, city: '台南', venue: '台南市體育公園籃球場', dateLabel: '12 月 5 - 6 日', status: 'done', note: '🏆 冠軍：桃園永豐雲豹' },
  { station: 9, city: '宜蘭', name: '年度總決賽', venue: '宜蘭運動公園風雨球場', dateLabel: '12 月 19 - 20 日', status: 'done', note: '🏆 冠軍：台南旭日雷霆' },
];

export interface AeplStationReport {
  station: number;
  title: string;
  dateLabel: string;
  champion: string;
  runnerUp: string;
  scores?: string;            // 冠軍戰各回合比分
  final: string;
  semis: string[];
  quotes: { who: string; text: string }[];
}

// 各站戰報（新到舊）。來源：聯合新聞網、Yahoo 運動、壹蘋新聞網、Newtalk
export const AEPL_STATION_REPORTS: AeplStationReport[] = [
  {
    station: 9,
    title: '年度總決賽',
    dateLabel: '2026 年 12 月 19 - 20 日・宜蘭運動公園風雨球場',
    champion: '台南旭日雷霆',
    runnerUp: '新北蘆沐',
    scores: '21:10、21:20、21:13',
    final: '兩隊這一季第一次在冠軍戰碰頭，而且都還沒拿過冠軍。毛銘／洪浚中先以 21:10 拿下男雙，蔡萱／張玫琪在女雙以 21:20 一分險勝陳曦／張芮瑜，毛銘／蔡萱再以 21:13 收下混雙，三點直落。旭日雷霆 10 月在宜蘭的冠軍戰輸給雲豹，兩個多月後回到同一個地方，拿下隊史首冠，也是 AEPL 第一個年度總冠軍。',
    semis: [
      '冠軍戰：台南旭日雷霆 3:0 新北蘆沐',
      '季軍戰：桃園永豐雲豹 3:1 新竹 YANKEY ACE（20:21、21:15、21:12、21:15）',
    ],
    quotes: [
      { who: '蔡萱（雷霆隊長）', text: '上次我們在這裡錯過，這次我們拿回榮耀。' },
      { who: '王駿澤（蘆沐隊長）', text: '雖然隊員都是今年 7 月、8 月組隊才認識，但很快打成一片。' },
    ],
  },
  {
    station: 8,
    title: '台南站',
    dateLabel: '2026 年 12 月 5 - 6 日・台南市體育公園籃球場',
    champion: '桃園永豐雲豹',
    runnerUp: '新北蘆沐',
    scores: '21:15、21:16、21:9',
    final: '雲豹本季第一次在冠軍戰直落三。鍾汶㚬／莊佩庭拿下第二點，終結女雙在冠軍戰的七連敗；鍾振煒／鍾汶㚬兄妹檔接著在混雙開局打出 9:1，以 21:9 收尾。真正難打的是 4 強：對地主旭日雷霆 1:2 落後，追平後靠 Dreambreaker 過關，莊佩庭一人拿下 7 分。這是雲豹的第 6 座分站冠軍。',
    semis: [
      '4 強：桃園永豐雲豹 3:2 台南旭日雷霆（20:21、21:17、20:21、21:18、21:10）',
      '4 強：新北蘆沐 勝 新竹 YANKEY ACE',
      '季軍戰：台南旭日雷霆 3:0 新竹 YANKEY ACE（21:19、21:17、21:18）',
    ],
    quotes: [
      { who: '莊佩庭（雲豹）', text: '不是我打很好，是我跟小妹一起努力。' },
    ],
  },
  {
    station: 7,
    title: '桃園站',
    dateLabel: '2026 年 11 月 21 - 22 日・桃園藝文廣場',
    champion: '新竹 YANKEY ACE',
    runnerUp: '桃園永豐雲豹',
    scores: '21:16、21:13、18:21、18:21、22:20',
    final: 'YANKEY ACE 男雙、女雙先拿兩點，雲豹靠鍾振煒／鍾汶㚬、林洸賢／莊佩庭兩組混雙追成 2:2。Dreambreaker 由易楷芬先發、首輪 3:1 領先林洸賢，林洸賢隨後兩輪獨得 8 分，鍾振煒一路追到 20:20；最後陳懷恕面對鍾汶㚬連拿 2 分，22:20 收下冠軍點，終結雲豹分站三連霸。',
    semis: [
      '冠軍戰：新竹 YANKEY ACE 3:2 桃園永豐雲豹',
      '季軍戰：台北 Ahhh 3:2 台南旭日雷霆（15:21、15:21、21:20、21:19、21:19）——0:2 落後連扳三點，本季首度進前三',
    ],
    quotes: [
      { who: '陳懷恕（YANKEY ACE）', text: '我想著在我這裡結束就好！' },
    ],
  },
  {
    station: 6,
    title: '台北站',
    dateLabel: '2026 年 11 月 14 日・台北 101 水舞廣場／11 月 20 日・桃園藝文廣場補賽',
    champion: '桃園永豐雲豹',
    runnerUp: '新北蘆沐',
    final: '11 月 14 日分組賽首戰，雲豹 2:3 輸給台南旭日雷霆，一度面臨無法晉級；15 日因雨延賽，剩餘賽程移到 20 日在桃園藝文廣場補打。雲豹當天一日三戰：晉級戰與 YANKEY ACE 打到 Dreambreaker，林洸賢追到 18:18、再由隊長鍾振煒完成逆轉；4 強 3:0 勝台北 Ahhh，冠軍戰 3:1 擊敗首度闖進冠軍戰的新北蘆沐，本季第 5 冠。各點比分官方尚未公布。',
    semis: [
      '晉級戰：桃園永豐雲豹 3:2 新竹 YANKEY ACE（Dreambreaker 逆轉）',
      '4 強：桃園永豐雲豹 3:0 台北 Ahhh',
      '冠軍戰：桃園永豐雲豹 3:1 新北蘆沐——蘆沐隊史首度打進冠軍戰',
    ],
    quotes: [
      { who: '林洸賢（雲豹）', text: '從地獄到天堂。' },
    ],
  },
  {
    station: 5,
    title: '新北站',
    dateLabel: '2026 年 10 月 31 日 - 11 月 1 日・新北市政府市民廣場',
    champion: '桃園永豐雲豹',
    runnerUp: '新竹 YANKEY ACE',
    scores: '21:14、12:21、21:18、21:13',
    final: '新竹站的冠亞軍再度交手。雲豹男雙鍾振煒／林洸賢先下一城，YANKEY ACE 女雙王亭文／陳懷恕 21:12 扳平；接下來兩場混雙雲豹都贏——鍾振煒／鍾汶㚬 21:18、林洸賢／莊佩庭 21:13——3:1 奪回冠軍，本季第 4 冠。',
    semis: [
      '冠軍戰：桃園永豐雲豹 3:1 新竹 YANKEY ACE',
      '季軍戰：新北蘆沐 3:2 台北 Ahhh——蘆沐隊史最佳成績，在主場拿下',
    ],
    quotes: [],
  },
  {
    station: 4,
    title: '新竹站',
    dateLabel: '2026 年 10 月 17 - 18 日・新竹孔廟前廣場',
    champion: '新竹 YANKEY ACE',
    runnerUp: '桃園永豐雲豹',
    scores: '11:21、21:13、21:19、21:20',
    final: 'YANKEY ACE 在主場終結雲豹的開季三連冠。首回合男雙先輸，接著易楷芬／陳懷恕女雙扳平，陳懷恕／王耀城混雙 21:19 超前，最後易楷芬／陳昱翰以 21:20 一分之差拿下冠軍點，3:1 奪得隊史首座分站冠軍。',
    semis: [
      '4 強：新竹 YANKEY ACE 3:1 台南旭日雷霆（21:18、21:11、15:21、21:18）',
      '4 強：桃園永豐雲豹 3:0 高雄富瑞特（21:12、21:15、21:13）',
      '季軍戰：台南旭日雷霆 3:0 高雄富瑞特（21:20、21:15、21:16）',
    ],
    quotes: [
      { who: '易楷芬（YANKEY ACE）', text: '進攻交給她，我做好防守，我們的機會就很大。' },
      { who: '鍾振煒（雲豹隊長）', text: '輸要知道輸在哪，並將其改善。' },
    ],
  },
  {
    station: 3,
    title: '宜蘭站',
    dateLabel: '2026 年 10 月 3 - 4 日・宜蘭運動公園',
    champion: '桃園永豐雲豹',
    runnerUp: '台南旭日雷霆',
    scores: '21:18、13:21、18:21、21:19、21:19',
    final: '雲豹先拿首回合後連丟兩回合，1:2 落後再追平；第 5 回合 Dreambreaker 雙方咬到 18:18，林洸賢此站決勝回合獨得 10 分，最後由 15 歲邱子恩拿下冠軍點——雲豹三站三冠。本站創下開季以來最多觀戰人潮。',
    semis: [
      '冠軍戰：桃園永豐雲豹 3:2 台南旭日雷霆',
      '季軍戰：新竹 YANKEY ACE 3:0 台北 Ahhh（21:16、21:10、21:12）',
      '雲豹兩天每一階段都打滿第 5 回合，沒有一場輕鬆過關',
    ],
    quotes: [
      { who: '邱子恩（雲豹）', text: '我想說隊友已經很辛苦了，不拿下不行！' },
      { who: '蔡萱（雷霆隊長）', text: '有點自責，關鍵時刻沒有扛住，不過我們有拉近距離，前次冠軍賽交手，我們單打都處於落後，這次是領先的。' },
    ],
  },
  {
    station: 2,
    title: '高雄站',
    dateLabel: '2026 年 9 月 19 - 20 日・高雄駁二特區',
    champion: '桃園永豐雲豹',
    runnerUp: '新竹 YANKEY ACE',
    scores: '21:11、10:21、13:21、21:12、21:12',
    final: '雲豹連丟第 2、3 回合、1:2 落後，第 4 回合追平後進入 Dreambreaker：林洸賢首度上場就打出 4:0，第二輪再拿 3 分把比數拉到 15:5，全場獨得 8 分逆轉封王。',
    semis: [
      '4 強：桃園永豐雲豹 3:1 台南旭日雷霆（21:15、18:21、21:19、21:15）',
      '4 強：新竹 YANKEY ACE 3:0 新北蘆沐（21:16、21:18、21:13）',
      '季軍戰：台南旭日雷霆 勝 新北蘆沐',
    ],
    quotes: [],
  },
  {
    station: 1,
    title: '台中站',
    dateLabel: '2026 年 8 月 29 - 30 日・台中火車站',
    champion: '桃園永豐雲豹',
    runnerUp: '台南旭日雷霆',
    final: '冠軍戰前 4 回合雙方各取 2 勝，進入第 5 回合 Dreambreaker 決勝——雲豹以 21:18 過關，總回合數 3:2 收下創始賽季首站冠軍。',
    semis: [
      '4 強：桃園永豐雲豹 3:2 力退新竹 YANKEY ACE',
      '4 強：台南旭日雷霆 直落三勝新北蘆沐',
    ],
    quotes: [
      { who: '鍾振煒（雲豹隊長）', text: '沒有想過第 1 站就可以打到最後，整體賽事的氛圍很棒，現場都是熟悉的加油聲。' },
      { who: '蔡萱（雷霆隊長）', text: '整體氛圍感覺比預期還要更好，打起來很順。' },
    ],
  },
];

// 選手焦點（已公開證實的個人資訊）
export const AEPL_PLAYERS_SPOTLIGHT = [
  {
    name: '鍾振煒',
    team: '桃園雲豹',
    role: '隊長',
    emoji: '🏅',
    story: '26 歲，小三開始練網球、投入 14 年，2021 年疫情期間台灣網球場關閉時轉項。過去每月自費出國比賽 2 至 3 站、「每一站成本至少 3 萬起跳」——他是 AEPL 成立後說出「終於不用一直飛到國外參賽了」的那個人。',
  },
  {
    name: '蔡萱',
    team: '台南旭日雷霆',
    role: '隊長',
    emoji: '🌅',
    story: '小學三年級起打網球、超過 20 年底子，疫情期間接觸匹克球後轉項。她觀察：隨著更多教練投入，台灣「整體競爭力也提升不少」。年度總決賽她拿下女雙和混雙兩點，帶隊奪下 AEPL 第一個年度總冠軍。',
  },
  {
    name: '邱子恩',
    team: '桃園雲豹',
    role: '本季最年輕職業球員',
    emoji: '🌟',
    story: '15 歲、暑假後才升上高中，有 6 年網球底子、網匹雙棲。8 月 2 日季前暖身賽拿下女單季軍；宜蘭站第一次代表球隊出賽，就在冠軍戰 Dreambreaker 拿下冠軍點。賽後她說：「這關鍵 1 分不拿下，真的對不起隊友。」',
  },
  {
    name: '林洸賢',
    team: '桃園雲豹',
    role: '決勝回合王牌',
    emoji: '🔥',
    story: '季前暖身賽男單冠軍。高雄站冠軍戰 Dreambreaker 一上場就打出 4:0、全場獨得 8 分逆轉；宜蘭站決勝回合 14:18 落後時連拿 4 分追平、此站獨得 10 分。雲豹開季三連冠的第 5 回合，幾乎都繞著他打。',
  },
];

// 季前暖身賽（2026-08-02）成績 — 目前唯一公開的賽場數據
export const AEPL_PRESEASON_RESULTS = {
  dateLabel: '2026 年 8 月 2 日・季前暖身賽',
  events: [
    { event: '男子單打', results: [{ place: '冠軍', name: '林洸賢' }, { place: '亞軍', name: '王駿澤' }, { place: '季軍', name: '洪右丞' }] },
    { event: '女子單打', results: [{ place: '冠軍', name: '鍾汶㚬' }, { place: '亞軍', name: '李紫芸' }, { place: '季軍', name: '邱子恩' }] },
  ],
};

// 情報看板：資料狀態誠實揭露
export const AEPL_INTEL = {
  confirmed: [
    '創始賽季結束：台南旭日雷霆在宜蘭總決賽 3:0 擊敗新北蘆沐，拿下第一個年度總冠軍',
    '八個分站：桃園永豐雲豹六冠兩亞，新竹 YANKEY ACE 兩冠',
    '新北蘆沐三度打進冠軍戰（台北站、台南站、總決賽），都拿亞軍',
    '台北站 11/15 因雨延賽，11/20 移至桃園藝文廣場補完',
    '總獎金 100 萬、8 站 + 總決賽；每隊 6-10 人、每站登錄 4 人',
    '賽事大使：林志穎',
  ],
  pending: [
    '2027 年第二季的賽程與參賽隊伍（聯盟說已接觸香港、新加坡、馬來西亞，韓國也有企業想加入）',
    '台北站、桃園站各點完整比分',
    '全季積分與獎金的正式結算',
  ],
};

export const AEPL_SOURCES = [
  { title: '中央社：亞洲菁英匹克球聯盟成立 盼台灣選手接軌國際（2026-05-22）', url: 'https://www.cna.com.tw/news/aspt/202605220167.aspx' },
  { title: '中央社：亞洲菁英匹克球聯盟8/29開打 打造台灣職業舞台（2026-08-17）', url: 'https://www.cna.com.tw/news/aspt/202608170172.aspx' },
  { title: '自由體育：AEPL 8月底登場 林志穎擔任賽事大使', url: 'https://sports.ltn.com.tw/news/breakingnews/5542824' },
  { title: '聯合新聞網：林志穎任賽事大使 AEPL月底開戰', url: 'https://udn.com/news/story/7005/9696640' },
  { title: '聯合新聞網：台灣成立職業賽 鍾振煒開心不用出國拚戰', url: 'https://udn.com/news/story/7005/9519574' },
  { title: 'Newtalk：台南旭日雷霆成軍氣勢旺（2026-08-25）', url: 'https://newtalk.tw/news/view/2026-08-25/1055638' },
  { title: 'Newtalk：AEPL 創始賽季 5 回合鏖戰 桃園永豐雲豹奪首站冠軍（2026-08-30）', url: 'https://newtalk.tw/news/view/2026-08-30/1056680' },
  { title: 'Yahoo 運動：林洸賢「Dreambreaker」強勢演出 桃園永豐雲豹高雄站再演逆轉秀奪冠（2026-09-20）', url: 'https://tw.sports.yahoo.com/news/aepl-%E6%9E%97%E6%B4%B8%E8%B3%A2-dreambreaker-%E5%BC%B7%E5%8B%A2%E6%BC%94%E5%87%BA-%E6%A1%83%E5%9C%92%E6%B0%B8%E8%B1%90%E9%9B%B2%E8%B1%B9%E9%AB%98%E9%9B%84%E7%AB%99%E5%86%8D%E6%BC%94%E9%80%86%E8%BD%89%E7%A7%80%E5%A5%AA%E5%86%A0-013319158.html' },
  { title: '聯合新聞網：AEPL 宜蘭站創最多觀戰人潮 15 歲小將邱子恩拿下冠軍點助雲豹 3 連冠（2026-10-04）', url: 'https://udn.com/news/story/7005/9795674' },
  { title: '壹蘋新聞網：桃園雲豹宜蘭站封王 兩天場場打滿五點 完成三連霸（2026-10-04）', url: 'https://news.nextapple.com/sports/20261004/477FE3E0D6DF9C7F48659657271E8272' },
  { title: 'Yahoo 運動：AEPL YANKEY ACE 捍衛主場 新竹站中斷永豐雲豹開季 3 連冠（2026-10-19）', url: 'https://tw.sports.yahoo.com/news/aepl-yankey-ace%E6%8D%8D%E8%A1%9B%E4%B8%BB%E5%A0%B4-%E6%96%B0%E7%AB%B9%E7%AB%99%E4%B8%AD%E6%96%B7%E6%B0%B8%E8%B1%90%E9%9B%B2%E8%B1%B9%E9%96%8B%E5%AD%A33%E9%80%A3%E5%86%A0-082738659.html' },
  { title: '蕃新聞：AEPL 新竹站孔廟前廣場開打（2026-10-19）', url: 'https://n.yam.com/Article/20261019825636' },
  { title: '中時新聞網：AEPL 新北站 雲豹奪本季第 4 冠（2026-11-01）', url: 'https://www.chinatimes.com/realtimenews/20261101002933-260403' },
  { title: '聯合新聞網：雲豹一日三戰奪 AEPL 台北站冠軍（2026-11-21）', url: 'https://udn.com/news/story/7005/9893097' },
  { title: '自由體育：AEPL 台北站 雲豹逆轉封王（2026-11-21）', url: 'https://sports.ltn.com.tw/news/breakingnews/5648474' },
  { title: '自由體育：AEPL 台北站因雨延賽（2026-11-17）', url: 'https://sports.ltn.com.tw/news/breakingnews/5643670' },
  { title: '中時新聞網：YANKEY ACE 粉碎雲豹連 3 站摘冠美夢 Ahhh 季軍（2026-11-23）', url: 'https://www.chinatimes.com/realtimenews/20261123001868-260403' },
  { title: 'Yahoo 運動：永豐雲豹終結冠軍賽女雙 7 連敗 橫掃蘆沐摘本季第 6 冠（2026-12-06）', url: 'https://tw.sports.yahoo.com/news/aepl-%E6%B0%B8%E8%B1%90%E9%9B%B2%E8%B1%B9%E7%B5%82%E7%B5%90%E5%86%A0%E8%BB%8D%E8%B3%BD%E5%A5%B3%E9%9B%997%E9%80%A3%E6%95%97-%E6%A9%AB%E6%8E%83%E8%98%86%E6%B2%90%E6%91%98%E6%9C%AC%E5%AD%A3%E7%AC%AC6%E5%86%A0-150353448.html' },
  { title: '壹蘋新聞網：桃園永豐雲豹 AEPL 台南站直落三封王（2026-12-06）', url: 'https://news.nextapple.com/sports/20261206/C37FFFE29253380BCF7DB979875D6155' },
  { title: 'Yahoo 運動：AEPL 創始賽季精采落幕 台南旭日雷霆總決賽登頂（2026-12-20）', url: 'https://tw.sports.yahoo.com/news/aepl%E5%89%B5%E5%A7%8B%E8%B3%BD%E5%AD%A3%E7%B2%BE%E9%87%87%E8%90%BD%E5%B9%95-%E5%8F%B0%E5%8D%97%E6%97%AD%E6%97%A5%E9%9B%B7%E9%9C%86%E7%B8%BD%E6%B1%BA%E8%B3%BD%E7%99%BB%E9%A0%82-020000330.html' },
  { title: '自由體育：台南旭日雷霆奪 AEPL 元年冠軍 聯盟盼將選手推向國際（2026-12-20）', url: 'https://sports.ltn.com.tw/news/breakingnews/5679145' },
  { title: 'AEPL 官方網站：賽程', url: 'https://aepltw.com/' },
];
