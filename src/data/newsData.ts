import type { NewsItem } from '../types/news';

export const NEWS_DATA: NewsItem[] = [
  // ===== 2026 Q4 最新消息 =====
  {
    id: 'courts-202612-zhunan-sports-center',
    title: '苗栗竹南鎮全民運動館開幕，匹克球場離峰每小時 280 元',
    summary: '竹南鎮全民運動館試營運兩個月後，12 月 29 日正式開幕。3 樓綜合球場可打匹克球，每面尖峰每小時 430 元、離峰 280 元。',
    content: `
      <p>竹南鎮全民運動館試營運兩個月後，12 月 29 日正式開幕。3 樓綜合球場可打匹克球，每面尖峰每小時 430 元、離峰 280 元。</p>

      <ul>
        <li>經費 2.1 億元，地上 4 層，附平面停車場</li>
        <li>3 樓為多功能綜合球場，可打羽球、籃球、五人制足球與匹克球</li>
        <li>匹克球場每面每小時尖峰 430 元、離峰 280 元</li>
        <li>健身房單次 50 元、月票 688 元</li>
        <li>匹克球面數與預約方式報導未提</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://udn.com/news/story/7324/9968961" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a></p>
    `,
    date: '2026-12-29',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts',
    tags: ['Taiwan', '苗栗', '新球場', '2026']
  },
  {
    id: 'int-202612-world-cup-2027-host',
    title: '2027 匹克球世界盃主辦國四選一，1 月 10 日揭曉',
    summary: '美國、加拿大、澳洲與菲律賓進入 2027 年匹克球世界盃主辦國決選，1 月 10 日公布。PPA 職業選手也將可以代表國家參賽。',
    content: `
      <p>美國、加拿大、澳洲與菲律賓進入 2027 年匹克球世界盃主辦國決選，1 月 10 日公布。PPA 職業選手也將可以代表國家參賽。</p>

      <ul>
        <li>決選名單為美國、加拿大、澳洲、菲律賓</li>
        <li>主辦國預定 2027 年 1 月 10 日公布</li>
        <li>2026 年在越南峴港舉行，約 3,800 名選手、60 多國參加</li>
        <li>世界盃與 Pickleball Inc. 合作，2027 年起 PPA 選手可代表國家</li>
        <li>這是 Pickleball World Cup，與 GPF 計畫中的世界錦標賽不同</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://pickleballnewsasia.com/philippines-makes-shortlist-to-host-2027-pickleball-world-cup/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Pickleball News Asia</a>、<a href="https://pickleball.com/news/pickleball-inc-and-pickleball-world-cup-unite-to-expand-global-competition-give-ppa-pros-path-to-represent-their-countries" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Pickleball.com</a></p>
    `,
    date: '2026-12-28',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['世界盃', '國家隊', '2027']
  },
  {
    id: 'int-202612-ppa-asia-2027',
    title: 'PPA Tour Asia 公布 2027 年前四站，沒有台灣站',
    summary: '2027 年前四站是曼谷、馬尼拉、檳城與胡志明市，都是 500 級。目前公布的站點沒有台灣；2 月韓國加平另有 125 級賽事開放報名。',
    content: `
      <p>2027 年前四站是曼谷、馬尼拉、檳城與胡志明市，都是 500 級。目前公布的站點沒有台灣；2 月韓國加平另有 125 級賽事開放報名。</p>

      <ul>
        <li>曼谷 1/27-31、馬尼拉 2/24-28、檳城 3/16-20、胡志明市 3/31-4/4</li>
        <li>125 級：馬尼拉 Helios Cup 2/11-14、韓國加平 2 月 18 或 19 日至 21 日</li>
        <li>加平站報名到 1/24</li>
        <li>APP Asia 與 MLP Asia 的 2027 年日期尚未查到</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://pickleballnewsasia.com/ppa-tour-asia-announces-first-four-stops-of-2027/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Pickleball News Asia</a>、<a href="https://www.thepicklehub.net/blog/pro-pickleball-schedule-2027" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">The Pickle Hub</a>、<a href="https://studio.camerafi.com/event/6269" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">加平站報名頁</a></p>
    `,
    date: '2026-12-27',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['PPA Asia', '賽程', '2027']
  },
  {
    id: 'tw-202612-taiwan-cup-2027-registration',
    title: '2027 臺灣盃 1 月底在高雄開打，報名到 1 月 11 日',
    summary: '臺灣盃 1 月 30、31 日在樹德科大體育館舉行，報名到 1 月 11 日，額滿提前截止。社會組要先加入總會會員並備妥 DUPR 分數。',
    content: `
      <p>臺灣盃 1 月 30、31 日在樹德科大體育館舉行，報名到 1 月 11 日，額滿提前截止。社會組要先加入總會會員並備妥 DUPR 分數。</p>

      <ul>
        <li>1/30 打國中、高中與 3.0、4.0 級；1/31 打國小與 2.5、3.5 級</li>
        <li>學生組每隊 400 元、社會組每隊 600 元</li>
        <li>社會組須為總會活動報名會員，DUPR 不收 NR</li>
        <li>社會組球拍須經 USAP 或 UPA-A 認證</li>
        <li>落地得分制，一局 21 分，採 GPF 2026 規則</li>
        <li>1/15 公布名單，1/18 直播抽籤</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.ctpf.org.tw/#/news/524" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中華民國匹克球總會</a>、<a href="https://www.cyc.edu.tw/modules/tadnews/index.php?nsn=96270" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">嘉義縣教育資訊網（規程 PDF）</a></p>
    `,
    date: '2026-12-22',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '臺灣盃', '賽事報名', '2027']
  },
  {
    id: 'int-202612-usap-2027-rulebook',
    title: 'USA Pickleball 2027 規則上路：分與分之間可以接受指導',
    summary: '新版規則 1 月 1 日生效。得分間可接受教練指導，抓發球錯誤要在回發球前喊停，在非截擊區對球吹氣或揮拍搧風會判失誤。',
    content: `
      <p>新版規則 1 月 1 日生效。得分間可接受教練指導，抓發球錯誤要在回發球前喊停，在非截擊區對球吹氣或揮拍搧風會判失誤。</p>

      <ul>
        <li>一分結束到下一次報分前可接受場外指導，但不能拖延比賽</li>
        <li>發球員、接球員或站位錯誤，要在回發球擊出前停球；太晚停球的一方失誤</li>
        <li>沒報分就發球：回發球前停下可重打，回發球後才停球算失誤</li>
        <li>有裁判的比賽，發球超過 10 秒先口頭警告，再犯記技術警告</li>
        <li>在非截擊區或其延伸範圍對球吹氣、揮拍搧風算失誤</li>
        <li>The Dink 報導 112 項提案通過 50 項</li>
        <li>PPA、MLP 用另一套 UPA-A 規則；2027 臺灣盃採 GPF 2026 規則，參賽前先看該場規程</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://usapickleball.org/docs/rules/USAP-Rulebook-Change-Document.pdf" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">USA Pickleball 規則變更文件</a>、<a href="https://www.thedinkpickleball.com/usa-pickleball-2027-rulebook/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">The Dink</a></p>
    `,
    date: '2026-12-22',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/rules',
    tags: ['規則', 'USA Pickleball', '2027']
  },
  {
    id: 'int-202612-usap-paddle-rule',
    title: '2027 新規則：不合規球拍由賽事總監保管',
    summary: '在 USA Pickleball 認可賽事，賽前被發現用不合規球拍，除了要換拍，球拍還會由賽事總監暫時保管。拒交可能失去該組剩餘比賽。',
    content: `
      <p>在 USA Pickleball 認可賽事，賽前被發現用不合規球拍，除了要換拍，球拍還會由賽事總監暫時保管。拒交可能失去該組剩餘比賽。</p>

      <ul>
        <li>保管到選手當天或整場賽事打完，由賽事總監決定</li>
        <li>拒交者，總監可判其該組剩餘比賽全部棄權</li>
        <li>拿回後又在同賽事使用，當天已打與未打的比賽都判棄權</li>
        <li>換拍本身不處罰</li>
        <li>球拍長加寬不超過 24 吋、長度不超過 17 吋，且須標示 USA Pickleball Approved（標示規定前生產的球拍須在認證清單內）</li>
        <li>適用 USAP 認可賽事，台灣賽事以各自規程為準</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://usapickleball.org/docs/rules/USAP-Rulebook-Change-Document.pdf" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">USA Pickleball 規則變更文件</a></p>
    `,
    date: '2026-12-22',
    category: 'Equipment',
    image: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/paddles',
    tags: ['球拍', '規則', 'USA Pickleball', '2027']
  },
  {
    id: 'tw-202612-inclusive-cup',
    title: '全國共融盃在淡水舉行，輪椅、聽障與心智障礙選手同場',
    summary: '匹克球總會主辦的全國共融盃 12 月 19、20 日在淡水 Triple Ace 皮蛋匹克球館舉行，身障組免報名費。',
    content: `
      <p>匹克球總會主辦的全國共融盃 12 月 19、20 日在淡水 Triple Ace 皮蛋匹克球館舉行，身障組免報名費。</p>

      <ul>
        <li>設團體接力、輪椅、聽障、心智障礙與傷健組</li>
        <li>團體組每隊 1,600 元，身障組免費</li>
        <li>中國科大學生陳柏安獲特教生心智障礙組單打第一</li>
        <li>完整成績尚未查到</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.ctpf.org.tw/#/news/416" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中華民國匹克球總會</a>、<a href="https://www.unews.com.tw/News/Info/12053" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">大學新聞網</a></p>
    `,
    date: '2026-12-20',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '共融', '身心障礙', '淡水']
  },
  {
    id: 'gear-202612-new-paddles',
    title: '年底新拍整理：Franklin Whip、Luzz Inferno2 M3、RPM Diesel、Ronbus Refoam 2',
    summary: '12 月有四支發泡芯新拍上市，定價 220 到 280 美元。Pickleball Effect 的 2026 年度球拍則是 110 美元的 Spartus Spitfire。',
    content: `
      <p>12 月有四支發泡芯新拍上市，定價 220 到 280 美元。Pickleball Effect 的 2026 年度球拍則是 110 美元的 Spartus Spitfire。</p>

      <ul>
        <li><a href="/paddles/luzz-inferno2-m3" class="text-primary-600 hover:underline">Luzz Inferno2 M3</a>：12 月 7 日開賣，239 美元</li>
        <li><a href="/paddles/franklin-whip-elongated-16mm" class="text-primary-600 hover:underline">Franklin Whip</a>：12 月 9 日上市，259.99 美元</li>
        <li><a href="/paddles/ronbus-refoam-2-r3-16" class="text-primary-600 hover:underline">Ronbus Refoam 2 R3.16</a>：12 月 17 日上市，219.99 美元</li>
        <li><a href="/paddles/rpm-diesel-1-16mm" class="text-primary-600 hover:underline">RPM Diesel 1</a>：12 月 20 日上市，279.99 美元，近方形拍面</li>
        <li><a href="/paddles/spartus-spitfire-elongated" class="text-primary-600 hover:underline">Spartus Spitfire</a>：109.99 美元，還沒查到台灣通路</li>
      </ul>

      <p>本站球拍資料庫這次新增 14 支，也更正了幾支舊款的拍型、厚度與定價。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.thedinkpickleball.com/franklin-whip-paddle-anna-leigh-waters/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">The Dink</a>、<a href="https://luzzpickleball.com/products/luzz-inferno2-m3" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Luzz</a>、<a href="https://ronbus.com/products/refoam-2-r3-16" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Ronbus</a>、<a href="https://rpmpb.com/products/rpm-diesel-1-16mm-pickleball-paddle" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">RPM</a>、<a href="https://pickleballeffect.com/equipment-reviews/2026-pickleball-paddle-awards/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Pickleball Effect</a></p>
    `,
    date: '2026-12-20',
    category: 'Equipment',
    image: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/paddles',
    tags: ['Equipment', '球拍', '新品', '2026']
  },
  {
    id: 'tw-202612-aepl-final',
    title: '台南旭日雷霆 3:0 封王！拿下 AEPL 第一個年度總冠軍',
    summary: 'AEPL 創始賽季 12 月 20 日在宜蘭落幕，台南旭日雷霆以 21:10、21:20、21:13 擊敗新北蘆沐，拿下隊史首冠，也是聯盟第一個年度總冠軍。桃園永豐雲豹第三。',
    content: `
      <p>AEPL 創始賽季 12 月 20 日在宜蘭落幕，台南旭日雷霆以 21:10、21:20、21:13 擊敗新北蘆沐，拿下隊史首冠，也是聯盟第一個年度總冠軍。桃園永豐雲豹第三。</p>

      <ul>
        <li>男雙毛銘／洪浚中 21:10、女雙蔡萱／張玫琪 21:20、混雙毛銘／蔡萱 21:13，三點直落</li>
        <li>兩隊整季都沒拿過分站冠軍，也是第一次在冠軍戰碰頭</li>
        <li>季軍戰桃園永豐雲豹先輸男雙，再連贏三點，3:1 擊敗新竹 YANKEY ACE</li>
        <li>隊長蔡萱：「上次我們在這裡錯過，這次我們拿回榮耀。」10 月的宜蘭站冠軍戰，他們輸給雲豹</li>
        <li>執行長張智維說，第二季已接觸香港、新加坡、馬來西亞，韓國也有企業想加入</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://tw.sports.yahoo.com/news/aepl%E5%89%B5%E5%A7%8B%E8%B3%BD%E5%AD%A3%E7%B2%BE%E9%87%87%E8%90%BD%E5%B9%95-%E5%8F%B0%E5%8D%97%E6%97%AD%E6%97%A5%E9%9B%B7%E9%9C%86%E7%B8%BD%E6%B1%BA%E8%B3%BD%E7%99%BB%E9%A0%82-020000330.html" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Yahoo 運動</a>、<a href="https://sports.ltn.com.tw/news/breakingnews/5679145" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">自由體育</a></p>
    `,
    date: '2026-12-20',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/aepl',
    tags: ['Taiwan', 'AEPL', '職業聯賽', '戰報', '2026']
  },
  {
    id: 'int-202612-usap-gpf-equipment',
    title: 'USA Pickleball 與 GPF 合作，三年內整合器材檢測標準',
    summary: '兩個組織 12 月 17 日宣布 2027 到 2029 年的合作計畫，要建立共同的球拍與球檢測方法，並設區域檢測中心。目前沒有公布新的限制數值。',
    content: `
      <p>兩個組織 12 月 17 日宣布 2027 到 2029 年的合作計畫，要建立共同的球拍與球檢測方法，並設區域檢測中心。目前沒有公布新的限制數值。</p>

      <ul>
        <li>計畫期間為 2027 至 2029 年</li>
        <li>以 ASTM 檢測方法為基礎，涵蓋性能、旋轉與球拍和球的互動</li>
        <li>規劃區域檢測中心、現場檢測與數位平台</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://usapickleball.org/usap-news/partnerships/usa-pickleball-and-global-pickleball-federation-announce-three-year-initiative-to-advance-global-equipment-standards/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">USA Pickleball</a></p>
    `,
    date: '2026-12-17',
    category: 'Equipment',
    image: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/paddles',
    tags: ['球拍', '器材標準', 'GPF', '2027']
  },
  {
    id: 'int-202612-mlp-2027-schedule',
    title: 'MLP 公布 2027 賽程，總決賽 8 月回到紐約中央公園',
    summary: 'MLP 2027 年球季 5 月 20 日在亞利桑那州梅薩開打，8 月 27 至 29 日在紐約中央公園打總決賽。',
    content: `
      <p>MLP 2027 年球季 5 月 20 日在亞利桑那州梅薩開打，8 月 27 至 29 日在紐約中央公園打總決賽。</p>

      <ul>
        <li>例行賽共九週，5/20-23 梅薩揭幕</li>
        <li>季中賽 7/7-11 在大急流城</li>
        <li>季後賽 8/6-8 達拉斯、8/13-15 新港灘</li>
        <li>總決賽 8/27-29，連續第三年在中央公園 Wollman Rink</li>
        <li>新增波卡拉頓、西雅圖、休士頓三個比賽城市</li>
        <li>門票 1/12 開放一般購票</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://pickleball.com/news/mlp-releases-2027-schedule-with-three-new-event-locations" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Pickleball.com</a></p>
    `,
    date: '2026-12-16',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['MLP', '賽程', '2027']
  },
  {
    id: 'tw-202612-star-cup-riverside-courts',
    title: '星動盃落幕，台北市規劃在河濱增設匹克球場',
    summary: '第二屆星動盃 12 月 6 日在臺北市體育館舉行。市長蔣萬安表示，市府規劃在彩虹、景美、百齡左岸等河濱地點增設匹克球場。',
    content: `
      <p>第二屆星動盃 12 月 6 日在臺北市體育館舉行。市長蔣萬安表示，市府規劃在彩虹、景美、百齡左岸等河濱地點增設匹克球場。</p>

      <ul>
        <li>主辦單位為台灣優質生命協會，以關懷弱勢兒少為主題</li>
        <li>曾國城、方芳芳、徐乃麟等藝人參加，王齊麟到場</li>
        <li>新生特色館 7 月完工，有室內外匹克球場地</li>
        <li>河濱規劃點為彩虹、景美、百齡左岸，面數與完工時間未公布</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://news.ltn.com.tw/news/Taipei/paper/1781343" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">自由時報</a>、<a href="https://www.cdns.com.tw/articles/1501744" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中華日報</a>、<a href="https://n.yam.com/Article/20261206558930" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">蕃新聞</a></p>
    `,
    date: '2026-12-06',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts',
    tags: ['Taiwan', '台北', '公益賽', '新球場']
  },
  {
    id: 'tw-202612-aepl-station8',
    title: '雲豹直落三奪 AEPL 台南站，八個分站拿下六冠',
    summary: 'AEPL 第 8 站台南站 12 月 6 日落幕，桃園永豐雲豹以 21:15、21:16、21:9 橫掃新北蘆沐，終結女雙在冠軍戰的七連敗。地主台南旭日雷霆拿下季軍。',
    content: `
      <p>AEPL 第 8 站台南站 12 月 6 日落幕，桃園永豐雲豹以 21:15、21:16、21:9 橫掃新北蘆沐，終結女雙在冠軍戰的七連敗。地主台南旭日雷霆拿下季軍。</p>

      <ul>
        <li>女雙莊佩庭／鍾汶㚬拿下第二點，是雲豹本季第一次在冠軍戰贏得女雙</li>
        <li>4 強對台南旭日雷霆 1:2 落後，追平後在 Dreambreaker 以 21:10 過關</li>
        <li>季軍戰台南旭日雷霆 3:0 擊敗新竹 YANKEY ACE</li>
        <li>雲豹八個分站拿下六冠兩亞</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://tw.sports.yahoo.com/news/aepl-%E6%B0%B8%E8%B1%90%E9%9B%B2%E8%B1%B9%E7%B5%82%E7%B5%90%E5%86%A0%E8%BB%8D%E8%B3%BD%E5%A5%B3%E9%9B%997%E9%80%A3%E6%95%97-%E6%A9%AB%E6%8E%83%E8%98%86%E6%B2%90%E6%91%98%E6%9C%AC%E5%AD%A3%E7%AC%AC6%E5%86%A0-150353448.html" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Yahoo 運動</a>、<a href="https://news.nextapple.com/sports/20261206/C37FFFE29253380BCF7DB979875D6155" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">壹蘋新聞網</a></p>
    `,
    date: '2026-12-06',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/aepl',
    tags: ['Taiwan', 'AEPL', '職業聯賽', '戰報', '2026']
  },
  {
    id: 'tw-202612-taispo-2027-pickleball',
    title: 'TaiSPO 2027 設匹克球專區，5 月在南港展覽館',
    summary: '台灣國際運動及健身展 5 月 13 至 15 日在南港展覽館 2 館舉行，外貿協會與中華民國匹克球協會合作設專區，現場有球場。',
    content: `
      <p>台灣國際運動及健身展 5 月 13 至 15 日在南港展覽館 2 館舉行，外貿協會與中華民國匹克球協會合作設專區，現場有球場。</p>

      <ul>
        <li>專區有體驗教學與示範賽</li>
        <li>三天展期都可現場選購</li>
        <li>外貿協會表示全台匹克球場地已超過 200 座</li>
        <li>這是展覽，不是公開報名的比賽</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://news.cnyes.com/news/id/6677351" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">鉅亨網</a>、<a href="https://www.taispo.com.tw/zh-tw/index.html" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">TaiSPO 官網</a></p>
    `,
    date: '2026-12-01',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts',
    tags: ['Taiwan', 'TaiSPO', '展覽', '2027']
  },
  {
    id: 'tw-202611-sports-budget-28367',
    title: '全民運動建設經費增至 283.67 億元，匹克球場列入補助',
    summary: '行政院核定修正計畫，經費由 106 億元增到 283.67 億元，期程延到 2029 年，新增示範型持拍運動館與匹克球等新興運動場地。',
    content: `
      <p>行政院核定修正計畫，經費由 106 億元增到 283.67 億元，期程延到 2029 年，新增示範型持拍運動館與匹克球等新興運動場地。</p>

      <ul>
        <li>中央出 171.04 億元，地方配合 112.63 億元</li>
        <li>期程延長到民國 118 年</li>
        <li>新增示範型持拍運動館，以及匹克球、滑板等新興運動場地</li>
        <li>到 10 月已核定 143 案、逾 47 億元，其中 100 案完工</li>
        <li>尚未公布匹克球場的縣市與面數</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://udn.com/news/story/7238/9903027" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a>、<a href="https://udn.com/news/story/7314/9903238" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a>、<a href="https://www.mdnkids.com/content.asp?Link_String_=24BR00000UWJDCZ" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">國語日報</a></p>
    `,
    date: '2026-11-26',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts',
    tags: ['Taiwan', '運動部', '政策', '新球場']
  },
  {
    id: 'tw-202611-central-agency-cup',
    title: '首屆中央機關盃納入匹克球，總統府隊拿下兩冠',
    summary: '運動部 11 月 23 至 26 日在台大綜合體育館辦中央機關盃，匹克球有 13 個機關、19 隊。總統府「健康隊」拿下男團與混團冠軍，運動部拿下女團。',
    content: `
      <p>運動部 11 月 23 至 26 日在台大綜合體育館辦中央機關盃，匹克球有 13 個機關、19 隊。總統府「健康隊」拿下男團與混團冠軍，運動部拿下女團。</p>

      <ul>
        <li>運動部成立後首次舉辦，羽球與匹克球兩項共 51 個機關、85 隊</li>
        <li>匹克球第一、二點設搭檔合計 70 歲、85 歲門檻</li>
        <li>第三點 50 至 59 歲每人加 1 分、60 歲以上加 2 分</li>
        <li>閉幕日有輪椅選手與一般選手的共融示範賽</li>
        <li>全民運動署表示明年續辦</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://udn.com/news/story/7005/9904303" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a>、<a href="https://udn.com/news/story/7005/9896890" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a></p>
    `,
    date: '2026-11-26',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '運動部', '戰報', '台北']
  },
  {
    id: 'tw-202611-university-championships-result',
    title: '大專盃匹克球賽：高雄大學包辦一般組男女團冠軍',
    summary: '115 學年度大專匹克球錦標賽在樹德科大落幕。一般組男、女團都由高雄大學奪冠，公開組男團為臺灣體大、女團為臺北市立大學。',
    content: `
      <p>115 學年度大專匹克球錦標賽在樹德科大落幕。一般組男、女團都由高雄大學奪冠，公開組男團為臺灣體大、女團為臺北市立大學。</p>

      <ul>
        <li>11/19 至 21 為學生賽，11/22 為教職員工聯誼賽</li>
        <li>報導稱四天共約 750 場</li>
        <li>教職員工賽樹德科大拿下 6 項冠軍</li>
      </ul>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://n.yam.com/Article/20261124127279" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">蕃新聞</a>、<a href="https://n.yam.com/Article/20261204872156" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">蕃新聞</a></p>
    `,
    date: '2026-11-24',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '大專盃', '戰報', '高雄']
  },
  {
    id: 'tw-202611-aepl-station7',
    title: 'YANKEY ACE Dreambreaker 22:20 封王！AEPL 桃園站再從雲豹手上奪冠',
    summary: 'AEPL 第 7 站桃園站 11 月 22 日落幕，新竹 YANKEY ACE 在冠軍戰 Dreambreaker 以 22:20 擊敗桃園永豐雲豹，拿下本季第 2 冠；台北 Ahhh 0:2 落後逆轉台南旭日雷霆，本季首度拿下季軍。',
    content: `
      <p><strong>AEPL</strong> 創始賽季第 7 站於 11 月 21、22 日在<strong>桃園藝文廣場</strong>舉行。冠軍戰又是<strong>新竹 YANKEY ACE</strong> 對<strong>桃園永豐雲豹</strong>，比數 21:16、21:13、18:21、18:21、22:20。</p>

      <p>YANKEY ACE 男雙、女雙先拿兩點，雲豹靠鍾振煒／鍾汶㚬、林洸賢／莊佩庭兩組混雙追成 2:2。決勝的 Dreambreaker 單打接力，易楷芬首輪以 3:1 領先林洸賢，林洸賢隨後兩輪獨得 8 分，鍾振煒一路追到 20:20；最後<strong>陳懷恕</strong>面對鍾汶㚬連拿 2 分，收下冠軍點。陳懷恕賽後說：「我想著在我這裡結束就好！」</p>

      <p>季軍戰<strong>台北 Ahhh</strong> 前兩點以 15:21 連輸，之後連扳三點（21:20、21:19、21:19），3:2 逆轉台南旭日雷霆，本季首度站上頒獎台。七站打完，雲豹五冠、YANKEY ACE 兩冠，兩座都是在冠軍戰擊敗雲豹拿下。第 8 站 <strong>12 月 5、6 日在台南</strong>登場，場館與總決賽日期尚待聯盟公布。</p>

      <p>各站比分與各隊戰績見 <a href="/aepl" class="text-primary-600 hover:underline">AEPL 職業聯賽專區</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.chinatimes.com/realtimenews/20261123001868-260403" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中時新聞網</a>、<a href="https://aepltw.com/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">AEPL 官網</a></p>
    `,
    date: '2026-11-22',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/aepl',
    tags: ['Taiwan', 'AEPL', '職業聯賽', '戰報', '2026']
  },
  {
    id: 'tw-202611-lujiang-solar-court',
    title: '彰化鹿江光電球場啟用：光電棚架下可排 17 面匹克球場',
    summary: '彰化鹿江國際中小學的光電綜合球場 11 月 21 日啟用，太陽光電棚架遮陽避雨，平時是 4 面籃球場加 1 面排球場，改成匹克球配置可排 17 面，報導稱是中部最大。縣府全額出資約 2,025 萬元，未來校園與社區共用。',
    content: `
      <p><strong>彰化縣鹿江國際中小學</strong>的光電綜合球場於 11 月 21 日啟用，縣長王惠美到場開球。球場建在<strong>太陽光電棚架</strong>下，可以遮陽也能避雨。</p>

      <p>場地平時規劃為 4 面標準籃球場加 1 面排球場，改成匹克球配置時可容納 <strong>17 面</strong>，報導稱是中部最大的匹克球場地。工程由縣府全額出資，約新台幣 <strong>2,025 萬元</strong>。</p>

      <p>球場未來採「學校與社區共用」，啟用當天同步舉辦首屆社區匹克球聯賽，共 101 隊參加。對外開放的時段與方式尚未公布，公布後本站會收進 <a href="/courts" class="text-primary-600 hover:underline">球場地圖</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://sports.ltn.com.tw/news/breakingnews/5648494" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">自由體育</a>、<a href="https://n.yam.com/Article/20261121631976" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">蕃新聞</a></p>
    `,
    date: '2026-11-21',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts',
    tags: ['Taiwan', '彰化', '新球場', '2026']
  },
  {
    id: 'tw-202611-nantou-indigenous-cup',
    title: '南投首屆原民盃匹克球賽：21 隊來自信義、仁愛、魚池與花蓮卓溪',
    summary: '南投縣政府原住民族行政處 11 月 21 日在埔里大成國中舉辦首屆原民盃匹克球暨戰鬥陀螺競賽，匹克球共 21 隊報名，來自南投信義、仁愛、魚池與花蓮卓溪，前 8 名皆有獎金。',
    content: `
      <p><strong>南投縣政府原住民族行政處</strong> 11 月 21 日在埔里鎮大成國中舉辦<strong>首屆原民盃匹克球暨戰鬥陀螺競賽</strong>，原民處長林婷玉代表縣長主持。</p>

      <p>匹克球共 <strong>21 隊</strong>報名，隊伍來自南投信義、仁愛、魚池等鄉鎮，以及花蓮縣卓溪鄉，前 8 名都有獎金。</p>

      <p>匹克球場地小、器材便宜，近年在部落與偏鄉推廣得很快；南投信義鄉 8 月也才啟用一座匹克球場。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://n.yam.com/Article/20261122183549" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">蕃新聞</a>、<a href="https://n.yam.com/Article/20261121439489" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">蕃新聞</a></p>
    `,
    date: '2026-11-21',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '南投', '原住民', '賽事', '2026']
  },
  {
    id: 'tw-202611-aepl-station6',
    title: '雨延後一日三戰！雲豹逆轉奪 AEPL 台北站冠軍，本季第 5 冠',
    summary: 'AEPL 第 6 站台北站 11 月 14 日在台北 101 水舞廣場開打，15 日因雨延賽，20 日移到桃園藝文廣場補賽。分組首戰輸給旭日雷霆的雲豹當天一日三勝，冠軍戰 3:1 擊敗首度闖進冠軍戰的新北蘆沐。',
    content: `
      <p><strong>AEPL</strong> 第 6 站原訂 11 月 14、15 日在<strong>台北 101 水舞廣場</strong>舉行，14 日打完部分分組賽後，15 日因雨延賽。聯盟執行長張智維說，延賽是為了不讓工作人員在雨中拆裝、並降低場地風險。剩下的賽程移到 <strong>11 月 20 日在桃園藝文廣場</strong>補完。</p>

      <p><strong>桃園永豐雲豹</strong>分組首戰 2:3 輸給台南旭日雷霆，一度面臨無法晉級。補賽當天雲豹一日三戰：晉級戰與新竹 YANKEY ACE 打到 Dreambreaker，YANKEY ACE 一度大幅領先，林洸賢追到 18:18，再由隊長鍾振煒完成逆轉；4 強 3:0 勝台北 Ahhh，冠軍戰 3:1 擊敗<strong>新北蘆沐</strong>，拿下本季第 5 冠。蘆沐則是隊史首度打進冠軍戰。</p>

      <p>林洸賢形容奪冠心情「從地獄到天堂」；鍾振煒說首戰狀態不好，球隊很快面對問題、在練習中修正。各點比分官方尚未公布。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://udn.com/news/story/7005/9893097" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a>、<a href="https://sports.ltn.com.tw/news/breakingnews/5648474" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">自由體育</a>、<a href="https://sports.ltn.com.tw/news/breakingnews/5643670" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">自由體育（延賽）</a></p>
    `,
    date: '2026-11-20',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/aepl',
    tags: ['Taiwan', 'AEPL', '職業聯賽', '戰報', '2026']
  },
  {
    id: 'tw-202611-ncyu-courts',
    title: '嘉義大學校慶啟用 6 面匹克球場：3 面網球練習牆改建',
    summary: '國立嘉義大學 11 月 19 日在 107 週年校慶當天啟用新建的戶外匹克球場，由原本 3 面網球練習牆場地改建為 6 面匹克球場，經費來自教育部校園運動場地改善計畫，供學生課餘與體育課使用。',
    content: `
      <p><strong>國立嘉義大學</strong>在 107 週年校慶當天（11 月 19 日）為新建的戶外匹克球場剪綵啟用，由校長林翰謙主持。</p>

      <p>球場由原本 <strong>3 面網球練習牆</strong>場地改建成 <strong>6 面匹克球場</strong>，經費來自教育部的校園運動場地改善計畫（報導未寫金額），供學生課餘與體育課教學使用。</p>

      <p>校方表示，明年各校區的籃球、排球、匹克球等運動設施預計陸續完工，學務處也規劃把匹克球納入系際盃競賽。對校外人士是否開放尚未公布。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.ettoday.net/news/20261119/3274809.htm" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">ETtoday</a></p>
    `,
    date: '2026-11-19',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts/chiayi',
    tags: ['Taiwan', '嘉義', '校園', '新球場', '2026']
  },
  {
    id: 'tw-202611-shinkong-cup-result',
    title: '首屆新光認真盃落幕：報名兩天額滿，父子檔拿下新手男雙',
    summary: '新光人壽主辦的首屆新光認真盃 11 月 14、15 日在國立臺北教育大學舉行，報名不到兩天額滿，逾百組、14 到 70 歲選手參賽。中階男雙由林凱群／陳佑昇奪冠，新手男雙由宜蘭父子游正源／游博元拿下，主辦單位表示明年擴大舉辦。',
    content: `
      <p>新光人壽首度主辦的<strong>新光認真盃匹克球公開賽</strong>，11 月 14、15 日在<strong>國立臺北教育大學</strong>舉行。賽事依 DUPR 分為新手、初階、中階三級，報名不到兩天就額滿，逾百組、年齡 14 到 70 歲的球友參賽，賽事顧問為 AEPL 台南旭日雷霆隊長蔡萱。</p>

      <p>各組冠軍：新手男雙<strong>游正源／游博元</strong>（宜蘭父子檔）、新手女雙洪得容／曾詠婕、初階女雙邱曉玲／陳嘉儀、中階男雙<strong>林凱群／陳佑昇</strong>、中階女雙林芯伃／邱冠樺。</p>

      <p>新光人壽副董事長洪士琪表示，明年將擴大舉辦。更多年底賽事見 <a href="/tournaments" class="text-primary-600 hover:underline">2026 賽事總覽</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.cna.com.tw/news/ahel/202611150173.aspx" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中央社</a>、<a href="https://sports.ltn.com.tw/news/breakingnews/5640873" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">自由體育</a>、<a href="https://www.chinatimes.com/realtimenews/20261115002440-260403" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中時新聞網</a></p>
    `,
    date: '2026-11-15',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '賽事', '新光認真盃', '2026']
  },
  {
    id: 'tw-202611-tainan-changjung-cup',
    title: '台南長榮盃全齡匹克球賽：142 隊、350 人同場，設 55 歲以上組',
    summary: '長榮大學與歸仁區全民運動中心合辦的 2026 長榮盃全齡匹克球交流錦標賽暨俱樂部邀請賽 11 月 14 日開打，共 142 隊、約 350 位選手與民眾參與，組別含 55 歲以上組與俱樂部團體積分賽。',
    content: `
      <p><strong>2026 長榮盃全齡匹克球交流錦標賽暨俱樂部邀請賽</strong>於 11 月 14 日在台南歸仁的長榮大學體育館開打，由長榮大學與設在校內的歸仁區全民運動中心合辦。</p>

      <p>共 <strong>142 隊、約 350 位</strong>選手與民眾參與，組別有男雙、女雙、混雙、<strong>55 歲以上組</strong>、體驗推廣組，以及採團體積分制的俱樂部邀請賽。</p>

      <p>台南市長黃偉哲與體育局長王效文到場，都提到要推動全齡運動。長榮大學體育室主任林信佑表示，匹克球規則易懂、參與門檻低。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.taiwanhot.net/news/1154906/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">台灣好新聞</a>、<a href="https://n.yam.com/Article/20261115104934" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">蕃新聞</a></p>
    `,
    date: '2026-11-14',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '台南', '賽事', '樂齡', '2026']
  },
  {
    id: 'tw-202611-kaohsiung-wheelchair-pickleball',
    title: '高雄首場輪椅匹克球體驗：25 位身障朋友在永達盃試打',
    summary: '第 10 屆永達盃高雄國際輪椅網球公開賽 11 月 11 至 14 日在橋頭輪椅夢公園舉行，主辦單位首度加入輪椅匹克球體驗，由示範教練柯昱妏帶領 25 位身障朋友認識匹克球。',
    content: `
      <p><strong>第 10 屆永達盃高雄國際輪椅網球公開賽</strong>於 11 月 11 至 14 日在橋頭輪椅夢公園舉行。賽事期間，主辦單位新推出<strong>高雄首場輪椅匹克球體驗</strong>。</p>

      <p>由示範教練柯昱妏帶領 <strong>25 位</strong>身障朋友認識匹克球的規則與打法。賽事由中華民國身心障礙者休閒發展協會、永達保經等單位主辦。</p>

      <p>匹克球場地小、球速較慢，國外已發展出輪椅匹克球的規則與賽事；這次是高雄第一次以體驗活動引進。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://udn.com/news/story/7005/9877710" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a></p>
    `,
    date: '2026-11-13',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=1974&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '高雄', '共融', '2026']
  },
  {
    id: 'tw-202611-taichung-renhua-park',
    title: '台中大里仁化公園將建 4 面標準匹克球場，經費 600 萬元',
    summary: '台中市大里區仁化公園將新建 4 面標準匹克球場，施作面積約 645 平方公尺、經費 600 萬元，施工說明會已召開。報導同時提到，霧峰光復國中小光電匹克球場與大里高中籃球場暨匹克球場已完工。',
    content: `
      <p>台中市府將在<strong>大里區仁化公園</strong>新建 <strong>4 面標準匹克球場</strong>，施作面積 644.66 平方公尺，經費 <strong>600 萬元</strong>，施工說明會已經召開，開工與完工日期尚未公布。</p>

      <p>同篇報導提到，霧峰光復國中小的光電匹克球場、大里高中籃球場暨匹克球場已經完工。</p>

      <p>大里區目前本站收錄的場地見 <a href="/courts/taichung" class="text-primary-600 hover:underline">台中球場頁</a>；仁化公園完工後會收進球場地圖。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://n.yam.com/Article/20261109956220" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">台灣好新聞（蕃新聞轉載）</a></p>
    `,
    date: '2026-11-09',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts/taichung',
    tags: ['Taiwan', '台中', '新球場', '2026']
  },
  {
    id: 'tw-202611-hsinchu-mayor-cup-wukong',
    title: '竹市第 2 屆市長盃在建功國小「悟空球場」開打，近 300 人參賽',
    summary: '新竹市第 2 屆市長盃匹克球錦標賽 11 月 7、8 日在建功國小舉行，近 70 隊、近 300 名選手參加。主場地「悟空球場」有 4 面符合競賽標準的匹克球場，經費 299 萬元，這是球場啟用後的第一場公開賽。',
    content: `
      <p><strong>新竹市第 2 屆市長盃匹克球錦標賽</strong>於 11 月 7、8 日在建功國小舉行，近 70 隊、近 300 名選手參加，市長高虹安 8 日到場開幕。組別有國小 U12，以及依 DUPR 12／14／16 分級的成人團體組。</p>

      <p>主場地<strong>「悟空球場」</strong>有 4 面符合競賽標準的匹克球場，經費 299 萬元，用於地坪、照明、圍網、儲藏室與監視器。報導稱這是全國首座國小專屬匹克球場，這次市長盃是它啟用後的第一場公開賽。</p>

      <p>新竹市目前本站收錄的場地見 <a href="/courts/hsinchu-city" class="text-primary-600 hover:underline">新竹市球場頁</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://n.yam.com/Article/20261109314733" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中央社（蕃新聞轉載）</a></p>
    `,
    date: '2026-11-08',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=1974&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '新竹', '賽事', '2026']
  },
  {
    id: 'tw-202611-chiayi-west-sports-center',
    title: '嘉義市西區全民運動館啟用：6.1 億元，綜合球場含匹克球',
    summary: '嘉義市西區全民運動館 11 月 5 日落成，總經費約 6.1 億元（運動部補助 2 億元），由舞動陽光營運。館內有 50 公尺泳池、健身中心，以及羽球、籃球、匹克球、桌球場地，11 月 9 日起免費試營運一週。',
    content: `
      <p><strong>嘉義市西區全民運動館</strong>於 11 月 5 日落成啟用，運動部次長楊啓文與市長黃敏惠出席。總經費約 <strong>6.1 億元</strong>，市府出資 4.1 億元、運動部體育署補助 2 億元，由舞動陽光營運。</p>

      <p>館內除了 50 公尺泳池與健身中心，還有羽球、籃球、<strong>匹克球</strong>、桌球場地（報導未寫匹克球場面數）。11 月 9 日至 15 日免費試營運，每天分 6 梯、每梯 90 分鐘。</p>

      <p>本站已收進<a href="/courts/chiayi" class="text-primary-600 hover:underline">嘉義市球場頁</a>，面數官方還沒公告。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://udn.com/news/story/7005/9873342" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a>、<a href="https://www.cna.com.tw/postwrite/chi/450014" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中央社訊息平台</a></p>
    `,
    date: '2026-11-05',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts/chiayi',
    tags: ['Taiwan', '嘉義', '運動中心', '2026']
  },
  {
    id: 'tw-202611-aepl-station5',
    title: '雲豹 3:1 討回冠軍！AEPL 新北站拿下本季第 4 冠',
    summary: 'AEPL 第 5 站新北站 11 月 1 日落幕，新竹站冠亞軍再度交手，桃園永豐雲豹以 3:1 擊敗新竹 YANKEY ACE 奪回冠軍，五站拿下四冠。新北蘆沐在主場以 3:2 勝台北 Ahhh，拿下隊史最佳的季軍。',
    content: `
      <p><strong>AEPL 亞洲菁英匹克球聯盟</strong>創始賽季第 5 站於 10 月 31 日、11 月 1 日在<strong>新北市政府市民廣場</strong>舉行。冠軍戰是兩週前新竹站的重演：<strong>桃園永豐雲豹</strong>對<strong>新竹 YANKEY ACE</strong>。</p>

      <p>雲豹男雙<strong>鍾振煒／林洸賢</strong>以 21:14 先馳得點；YANKEY ACE 女雙<strong>王亭文／陳懷恕</strong> 21:12 扳平。接下來兩場混雙都是雲豹的：鍾振煒／鍾汶㚬 21:18、林洸賢／莊佩庭 21:13，總比數 3:1，雲豹討回新竹站失去的冠軍。</p>

      <p>季軍戰由地主<strong>新北蘆沐</strong>以 3:2 擊敗<strong>台北 Ahhh</strong>，這是蘆沐開季以來的最佳成績。五站打完，雲豹四冠一亞，YANKEY ACE 一冠二亞一季、五站都進 4 強。第 6 站 <strong>11 月 14、15 日在台北</strong>登場，場館尚待聯盟公布。</p>

      <p>各站完整比分與各隊戰績，見本站 <a href="/aepl" class="text-primary-600 hover:underline">AEPL 職業聯賽專區</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.chinatimes.com/realtimenews/20261101002933-260403" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中時新聞網</a>、<a href="https://aepltw.com/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">AEPL 官網</a></p>
    `,
    date: '2026-11-01',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/aepl',
    tags: ['Taiwan', 'AEPL', '職業聯賽', '戰報', '2026']
  },
  {
    id: 'tw-202610-tainan-yongkang-solar-courts',
    title: '台南永康忠孝網球場光電工程動土：廠商回饋 4 面匹克球場',
    summary: '台南市府 10 月 29 日為永康忠孝紅土網球場太陽光電工程動土，由廠商投資興建、市府分收益，光電棚架可遮陽擋雨，廠商另回饋新設 4 面匹克球場，預計 2027 年底完工後開放付費使用。',
    content: `
      <p>台南市府 10 月 29 日舉行<strong>永康忠孝紅土網球場太陽光電工程</strong>開工典禮，由市長黃偉哲主持。工程由廠商投資興建，市府不必另編建置經費，還能分到售電收益。</p>

      <p>光電棚架完工後可遮陽擋雨。廠商另外回饋新設 <strong>4 面匹克球場</strong>，預計 <strong>2027 年底</strong>完工，完工後開放民眾付費使用。</p>

      <p>以光電棚架結合球場的作法，近來在彰化鹿江國際中小學、台中霧峰光復國中小也都看得到，是地方政府在不增加預算下擴充風雨球場的新模式。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://n.yam.com/Article/20261029753396" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">蕃新聞</a>、<a href="https://tw.news.yahoo.com/%E6%B0%B8%E5%BA%B7%E5%BF%A0%E5%AD%9D%E7%B4%85%E5%9C%9F%E7%B6%B2%E7%90%83%E5%A0%B4%E5%85%89%E9%9B%BB%E5%B7%A5%E7%A8%8B%E5%8B%95%E5%9C%9F-%E5%A2%9E%E8%A8%AD%E5%8C%B9%E5%85%8B%E7%90%83%E5%A0%B4%E6%89%93%E9%80%A0%E5%85%A8%E5%A4%A9%E5%80%99%E9%81%8B%E5%8B%95%E7%A9%BA%E9%96%93-103659464.html" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中華日報（Yahoo 轉載）</a></p>
    `,
    date: '2026-10-29',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts/tainan',
    tags: ['Taiwan', '台南', '光電球場', '2026']
  },
  {
    id: 'tw-202610-miaoli-courts-plan',
    title: '苗栗山佳國小體育館將劃設匹克球場，竹南全民運動館轉民營、3 樓設匹克球',
    summary: '苗栗縣長鍾東錦 10 月 28 日在議會表示，將在興建中的山佳國小體育館完工後劃設匹克球場，並建議鄉鎮公所活動中心增設；竹南全民運動館則已於 10 月 16 日改由民間團隊經營，3 樓將設匹克球場地。',
    content: `
      <p>苗栗縣議會 10 月 28 日質詢時，議員建議竹南海口羽球館導入匹克球場。縣長鍾東錦回應，海口羽球館應維持羽球用途，改為在興建中的<strong>山佳國小體育館</strong>完工後劃設匹克球場，也建議鄉鎮公所的活動中心增設。</p>

      <p>另外，<strong>竹南全民運動館</strong>於 10 月 16 日結束自營，改由民間團隊接手，3 樓將設匹克球場地，整備完成後至少免費試營運 7 天（日期未公布）。</p>

      <p>竹南鎮全民運動館已在 12 月 29 日正式開幕，苗栗的球場可以看<a href="/courts/miaoli" class="text-primary-600 hover:underline">苗栗球場頁</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://n.yam.com/Article/20261028810497" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">台灣捷報（蕃新聞轉載）</a>、<a href="https://www.chinatimes.com/realtimenews/20261020002834-260421" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中時新聞網</a></p>
    `,
    date: '2026-10-28',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts',
    tags: ['Taiwan', '苗栗', '新球場', '2026']
  },
  {
    id: 'tw-202610-pingtung-arena-groundbreaking',
    title: '屏東縣立綜合運動館動土：主場地可切成 10 面匹克球場',
    summary: '屏東縣立綜合運動館 10 月 20 日動土，總經費 3.5 億元、運動部補助 1 億元，主場地可切換為 10 面匹克球場，預計 2027 年 11 月底完工。',
    content: `
      <p><strong>屏東縣立綜合運動館</strong>於 10 月 20 日動土。工程總經費約新台幣 <strong>3.5 億元</strong>，其中運動部補助 1 億元，預計 <strong>2027 年 11 月底</strong>完工。</p>

      <p>新館主場地規劃為多用途，可切換為 <strong>10 面匹克球場</strong>。以目前全台室內場館多為 2 到 6 面的規模，完工後將是南部少數能承辦大型匹克球賽事的公有場館。</p>

      <p>屏東目前本站收錄的匹克球場地只有 2 座，新館完工後將大幅補上南台灣的缺口。完工啟用時，本站會收進 <a href="/courts" class="text-primary-600 hover:underline">球場地圖</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://udn.com/news/story/7327/9826394" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a></p>
    `,
    date: '2026-10-20',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts',
    tags: ['Taiwan', '屏東', '新球館', '2026']
  },
  {
    id: 'tw-202610-aepl-station4',
    title: 'YANKEY ACE 主場封王！AEPL 新竹站終結雲豹三連冠',
    summary: 'AEPL 第 4 站新竹站 10 月 18 日在新竹孔廟前廣場落幕，新竹 YANKEY ACE 以 3:1 擊敗桃園永豐雲豹，拿下隊史首座分站冠軍，終結雲豹開季三連冠。最後一點 21:20 驚險收下。',
    content: `
      <p><strong>AEPL</strong> 創始賽季第 4 站於 10 月 17、18 日在<strong>新竹孔廟前廣場</strong>舉行，6 隊參賽。地主<strong>新竹 YANKEY ACE</strong> 在冠軍戰以 3:1 擊敗開季三連冠的<strong>桃園永豐雲豹</strong>，比數 11:21、21:13、21:19、21:20。</p>

      <p>YANKEY ACE 首回合男雙先輸，接著女雙<strong>易楷芬／陳懷恕</strong>扳平，混雙陳懷恕／王耀城 21:19 超前；第 4 點混雙易楷芬／陳昱翰對上林洸賢／莊佩庭，以 21:20 一分之差拿下冠軍點。易楷芬談女雙搭檔時說：「進攻交給她，我做好防守，我們的機會就很大。」</p>

      <p>4 強賽中，YANKEY ACE 以 3:1 擊敗台南旭日雷霆，雲豹則 3:0 勝高雄富瑞特；季軍戰旭日雷霆 3:0 勝富瑞特。雲豹隊長<strong>鍾振煒</strong>賽後說：「輸要知道輸在哪，並將其改善。」</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://tw.sports.yahoo.com/news/aepl-yankey-ace%E6%8D%8D%E8%A1%9B%E4%B8%BB%E5%A0%B4-%E6%96%B0%E7%AB%B9%E7%AB%99%E4%B8%AD%E6%96%B7%E6%B0%B8%E8%B1%90%E9%9B%B2%E8%B1%B9%E9%96%8B%E5%AD%A33%E9%80%A3%E5%86%A0-082738659.html" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Yahoo 運動</a>、<a href="https://n.yam.com/Article/20261019825636" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">蕃新聞</a></p>
    `,
    date: '2026-10-18',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/aepl',
    tags: ['Taiwan', 'AEPL', '職業聯賽', '戰報', '2026']
  },
  {
    id: 'tw-202610-tmlp-linkou',
    title: 'TMLP 積分巡迴賽林口站：公開報名最終戰兩天湧入逾千人',
    summary: 'TMLP 台灣匹克球積分巡迴賽 10 月 17、18 日在新北林口高中舉行，作為今年公開報名的最後一站，兩天報名逾千人。年終站 12 月 12 日改為依積分邀請參賽。',
    content: `
      <p><strong>TMLP 台灣匹克球積分巡迴賽</strong> 10 月 17、18 日在<strong>新北市林口高中</strong>舉行，這是 2026 賽季開放公開報名的最後一站，兩天報名人數超過一千人。</p>

      <p>報導也介紹了參賽的聽障選手<strong>邱弈偉</strong>，他曾在美國、加拿大的聽障匹克球錦標賽拿下獎牌。</p>

      <p>依 TMLP 官方賽事頁，年終積分邀請賽訂於 <strong>12 月 12 日</strong>，地點為新北淡水的 <a href="/courts/court-53" class="text-primary-600 hover:underline">Triple Ace & P.DANG 匹克球館</a>，依全年積分邀請選手。完整賽程見 <a href="/tournaments" class="text-primary-600 hover:underline">賽事總覽</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://sports.ltn.com.tw/news/breakingnews/5610711" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">自由體育</a>、<a href="https://www.tmlp.com.tw/events/taipei-season-invitational-2026" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">TMLP 官網</a></p>
    `,
    date: '2026-10-18',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', 'TMLP', '積分賽', '2026']
  },
  {
    id: 'tw-202610-mailiao-park-courts',
    title: '麥寮城鄉運動公園翻新啟用：雲林首座專用匹克球場',
    summary: '雲林麥寮鄉公所自籌約 3,000 萬元翻修啟用 30 年的城鄉運動公園，新建 2 座網球場與匹克球場，媒體稱為雲林首座專用匹克球場，10 月 17 日舉辦啟用活動並有匹克球賽。',
    content: `
      <p>雲林縣<strong>麥寮鄉公所</strong>自籌約 <strong>3,000 萬元</strong>，翻修啟用已 30 年的城鄉運動公園，工程自 2026 年 1 月動工，新建 2 座網球場與匹克球場，媒體稱為雲林首座專用匹克球場。</p>

      <p>公所 10 月 17 日舉辦「城鄉運動公園啟用暨畜牧產業展」，現場有匹克球與網球賽事。匹克球場面數來源未寫明。</p>

      <p>面數與開放方式確認後，本站會收進 <a href="/courts/yunlin" class="text-primary-600 hover:underline">雲林球場頁</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.mlvillage.gov.tw/achievement/Details.aspx?Parser=99%2C5%2C32%2C%2C%2C%2C118" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">麥寮鄉公所</a>、<a href="https://udn.com/news/story/7326/9288072" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網（動工報導）</a></p>
    `,
    date: '2026-10-17',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts/yunlin',
    tags: ['Taiwan', '雲林', '新球場', '2026']
  },
  {
    id: 'tw-202610-taipei-court-expansion',
    title: '北市新生館已設 5 面匹克球場，市府評估河濱、橋下再增場',
    summary: '台北市長蔣萬安 10 月 16 日出席星動盃明星匹克球公益賽記者會時表示，7 月啟用的新生公園新生館已設 5 面匹克球場（室內 2、室外 3），市府將評估在河濱與橋下空間增設球場，並從校園培養選手。',
    content: `
      <p>台北市長蔣萬安 10 月 16 日出席「星動盃明星匹克球公益賽」的宣傳活動時表示，7 月啟用的<strong>新生公園新生館</strong>已設 <strong>5 面匹克球場</strong>（室內 2 面、室外 3 面）。</p>

      <p>市府將評估在<strong>河濱與橋下空間</strong>增設球場，也希望從校園開始培養選手。這次的星動盃從新北移師台北，<strong>12 月 6 日</strong>在臺北市體育館舉行，善款用於照顧弱勢兒少。</p>

      <p>台北現有場地見 <a href="/courts/taipei" class="text-primary-600 hover:underline">台北球場頁</a>；星動盃詳情見 <a href="/tournaments" class="text-primary-600 hover:underline">賽事總覽</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://sports.ltn.com.tw/news/breakingnews/5608624" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">自由體育</a>、<a href="https://news.ltn.com.tw/news/life/breakingnews/5609490" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">自由時報</a></p>
    `,
    date: '2026-10-16',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=1974&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts/taipei',
    tags: ['Taiwan', '台北', '政策', '2026']
  },
  {
    id: 'tw-202610-taichung-open-kickoff',
    title: '台中國際匹克球公開賽開幕：16 國逾千名選手同場',
    summary: '2026 台中國際匹克球公開賽 10 月 14 日在台中國際網球中心開幕，開幕報導稱 16 國、逾千名選手參賽，涵蓋美、加、日、韓、新加坡、荷蘭與東南亞各國，另有約 100 名台中在地選手。',
    content: `
      <p><strong>2026 台中國際匹克球公開賽</strong> 10 月 14 日在<strong>台中國際網球中心</strong>開幕，副市長鄭照新代表市長出席。開幕報導稱共有 <strong>16 國、逾千名選手</strong>參賽，國家包括美國、加拿大、日本、韓國、新加坡、荷蘭、菲律賓、印尼、馬來西亞等，另有約 100 名台中在地選手。</p>

      <p>賽事獲運動部「台灣品牌國際賽事計畫」補助，四天賽程涵蓋團體賽、單打、雙打與混雙，開幕日團體賽採美國匹克球小聯盟（MiLP）賽制。全程於中華民國匹克球協會 YouTube 頻道轉播，報導點名的選手包括新加坡長青組的 Pini Lee 與台灣的王亭文。</p>

      <p>賽前預估為 10 國約 1,300 人，開幕報導的數字與此不同；各組完整成績以主辦單位公告為準。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.nownews.com/news/6883451" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">NOWnews</a>、<a href="https://taiwanpost.net/2026/life/176099" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">臺灣郵報</a></p>
    `,
    date: '2026-10-14',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '國際賽', '台中', '2026']
  },
  {
    id: 'tw-202610-aepl-station3',
    title: '雲豹三站三冠！15 歲邱子恩拿下 AEPL 宜蘭站冠軍點',
    summary: 'AEPL 第 3 站宜蘭站 10 月 4 日落幕，桃園永豐雲豹冠軍戰 1:2 落後再逆轉台南旭日雷霆，Dreambreaker 由 15 歲邱子恩拿下冠軍點，完成台中、高雄、宜蘭三站三冠。本站創下開季以來最多觀戰人潮。',
    content: `
      <p><strong>AEPL 亞洲菁英匹克球聯盟</strong>創始賽季第 3 站於 10 月 3、4 日在<strong>宜蘭運動公園</strong>舉行，冠軍戰再度是<strong>桃園永豐雲豹</strong>對<strong>台南旭日雷霆</strong>——台中站冠軍戰的重演。</p>

      <p>雲豹拿下首回合後連丟兩回合，1:2 落後再追平，比數 21:18、13:21、18:21、21:19、21:19。第 5 回合 Dreambreaker 一度 14:18 落後，<strong>林洸賢</strong>連拿 4 分追成 18:18，此站決勝回合獨得 10 分；最後的冠軍點，由第一次代表球隊出賽的 <strong>15 歲邱子恩</strong>拿下。</p>

      <p>邱子恩賽後說：「我想說隊友已經很辛苦了，不拿下不行！」雷霆隊長<strong>蔡萱</strong>則認為差距在縮小：「前次冠軍賽交手，我們單打都處於落後，這次是領先的。」季軍戰由新竹 YANKEY ACE 以 21:16、21:10、21:12 直落三擊敗台北 Ahhh。</p>

      <p>三站打完，冠軍全是雲豹，而且三場冠軍戰都是 3:2、都打到第 5 回合——沒有一場贏得輕鬆。旭日雷霆兩亞一季、YANKEY ACE 一亞一季，是頒獎台常客。第 4 站將於 <strong>10 月 17、18 日在新竹</strong>登場。</p>

      <p>三站完整比分與各隊戰績，見本站 <a href="/aepl" class="text-primary-600 hover:underline">AEPL 職業聯賽專區</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://udn.com/news/story/7005/9795674" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a>、<a href="https://news.nextapple.com/sports/20261004/477FE3E0D6DF9C7F48659657271E8272" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">壹蘋新聞網</a></p>
    `,
    date: '2026-10-04',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/aepl',
    tags: ['Taiwan', 'AEPL', '職業聯賽', '戰報', '2026']
  },
  {
    id: 'tw-202609-taichung-international-open',
    title: '台中國際匹克球公開賽 10/14 登場：10 國 1,300 人搶美國小聯盟外卡',
    summary: '2026 台中國際匹克球公開賽 10 月 14 至 17 日在台中國際網球中心舉行，預計 10 國約 1,300 名選手參賽、總獎金 43,500 美元。開幕日團體賽採美國匹克球小聯盟（MiLP）賽制，各組冠軍取得 2027 年美國小聯盟賽外卡。',
    content: `
      <p>由台中市政府運動局、中華民國匹克球協會與台中市匹克球協會合辦的<strong>2026 台中國際匹克球公開賽</strong>，將於 <strong>10 月 14 至 17 日</strong>在<strong>台中國際網球中心</strong>舉行。賽事獲運動部「台灣品牌國際賽事計畫」補助，預計吸引 <strong>10 個國家、約 1,300 名選手</strong>，總獎金 <strong>43,500 美元</strong>。</p>

      <p>四天賽程涵蓋團體賽、單打、雙打與混雙。最特別的是 10 月 14 日的團體賽導入<strong>美國匹克球小聯盟（MiLP）賽制</strong>，各組冠軍可取得 <strong>2027 年美國小聯盟賽</strong>外卡——對台灣業餘球友來說，這是少數能從國內直通美國賽事的管道。</p>

      <p>賽期同步舉辦「亞洲匹克球運動產業趨勢論壇」與運動派對，玖壹壹成員洋蔥也出席宣傳。報名已於 9 月 26 日截止。</p>

      <p>完整賽事列表見本站 <a href="/tournaments" class="text-primary-600 hover:underline">2026 賽事總覽</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://udn.com/news/story/7241/9765281" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a>、<a href="https://newtalk.tw/news/view/2026-09-19/1060745" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Newtalk</a></p>
    `,
    date: '2026-09-19',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '國際賽', '台中', 'MiLP', '2026']
  },
  {
    id: 'tw-202609-shinkong-cup-registration',
    title: '新光認真盃匹克球公開賽開放報名：依 DUPR 分新手／初階／中階組',
    summary: '新光人壽首屆主辦的「新光認真盃匹克球公開賽」11 月 14、15 日在國立臺北教育大學舉行，依 DUPR 分級設新手、初階、中階三組，各組皆有男雙、女雙、混雙，預計 216 人參賽，報名至 10 月 18 日。',
    content: `
      <p><strong>2026 新光認真盃匹克球公開賽</strong>由新光人壽首度主辦，<strong>11 月 14、15 日</strong>在<strong>國立臺北教育大學</strong>開打，報名即日起至 <strong>10 月 18 日</strong>。</p>

      <p>這場賽事對一般球友特別友善：依 <strong>DUPR 分級</strong>設<strong>新手組、初階組、中階組</strong>，每個級別都有男雙、女雙、混雙，預計招募約 216 位選手、108 組雙打——不用是高手也找得到自己的舞台。</p>

      <p>還不確定自己是哪個級別？可以先看本站的 <a href="/ratings" class="text-primary-600 hover:underline">DUPR 評級指南</a>；完整賽事列表見 <a href="/tournaments" class="text-primary-600 hover:underline">2026 賽事總覽</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://sports.ltn.com.tw/news/breakingnews/5591005" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">自由體育</a>、<a href="https://udn.com/news/story/7003/9786106" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a>｜報名：<a href="https://bao-ming.com/eb/content/7211" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">官方報名頁</a></p>
    `,
    date: '2026-09-30',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', '公開賽', '台北', 'DUPR', '2026']
  },
  {
    id: 'tw-202609-aepl-station2',
    title: 'AEPL 高雄站：林洸賢 Dreambreaker 獨得 8 分，雲豹逆轉二連霸',
    summary: 'AEPL 第 2 站高雄駁二特區 9 月 20 日落幕，桃園永豐雲豹冠軍戰 1:2 落後新竹 YANKEY ACE，靠林洸賢在 Dreambreaker 獨得 8 分逆轉封王，連拿兩站冠軍。',
    content: `
      <p><strong>AEPL</strong> 創始賽季第 2 站於 9 月 19、20 日在<strong>高雄駁二特區</strong>舉行。冠軍戰<strong>桃園永豐雲豹</strong>對上首站 4 強的<strong>新竹 YANKEY ACE</strong>，比數 21:11、10:21、13:21、21:12、21:12——雲豹 1:2 落後，追平後進入第 5 回合 Dreambreaker。</p>

      <p>決勝回合由 <strong>林洸賢</strong>主宰：首度上場就打出 4:0，第二輪再拿 3 分把比數推到 15:5，全場獨得 8 分逆轉封王。林洸賢也是季前暖身賽男單冠軍。</p>

      <p>4 強戰雲豹以 21:15、18:21、21:19、21:15 擊敗首站對手台南旭日雷霆，YANKEY ACE 則 21:16、21:18、21:13 直落三擊敗新北蘆沐；季軍由旭日雷霆拿下。</p>

      <p>各站比分與六隊戰績，見本站 <a href="/aepl" class="text-primary-600 hover:underline">AEPL 職業聯賽專區</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://tw.sports.yahoo.com/news/aepl-%E6%9E%97%E6%B4%B8%E8%B3%A2-dreambreaker-%E5%BC%B7%E5%8B%A2%E6%BC%94%E5%87%BA-%E6%A1%83%E5%9C%92%E6%B0%B8%E8%B1%90%E9%9B%B2%E8%B1%B9%E9%AB%98%E9%9B%84%E7%AB%99%E5%86%8D%E6%BC%94%E9%80%86%E8%BD%89%E7%A7%80%E5%A5%AA%E5%86%A0-013319158.html" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Yahoo 運動</a></p>
    `,
    date: '2026-09-20',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/aepl',
    tags: ['Taiwan', 'AEPL', '職業聯賽', '戰報', '2026']
  },
  // ===== 2026 Q3 最新消息 =====
  {
    id: 'tw-202609-aepl-station2-preview',
    title: 'AEPL 第 2 站 9/19 高雄駁二開打，地主富瑞特科技迎主場戰',
    summary: 'AEPL 創始賽季第 2 站 9 月 19、20 日移師高雄駁二特區。六隊分為兩組：A 組台北 Ahhh、新北蘆沐、桃園永豐雲豹；B 組新竹 YANKEY ACE、台南旭日雷霆、高雄富瑞特科技——這站是富瑞特的主場。',
    content: `
      <p><strong>AEPL 亞洲菁英匹克球聯盟</strong>創始賽季第 2 站將於 <strong>9 月 19、20 日在高雄駁二特區</strong>登場。首站在台中火車站空中廊道搭台，第 2 站選在駁二，延續「把職業賽帶到人流最密集的城市場域」的策略。</p>

      <p>值得留意的是<strong>分組</strong>。創始賽季六隊分為兩組：</p>
      <ul>
        <li><strong>A 組</strong>：台北 Ahhh、新北蘆沐、桃園永豐雲豹</li>
        <li><strong>B 組</strong>：新竹 YANKEY ACE、台南旭日雷霆、高雄富瑞特科技</li>
      </ul>

      <p>也就是說，<strong>高雄站是富瑞特科技的主場</strong>。首站台中，冠軍雲豹與亞軍旭日雷霆分屬不同組，兩隊在冠軍戰纏鬥到第 5 回合 Dreambreaker 才分勝負；富瑞特首站未能突破，這次回到高雄能否借主場氣勢翻身，是本站最大的看點。</p>

      <p>創始賽季自 8 月延續至 11 月、全台共 8 站，年終另有總冠軍賽，總獎金 100 萬元，賽事大使由藝人林志穎擔任。</p>

      <p>六隊完整戰力卡（含分組標示）、賽制解析與首站戰報，見本站 <a href="/aepl" class="text-primary-600 hover:underline">AEPL 職業聯賽專區</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://newtalk.tw/news/view/2026-08-30/1056680" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Newtalk 首站戰報</a>、<a href="https://udn.com/news/story/7005/9696640" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合報 開季報導</a></p>
    `,
    date: '2026-09-08',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/aepl',
    tags: ['Taiwan', 'AEPL', '職業聯賽', '高雄', '2026']
  },
  {
    id: 'tw-202609-tmlp-newtaipei-registration',
    title: 'TMLP 新北站開放報名：10/17-18 林口高中，年度倒數第二站',
    summary: 'TMLP 台灣匹克球積分巡迴賽新北站 10 月 17、18 日於新北市林口高中舉行，官網已開放報名。全年六站中這是最後一站開放一般報名——年終台北站採積分邀請制。',
    content: `
      <p><strong>TMLP 台灣匹克球積分巡迴賽</strong>新北站已開放報名，賽事於 <strong>10 月 17、18 日</strong>在<strong>新北市林口高中</strong>（新北市林口區東勢里仁愛路二段173號）舉行，賽制為男子雙打／女子雙打／混合雙打，成績計入 TMLP 年度積分。</p>

      <p>對想累積積分的球友來說，這站的時間點很關鍵：<strong>2026 賽季全年六站，新北站是最後一站開放一般報名</strong>。年終的台北站（11 月 22 日）採<strong>積分邀請制</strong>，也就是要靠前面幾站的積分才拿得到門票。</p>

      <p>已完賽的四站分別是高雄站（4/11-12，鼓山高中）、嘉義站（5/30-31，嘉義市國民運動中心）、苗栗站（6/27-28，竹南運動公園）與新竹站（8/15-16，湖口王爺壟運動公園）。本站已補齊全六站資料。</p>

      <p><a href="/tournaments" class="text-primary-600 hover:underline">2026 賽事總覽</a>可查全年賽程與報名狀態。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.tmlp.com.tw/events" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">TMLP 官方賽事頁</a></p>
    `,
    date: '2026-09-07',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', 'TMLP', '積分巡迴賽', '報名', '2026']
  },
  {
    id: 'tw-202608-aepl-station1',
    title: '雲豹封王！AEPL 首站 Dreambreaker 21:18 驚險摘冠',
    summary: 'AEPL 創始賽季首站台中站落幕：桃園永豐雲豹與台南旭日雷霆冠軍戰前 4 回合戰成 2:2，第 5 回合 Dreambreaker 雲豹以 21:18 過關、總回合數 3:2 封王。神祕第六隊「新竹 YANKEY ACE」首度亮相即闖進 4 強。',
    content: `
      <p>台灣職業匹克球的第一座分站冠軍出爐。<strong>AEPL 創始賽季首站</strong>於 8 月 29、30 日在台中火車站空中廊道舉行，冠軍戰由<strong>桃園永豐雲豹</strong>對決<strong>台南旭日雷霆</strong>——前 4 回合雙方各取 2 勝，進入第 5 回合 <strong>Dreambreaker 單點決勝</strong>，雲豹以 <strong>21:18</strong> 過關，總回合數 3:2 收下首站冠軍。</p>

      <p>4 強戰同樣精彩：雲豹 3:2 力退首度亮相的<strong>新竹 YANKEY ACE</strong>——這支開季前隊名成謎的第六隊，第一戰就把最終冠軍逼到第 5 回合；旭日雷霆則直落三擊敗<strong>新北蘆沐</strong>。</p>

      <p>雲豹隊長<strong>鍾振煒</strong>賽後說：「沒有想過第 1 站就可以打到最後，整體賽事的氛圍很棒，現場都是熟悉的加油聲。」雷霆隊長<strong>蔡萱</strong>也認為「整體氛圍感覺比預期還要更好，打起來很順」。在車站搭台比賽的實驗，第一站就繳出了人氣答卷。</p>

      <p>賽季第 2 站將於 <strong>9 月 19、20 日在高雄駁二特區</strong>登場。完整戰報、六隊戰力卡與賽制解析，見本站 <a href="/aepl" class="text-primary-600 hover:underline">AEPL 職業聯賽專區</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://newtalk.tw/news/view/2026-08-30/1056680" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Newtalk 戰報</a></p>
    `,
    date: '2026-08-30',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/aepl',
    tags: ['Taiwan', 'AEPL', '職業聯賽', '戰報', '2026']
  },
  {
    id: 'int-202608-mlp-champion',
    title: 'New Jersey 5s 中央公園封王！Staksrud 獲決賽 MVP',
    summary: 'MLP 2026 總決賽於紐約中央公園 CityPickle 球場落幕，New Jersey 5s 以 2:0 橫掃 St. Louis Shock 奪下隊史首冠——兩場皆戰至 Dreambreaker（22:20、21:9）。Federico Staksrud 獲決賽 MVP。',
    content: `
      <p>職業匹克球史上第一座在<strong>紐約中央公園</strong>誕生的年度冠軍，屬於 <strong>New Jersey 5s</strong>。MLP 2026 總決賽 8 月 28 至 30 日在 Wollman Rink 的 CityPickle 球場舉行，例行賽頭號種子 5s 以 <strong>2:0</strong> 系列賽橫掃 <strong>St. Louis Shock</strong>，拿下隊史首座 MLP 冠軍。</p>

      <p>兩場決賽都比比分更緊繃：雙打對戰各自 1:1 平手後，兩場皆進入 <strong>Dreambreaker 決勝</strong>——首日 5s 以 22:20 驚險過關，次日則以 21:9 收尾封王。<strong>Federico Staksrud</strong> 整個週末表現關鍵，獲選決賽 MVP（他的完整選手檔案見<a href="/players/federico-staksrud" class="text-primary-600 hover:underline">本站選手資料庫</a>）。</p>

      <p>這也為 MLP「5 至 8 月密集賽季＋三週季後賽」的新賽制畫下句點：從達拉斯首輪、Newport Beach 八強到中央公園決賽，聯盟成功把年度高潮推進世界級地標。接下來的焦點是 10 月 30 日至 11 月 1 日在達拉斯登場的國家對抗賽 <strong>Nations Cup</strong>。</p>

      <p>值得一提的是：台灣 AEPL 首站冠軍戰同週末也以 Dreambreaker 決勝——太平洋兩岸的職業匹克球，正在用同一種最刺激的方式收尾。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://pickleball.com/news/new-jersey-wins-the-2026-mlp-championship-time-for-post-season-awards" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">pickleball.com</a>、<a href="https://www.thedinkpickleball.com/the-new-jersey-fives-take-home-the-2026-mlp-championship/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">The Dink</a>、Major League Pickleball</p>
    `,
    date: '2026-08-31',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1502904550040-7534597429ae?q=80&w=2069&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/news/int-202608-mlp-champion',
    tags: ['International', 'MLP', '2026']
  },
  {
    id: 'tw-202608-aepl-kickoff',
    title: '職業元年正式啟動！AEPL 今日台中開打，6 支企業隊到齊',
    summary: '台灣第一個匹克球職業聯賽 AEPL 亞洲菁英匹克球聯盟創始賽季，8 月 29、30 日在台中火車站空中廊道開幕。6 支企業隊到齊，最新成軍的台南旭日雷霆由尚騰汽車集團與寶嘉聯合共同成立，隊長蔡萱是打了 20 多年網球的轉項選手。',
    content: `
      <p>台灣匹克球的「職業元年」正式啟動。<strong>AEPL 亞洲菁英匹克球聯盟</strong>創始賽季於 <strong>8 月 29、30 日在台中火車站空中廊道</strong>開幕——把職業賽事辦在車站而非體育館，明白宣示要把這項運動帶到一般民眾眼前。</p>

      <p>創始賽季確定 <strong>6 支企業隊</strong>參戰，橫跨汽車、能源、科技產業。最新成軍的<strong>台南旭日雷霆</strong>由尚騰汽車集團與寶嘉聯合共同成立，是第一支繳交申請書的球隊，集團執行長<strong>吳睿弘</strong>親自擔任領隊：「除了拚成績，更希望把匹克球推廣到每個角落」，並看好這項運動「5 年後一定會非常興盛」。隊長<strong>蔡萱</strong>則是從小學三年級打網球、超過 20 年底子的轉項選手。</p>

      <p>賽季 8 月至 11 月進行，朝<strong>全台 8 個分站</strong>推進（雙北、桃園、新竹、宜蘭、台中、台南、高雄），11 月總決賽，總獎金新台幣 <strong>100 萬元</strong>，藝人<strong>林志穎</strong>擔任賽事大使。</p>

      <p>對台灣選手而言，這代表不必再為了維持比賽節奏而持續自費出國。26 歲的職業選手鍾振煒說得直接：過去每月得參加 2 至 3 站國外賽事、「每一站成本至少要 3 萬起跳」，如今「終於不用一直飛到國外參賽了」。</p>

      <p>想完整理解這波職業化的來龍去脈——6 支企業隊背後的產業版圖、選手經濟學、以及 2027 年東南亞、2028 年亞洲巡迴的時程，可讀本站深度專欄：<a href="/articles/taiwan-pro-pickleball-2026" class="text-primary-600 hover:underline">台灣匹克球「職業元年」全解析：AEPL 開打，然後呢？</a></p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.cna.com.tw/news/aspt/202608170172.aspx" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中央社</a>、<a href="https://newtalk.tw/news/view/2026-08-25/1055638" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Newtalk</a>、聯合新聞網、自由體育</p>
    `,
    date: '2026-08-29',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/articles/taiwan-pro-pickleball-2026',
    tags: ['Taiwan', 'AEPL', '職業聯賽', '2026']
  },
  {
    id: 'tw-202608-august-wave',
    title: '8 月台灣賽事全面開打！金碧盃三峽登場、AEPL 職業聯盟月底開季',
    summary: '新北金碧盃、TMLP 新竹站、噶瑪蘭盃 8 月中接力登場。AEPL 亞洲菁英匹克球聯盟創始賽季將於 8 月 29、30 日在台中火車站空中廊道開幕（全台 8 站、總獎金百萬），尚騰汽車攜手寶嘉聯合加入創始球團，下半年還有 TCI APP ASIA TOUR 亞太巡迴賽 11 月落腳台北。',
    content: `
      <p>台灣匹克球 8 月進入賽事高峰。全國賽事接力登場：<strong>新北金碧盃</strong>（8/14-16，三峽國民運動中心）、<strong>TMLP 積分巡迴賽新竹站</strong>（8/15-16，竹科實驗高中）、宜蘭<strong>噶瑪蘭盃</strong>同週末開打，月底還有<strong>新竹縣長盃</strong>（8/29-30，竹北國民運動中心）。</p>

      <p>更受矚目的是<strong>AEPL 亞洲菁英匹克球聯盟</strong>創始賽季即將開季——賽季 8 到 11 月規劃全台 8 站分站賽加年終總決賽、總獎金新台幣 100 萬元。聯盟商業能量持續擴大：8 月 11 日<strong>尚騰汽車集團攜手寶嘉聯合（Peugeot 總代理）宣布加入創始球團</strong>，台灣匹克球職業化再添指標性企業支持。</p>

      <p>下半年重頭戲已排上日程：依總會最新行事曆，<strong>TCI APP ASIA TOUR 亞太巡迴賽</strong>將於 11 月 12-15 日在臺北和平籃球館舉行，台灣選手可在主場爭取國際積分；9 月起還有南華盃青銀共融全國聯賽（9/12-11/15）、10 月全國社區運動聯賽分區預賽（總決賽 11/7-8 宜蘭大學）、11 月大專校院錦標賽（樹德科大）。完整賽程見<a href="/tournaments" class="text-primary-600 hover:underline">2026 賽事總覽</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.ctpf.org.tw/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中華民國匹克球總會行事曆</a>、聯合新聞網、車主充電站</p>
    `,
    date: '2026-08-14',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/tournaments',
    tags: ['Taiwan', 'AEPL', 'Tournament', '2026']
  },
  {
    id: 'int-202608-mlp-playoffs',
    title: 'MLP 季後賽開打！4 強決戰紐約中央公園',
    summary: 'Major League Pickleball 2026 三週季後賽已完成達拉斯（8/7-9）與 Newport Beach（8/14-16）兩輪，New Jersey 5s、St. Louis Shock、Brooklyn 與 Dallas Flash 四強晉級，將於 8 月 28-30 日在紐約中央公園 Wollman Rink 的 CityPickle 球場爭冠。',
    content: `
      <p>Major League Pickleball（MLP）2026 賽季進入最高潮。擴大為三週的季後賽首輪 8 月 7 至 9 日在<strong>達拉斯</strong>開打，第二輪 8 月 14 至 16 日移師加州<strong>Newport Beach</strong>（Tennis and Pickleball Club @ NB）進行八強戰，戰況激烈——第 6 種子<strong>Dallas Flash</strong> 以 2:1 擊退第 3 種子 LA Mad Drops、第 5 種子<strong>Brooklyn Pickleball Team</strong> 同樣以 2:1 淘汰衛冕軍 Columbus Sliders，頭號種子<strong>New Jersey 5s</strong> 與第 2 種子<strong>St. Louis Shock</strong> 則雙雙以 2:0 過關。</p>

      <p>四強將於 8 月 28 至 30 日在紐約<strong>中央公園 Wollman Rink 的 CityPickle 球場</strong>進行準決賽與總決賽（皆採三戰兩勝制），職業匹克球年度冠軍首度在這個世界級地標誕生。</p>

      <p>本季 MLP 全部賽事集中在 5 至 8 月進行，5 月下旬於達拉斯開季，7 月中旬完成季中錦標賽（大急流城，20 隊全員參戰＋4 支國際特別隊）。聯盟並宣布 2026 年擴編新軍<strong>棕櫚灘皇家（Palm Beach Royals）</strong>，由 Hyperspace Ventures 以聯盟史上最高估值入主；10 月 30 日至 11 月 1 日還有國家對抗賽 <strong>Nations Cup</strong> 在達拉斯登場。</p>

      <p>在 Apollo Sports Capital 注資 2.25 億美元、Pickleball Inc. 整合 PPA Tour 與 MLP 之後，職業匹克球的版圖與商業能量持續擴張——中央公園決賽正是這波升級最具象徵性的一步。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://majorleaguepickleball.co/news-updates/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Major League Pickleball</a>、Forbes、pickleball.com</p>
    `,
    date: '2026-08-15',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1502904550040-7534597429ae?q=80&w=2069&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/news/int-202608-mlp-playoffs',
    tags: ['International', 'MLP', '2026']
  },
  {
    id: 'courts-202607-boom',
    title: '2026 上半年球場大爆發！本站收錄突破 125 座，雲嘉基隆全上線',
    summary: '從台北花博 MAJI 粉紅球場、雲林首座專用館 PK Park、三重 PGC 無人化自助場到高雄楠仔坑運動中心，2026 上半年全台匹克球場遍地開花。本站球場地圖收錄數達 129 座、17 縣市全覆蓋。',
    content: `
      <p>2026 上半年台灣匹克球場地呈現爆發式成長。本站球場地圖大規模擴充至 129 座、17 縣市全覆蓋：雲林迎來首座專用館 <strong>PK Park</strong>（虎尾，4 面標準場）、基隆、嘉義縣、新竹市也收錄首批場地。台北亮點包括<strong>花博 MAJI 匹克庭園</strong>（全台唯一粉紅色球場、澳網大滿貫級地板，2/27 開幕）、<strong>PicklePickle 匹克匹克</strong>（內湖 24 小時無人智慧場館）、<strong>淡水國民運動中心</strong>（整修後 8 面羽匹共用場）、<strong>新店國民運動中心</strong>（5 月起開放租用）、<strong>高雄楠仔坑運動中心</strong>（6 月試營運）、新竹寶山 <strong>PPClub 酸黃瓜</strong>與彰化 <strong>OH9 黑狗兄綜合球館</strong>（7 月試營運）。無人化自助場館成為新趨勢：三重 <strong>PGC 匹克幫俱樂部</strong>（重新路五段，2 面 USAP 標準場）於 4 月開幕，從預約、付款到掃碼進場、燈控全程自動化，是全台指標性的無人科技示範場。</p>

      <p>上半年的發展呈現三大趨勢：一是<strong>民營室內專用館爆發</strong>，從雙北延伸到新竹、彰化，「24 小時無人智慧場館」成為新商業模式；二是<strong>公部門大量將既有設施轉為匹克球共用</strong>，運動中心與河濱羽球場紛紛劃線開放（景美河濱 2 號球場 3/16 起改為羽匹共用）；三是場地走向<strong>高規格化與社交化</strong>，大滿貫級地板、DUPR 積分據點、會員制俱樂部陸續出現。</p>

      <p>下半年還有更多大型場館待開：信義區<strong>台北匹克球俱樂部 TPC</strong>（9 面室內專業場、千坪空間）預計 Q4 開幕，宜蘭運動公園也將增建至少 6 面的風雨多元球場（預計 2026 年底完工）。用<a href="/courts" class="text-primary-600 hover:underline">球場地圖</a>的 GPS 定位，找到離你最近的球場吧！</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：各場館官方公告、<a href="https://freeshiuan.com/pickleball-court-taiwan/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">freeshiuan 球場全攻略</a>、自由時報</p>
    `,
    date: '2026-07-14',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts',
    tags: ['Courts', 'Taiwan', '2026']
  },
  {
    id: 'int-202607-mlp-midseason',
    title: 'MLP 季中錦標賽登場！20 隊全員到齊再加 4 支國際隊',
    summary: 'Major League Pickleball 2026 季中錦標賽於 7 月 8 日至 12 日在美國密西根州大急流城舉行，20 支 MLP 隊伍全數參戰，並首度加入澳洲、加拿大、歐洲與大學明星共 4 支特別隊伍。',
    content: `
      <p>Major League Pickleball（MLP）2026 Edward Jones 季中錦標賽於 7 月 8 日至 12 日在美國密西根州大急流城（Grand Rapids）舉行。全部 20 支 MLP 隊伍到齊，另加入澳洲隊、加拿大隊、歐洲隊與大學明星隊共 4 支特別隊伍，以雙敗淘汰制爭奪積分、獎金與下半季氣勢。</p>

      <p>同期間，MLP 2026 年第二個交易窗口（3 月 2 日開啟）於 7 月 12 日關閉，季中錦標賽前後的球員異動成為聯盟焦點。</p>

      <p>這也是 Apollo Sports Capital 注資 2.25 億美元、Pickleball Inc. 成為 PPA Tour 與 MLP 新母公司後，MLP 的首個大型指標賽事，職業匹克球的商業能量持續升溫。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://majorleaguepickleball.co/news-updates/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Major League Pickleball</a></p>
    `,
    date: '2026-07-08',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'Major League Pickleball',
    link: 'https://majorleaguepickleball.co/news-updates/',
    tags: ['MLP', 'International', '2026']
  },
  {
    id: 'int-202607-ppa-asia-tokyo',
    title: 'PPA Asia 東京公開賽落幕！10 月香港大滿貫獎金破百萬美元',
    summary: 'PPA Tour Asia 500 等級的 Sansan 東京公開賽於 7 月 1 至 4 日舉行，日本好手島袋 Tama 與 Sahra Dennehy 各奪雙金。賽季壓軸香港大滿貫（10/19-25）總獎金最高達 110 萬美元，將是亞洲史上最大職業匹克球賽事。',
    content: `
      <p>PPA Tour Asia 500 等級的「Sansan Tokyo Open」於 7 月 1 至 4 日在東京立川立飛競技場（Arena Tachikawa Tachihi）舉行，是 PPA 亞洲巡迴賽 2026 年賽季（全年 10 站、橫跨 7 個市場）的日本站。</p>

      <p>日本好手島袋 Tama（Tama Shimabukuro）與 Sahra Dennehy 各自奪下雙金成為最大贏家；男雙由船水雄太／島袋 Tama 組合以 11-3、11-8 擊敗吉田優太／黑澤陸斗奪冠，男單則由香港選手 Hong Kit Wong 未失一局封王。</p>

      <p>PPA Tour Asia 2026 賽季首度與美國 Carvana PPA Tour 積分系統整合，選手積分可計入世界排名。賽季壓軸為 10 月 19 至 25 日的香港大滿貫（Hong Kong Slam），總獎金最高達 110 萬美元，將是亞洲史上最大的職業匹克球賽事，也是台灣選手爭取世界排名積分的絕佳舞台。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.forbes.com/sites/toddboss/2026/07/06/shimabukuro-and-dennehy-take-double-gold-at-2026-pro-pickleball-association-sansan-tokyo-open/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Forbes</a>、<a href="https://www.ppatour-asia.com/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">PPA Tour Asia</a></p>
    `,
    date: '2026-07-06',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=2070&auto=format&fit=crop',
    source: 'PPA Tour Asia',
    link: 'https://www.ppatour-asia.com/',
    tags: ['PPA', 'Asia', 'Tournament', '2026']
  },
  {
    id: 'tw-202607-changhua-mayor-cup',
    title: '彰化市長盃匹克球開打：8 歲童與 78 歲阿公同場尬球',
    summary: '彰化市公所主辦的市長盃匹克球錦標賽於 7 月 4 日在寶廍籃球場開打，48 隊、96 名隊職員參賽。最年長選手 78 歲、最年幼 8 歲，展現匹克球全齡運動特性。',
    content: `
      <p>彰化市公所主辦、彰化市體育會匹克球委員會承辦的「市長盃匹克球錦標賽」於 7 月 4 日在寶廍籃球場開打，共 48 支隊伍、96 名隊職員參賽，進行 96 場賽事、角逐 36 面獎牌。</p>

      <p>本屆賽事限球齡半年以內的新手參加，最年長選手為 78 歲的陳美賢、最年幼為 8 歲的楊士逸，充分展現匹克球「全齡運動」的特性。彰化市長林世賢表示，匹克球是結合網球、羽球和桌球的新興混合運動，易於上手且運動傷害較少。</p>

      <p>這類基層縣市賽事的興起，反映匹克球熱潮正從雙北向全台各縣市擴散。彰化縣目前已有大村室內標準場、秀水公園、延平公園等多處場地，可於<a href="/courts" class="text-primary-600 hover:underline">球場地圖</a>查詢。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://news.ltn.com.tw/news/life/breakingnews/5493944" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">自由時報</a></p>
    `,
    date: '2026-07-04',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: '自由時報',
    link: 'https://news.ltn.com.tw/news/life/breakingnews/5493944',
    tags: ['Taiwan', 'Changhua', 'Tournament', '2026']
  },
  {
    id: 'int-202606-ai-visibility',
    title: '首屆「匹克球 AI 能見度指數」出爐：Selkirk、JOOLA、Paddletek 前三',
    summary: '公關公司 5W 發布首份 Pickleball AI Visibility Index，分析生成式 AI 如何向 4,000 萬美國球友推薦品牌。Selkirk、JOOLA、Paddletek 居前三，Wilson 與 Babolat 反而跌出前 15。',
    content: `
      <p>公關公司 5W 於 6 月發布首份「Pickleball AI Visibility Index 2026」，這是第一份針對生成式 AI 引擎（如 ChatGPT 等）如何向全美約 4,000 萬匹克球人口推薦品牌的研究型排名。</p>

      <p>前十名依 AI 引用份額排序為：Selkirk、JOOLA、Paddletek、Engage、CRBN、Six Zero、ProKennex、Vatic Pro、Gearbox、Diadem。值得注意的是，網球器材巨頭 Wilson 與 Babolat 雖擁有最強的零售通路，卻排在 15 名之外。</p>

      <p>報告指出，AI 引用份額前 10 名的品牌，其非付費流量的電商轉換率平均比第 11 至 25 名高出 47%，顯示 AI 能見度已成為器材品牌的新戰場。想了解各品牌球拍規格，可參考本站<a href="/equipment/paddles" class="text-primary-600 hover:underline">球拍資料庫</a>。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://pickleball.com/news/selkirk-joola-paddletek-top-first-ever-pickleball-ai-visibility-index" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Pickleball.com</a></p>
    `,
    date: '2026-06-09',
    category: 'Equipment',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=2070&auto=format&fit=crop',
    source: 'Pickleball.com',
    link: 'https://pickleball.com/news/selkirk-joola-paddletek-top-first-ever-pickleball-ai-visibility-index',
    tags: ['Gear', 'AI', 'Brands', '2026']
  },
  {
    id: 'tw-202605-aepl',
    title: '台灣匹克球職業化！亞洲菁英聯盟 AEPL 成立，8 月開打',
    summary: '台灣第一個匹克球職業聯賽「亞洲菁英匹克球聯盟」（AEPL）於 5 月 22 日宣布成立，賽季 8 月展開，規劃 6 支球隊、全台 8 站分站賽，11 月總決賽，總獎金新台幣 100 萬元。',
    content: `
      <p>亞洲菁英匹克球股份有限公司於 5 月 22 日召開記者會，宣布成立「亞洲菁英匹克球聯盟」（Asia Elite Pickleball League, AEPL），為台灣第一個匹克球職業聯賽。執行長張智維表示，賽季將於 2026 年 8 月正式展開，初步規劃 6 支球隊，預計在全台舉辦 8 站分站賽事，11 月進行總決賽，聯賽總獎金達新台幣 100 萬元。</p>

      <p>張智維指出，2026 年全台接觸過匹克球的民眾預估將達 120 萬人，許多台灣好手已投入亞洲職業賽事，AEPL 的成立讓台灣選手「不用出國就有舞台」。目前已收到 4、5 間企業的組隊徵詢。台灣選手鍾振煒也表態樂見台灣有自己的職業賽事。</p>

      <p>聯盟規劃 2027 年賽季加入新加坡、馬來西亞、香港與澳門隊伍，2029 年再納入更多亞洲球隊，以台灣為基地逐步打造亞洲職業匹克球版圖。這是繼 2024 年 APG 亞洲匹克球運動會在台中舉辦後，台灣匹克球邁向職業化的最重要里程碑。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.cna.com.tw/news/aspt/202605220167.aspx" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中央社 CNA</a>、<a href="https://udn.com/news/story/7001/9519416" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">聯合新聞網</a></p>
    `,
    date: '2026-05-22',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=1974&auto=format&fit=crop',
    source: '中央社 CNA',
    link: 'https://www.cna.com.tw/news/aspt/202605220167.aspx',
    tags: ['AEPL', 'Professional', 'Taiwan', '2026']
  },
  {
    id: 'int-202605-apollo',
    title: 'Apollo 領投 2.25 億美元！PPA Tour 與 MLP 迎來新母公司',
    summary: 'Apollo Sports Capital 與 Tom Dundon 共同對 Pickleball Inc. 投資 2.25 億美元，後者正式成為 PPA Tour 與 MLP 的母公司，估值達 7.5 億美元，打造全球最大匹克球生態系。',
    content: `
      <p>Apollo（NYSE: APO）旗下運動投資平台 Apollo Sports Capital 與億萬富豪 Tom Dundon 的 Dundon Capital Partners，於 5 月共同對 Pickleball Inc. 進行 2.25 億美元的結構性投資。Pickleball Inc. 正式成為 Carvana PPA Tour 與 Major League Pickleball（MLP）的新母公司，累計融資達 3.15 億美元，公司估值達 7.5 億美元。</p>

      <p>這筆交易打造了目前全球規模最大的單一營運匹克球生態系，整合職業與業餘賽事、科技、零售與場館基礎設施平台；旗下合併業務 2025 年營收超過 1.4 億美元。資金將用於內容、媒體及賽事基礎設施等擴張。</p>

      <p>華爾街資本大舉進場，被視為匹克球從「成長最快運動」邁向「成熟職業運動」的關鍵訊號，也將加速 PPA 於亞洲市場（含 PPA Tour Asia）的布局。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.cnbc.com/2026/05/01/apollo-sports-capital-tom-dundon-pickleball-investment.html" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">CNBC</a>、<a href="https://majorleaguepickleball.co/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">MLP</a></p>
    `,
    date: '2026-05-01',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'CNBC',
    link: 'https://www.cnbc.com/2026/05/01/apollo-sports-capital-tom-dundon-pickleball-investment.html',
    tags: ['PPA', 'MLP', 'Investment', '2026']
  },

  // ===== 2026 上半年 =====
  {
    id: 'tw-202604-growth',
    title: '台灣匹克球 2026 突破 120 萬人！亞洲成長最快運動',
    summary: '根據中華民國匹克球協會 (CTPF) 最新統計，2026 年台灣匹克球人口預估突破 120 萬，較 2024 年 14 萬成長近 9 倍，成為亞洲成長最快的新興運動。',
    content: `
      <p>中華民國匹克球協會 (CTPF) 公布 2026 年度統計：台灣匹克球人口預估突破 120 萬，較 2024 年的 14 萬大幅成長近 9 倍。理事長陳朝鍵表示：「匹克球的低門檻、強社交特性，讓各年齡層都能輕易上手，是運動風潮席捲全台的核心原因。」</p>

      <p>協會同時公布，全台已有 1,400 餘名通過認證的 C 級教練，且每次開班都於數秒內售罄。香港匹克球協會也在 CTPF 的協助下於 2018 年完成首批教練培訓，顯示台灣在亞洲匹克球發展中的樞紐地位。</p>

      <p>展望 2026 年，CTPF 將舉辦超過 10 項全國性賽事，並爭取更多國際積分賽於台灣開打。NBA 球星林書豪的公開推廣，加上《全明星運動會》等節目曝光，讓匹克球成功從小眾運動走入大眾視野。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.gvm.com.tw/article/120290" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">遠見雜誌</a>、中華民國匹克球協會 (CTPF)</p>
    `,
    date: '2026-04-15',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=1974&auto=format&fit=crop',
    source: '中華民國匹克球協會',
    link: 'https://pickleball.org.tw/',
    tags: ['Statistics', '2026', 'Growth']
  },
  {
    id: 'tw-202603-napa',
    title: '2026 NAPA 盃全國錦標賽圓滿落幕',
    summary: '由中華民國匹克球協會主辦的 NAPA 盃於 2 月 28 日至 3 月 1 日舉行，吸引全台頂尖選手參與，北部選手囊括多項冠軍。',
    content: `
      <p>「2026 NAPA 盃全國匹克球錦標賽」於 2 月 28 日至 3 月 1 日圓滿落幕。本屆賽事是 CTPF 2026 年度行事曆中的指標賽事，吸引全台各地頂尖選手同場競技。</p>

      <p>賽事採用最新 DUPR 評級分組制度，讓不同程度的球員都能找到合適對手。公開組競爭尤為激烈，多場決賽延續至搶 11 分的搶七局面，展現選手的極限狀態與心理素質。</p>

      <p>協會表示，2026 年全年將有超過 10 場全國性與區域賽事，包含 4 月的港都盃（高雄）、6 月的中正盃（台北）、8 月的噶瑪蘭盃（宜蘭）等。選手可透過<a href="/tournaments" class="text-primary-600 hover:underline">賽事總覽頁</a>查詢完整行事曆。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：中華民國匹克球協會 (CTPF)</p>
    `,
    date: '2026-03-01',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=2070&auto=format&fit=crop',
    source: '中華民國匹克球協會',
    link: 'https://pickleball.org.tw/',
    tags: ['Tournament', 'National', '2026']
  },
  {
    id: 'tw-202602-taiwan-cup',
    title: '2026 臺灣盃宜蘭開戰！6 組別全國精英齊聚',
    summary: '運動部全民運動署補助的 2026 臺灣盃全國匹克球公開賽於 1 月 30 日至 2 月 1 日在國立宜蘭大學登場，涵蓋國小至教練組共 6 組別。',
    content: `
      <p>由運動部全民運動署補助、中華民國匹克球協會主辦的「2026 臺灣盃全國匹克球公開賽」於 1 月 30 日至 2 月 1 日在國立宜蘭大學體育館盛大登場。這是 2026 年度第一場大型全國賽，也是 CTPF 六大年度賽事之一。</p>

      <p>本次賽事首次將組別細分為國小、國中、高中、大專、教職員與教練公開組等 6 大類別，強化校園匹克球推廣。國小與國中組更首度納入「校隊認證計畫」，未來將串聯高中、大專，打造完整的學生選手培育體系。</p>

      <p>賽事期間同步舉辦「匹克球嘉年華」，提供民眾免費體驗與器材試用，並邀請 PPR 認證教練現場指導。CTPF 表示，希望透過賽事結合推廣的雙軌並進，讓更多家庭一起接觸這項運動。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.ctpf.org.tw/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Chinese Taipei Pickleball Federation</a></p>
    `,
    date: '2026-02-01',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1545809074-59472b3f5ecc?q=80&w=2070&auto=format&fit=crop',
    source: 'CTPF',
    link: 'https://www.ctpf.org.tw/',
    tags: ['Tournament', 'Yilan', '2026']
  },
  {
    id: 'courts-202604-taipei',
    title: '台北 2026 匹克球場新風貌：20+ 場地全面升級',
    summary: '從青年公園免費場到 DOPE 水獺綠洲高端會館，2026 年台北都會區匹克球場地突破 20 處，選擇多元，滿足從初學者到職業選手的所有需求。',
    content: `
      <p>2026 年 4 月最新盤點，大台北地區匹克球場已突破 20 處，形成完整的運動生態圈。<strong>免費戶外場</strong>包含青年公園、天母公園、明德匹克球場、華中河濱公園、至善羽球公園等。其中「新北大都會公園」擁有全台最大 8 面專用戶外場，夜間照明至 22:00。</p>

      <p><strong>高端室內館</strong>方面，新莊 DOPE 水獺綠洲以精品會館定位吸引都會族群；淡水 P.dang 匹克球館擁有 6 面專用場地並定期舉辦 DUPR 認證賽；中和 Pickleday 匹克日俱樂部主打「初學者友善」課程。信義區 Pickle Day 快閃店營運至 2026 年 2 月結束後，協會正洽談長期場地。</p>

      <p>桃園 Social N Pickle 提供 24 小時營業服務，是北台灣唯一夜貓子球員的選擇。宜蘭運動公園 6 面專用戶外場則為東部最佳選擇，適合辦比賽。</p>

      <p>本站已同步更新<a href="/courts" class="text-primary-600 hover:underline">全台球場地圖</a>，支援 GPS 定位找最近球場、篩選室內/戶外/免費場地。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://freeshiuan.com/pickleball-court-taiwan/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">freeshiuan 球場全攻略</a></p>
    `,
    date: '2026-04-10',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop',
    source: 'Picklemaster Taiwan',
    link: '/courts',
    tags: ['Courts', 'Taipei', '2026']
  },
  {
    id: 'int-202604-apg-2026',
    title: '2026 亞洲匹克球運動會 (APG) 舉辦地確認中',
    summary: 'AFP 亞洲匹克球聯合會確認 2026 年將舉辦第三屆 APG，上屆 2024 年於台中國際網球中心舉辦，共吸引 11 國 780 位選手。',
    content: `
      <p>亞洲匹克球聯合會 (Asia Federation of Pickleball, AFP) 已開始籌備 2026 年第三屆亞洲匹克球運動會 (APG)。首屆 APG 2024 年於台中國際網球中心舉辦，共吸引 11 國 780 位選手，為台灣迄今最大型國際匹克球賽事。</p>

      <p>2025 年 APG 於日本舉辦，2026 年地點預計於 10 月前確認。AFP 表示，正積極評估台灣、越南、泰國等地，並將優先考慮場地設施、國際交通便利性等條件。台灣若再度爭取主辦，預計將於台北或高雄舉辦。</p>

      <p>除了 APG，亞洲地區 2026 年重要賽事包含 PPA Asia 1000 系列（越南、泰國）、APUN 亞洲大學錦標賽等，匹克球在亞洲的職業化進程進入關鍵年度。</p>

      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.afpickleball.org/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">AFPickleball</a></p>
    `,
    date: '2026-04-05',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop',
    source: 'AFPickleball',
    link: 'https://www.afpickleball.org/',
    tags: ['APG', 'International', '2026']
  },
  {
    id: 'int-202603-dupr',
    title: 'DUPR 評級成為 2026 全球標準！台灣選手如何取得？',
    summary: '由 MLP 創辦人 Steve Kuhn 推動的 DUPR 動態評級系統，在 2026 年正式成為全球主要賽事報名依據。台灣選手可透過參加 CTPF 認證賽事累積評分。',
    content: `
      <p>2026 年起，<strong>DUPR (Dynamic Universal Pickleball Rating)</strong> 正式成為全球匹克球主要賽事的報名依據，包含 PPA Tour、MLP、APG 等國際賽事皆要求選手提供 DUPR 評分。評分範圍 1.0-8.0，職業選手約 6.0+，業餘中階為 3.5-4.5。</p>

      <p>台灣選手取得 DUPR 評分的管道：(1) 參加 CTPF 認證的全國賽事，賽後由主辦單位上傳成績；(2) 參加 P.dang 等私人球館舉辦的 DUPR 認證賽；(3) 與已有 DUPR 評分的球友進行「Verified Match」。每場比賽結果都會即時影響評分。</p>

      <p>這套系統的優勢在於透明、動態、跨國。未來報名國際賽事無需再經過繁複的資格認證程序，有助於台灣選手與國際接軌。完整介紹可參考<a href="/glossary#dupr" class="text-primary-600 hover:underline">本站術語表的 DUPR 條目</a>。</p>
    `,
    date: '2026-03-15',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?q=80&w=2070&auto=format&fit=crop',
    source: 'DUPR',
    link: 'https://mydupr.com/',
    tags: ['DUPR', 'Rating', '2026']
  },

  // Courts News
  {
    id: 'courts-202509-1',
    title: '全台首座河濱匹克球中心啟用',
    summary: '新北大都會公園將舊籃球場改建為擁有 8 面球場的匹克球中心，於 2025 年 9 月正式啟用，提供市民更優質的運動空間。',
    content: `
      <p>新北市政府高灘地工程管理處宣布，位於新北大都會公園內的「微風匹克球場」已於 2025 年 9 月 19 日正式啟用。這是全台首座利用河濱空間改建的專業匹克球中心，原址為使用率較低的舊籃球場。</p>
      
      <p>這座全新的匹克球中心擁有 8 面標準硬地場地，採用國際賽事等級的壓克力面層，不僅防滑係數符合標準，更能提供良好的球速與彈跳感。場地周邊也增設了休息座椅與夜間照明設備，讓球友們從清晨到夜晚都能盡情享受打球樂趣。</p>

      <p>高灘處處長表示：「匹克球是近年來成長最快的新興運動，適合各年齡層參與。我們希望透過活化河濱空間，提供市民更多元的運動選擇。」未來此場地也計畫舉辦地區性賽事與推廣課程，歡迎市民朋友多加利用。</p>
      
      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://focustaiwan.tw/sports/202509190021" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Focus Taiwan</a></p>
    `,
    date: '2025-09-19',
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1560185127-6ed189bf02f4?q=80&w=2070&auto=format&fit=crop', // Outdoor court
    source: 'Focus Taiwan',
    link: 'https://focustaiwan.tw/sports/202509190021',
    tags: ['New Court', 'New Taipei City']
  },
  {
    id: 'courts-202510-1',
    title: '隱身中和頂樓的匹克球俱樂部',
    summary: '由創辦人 Nicole Huang 打造的屋頂快閃匹克球場在中和正式開放，旨在推廣這項運動給更多初學者與愛好者。',
    content: `
      <p>匹克球這幾年越來越受歡迎，結合了網球、羽球和桌球的特色。民視新聞特別介紹了一家位於中和的新設立匹克球俱樂部。</p>

      <p>為了讓更多人接觸這項運動，俱樂部創辦人 Nicole Huang 特別在頂樓打造了一座快閃匹克球場。這裡不僅歡迎經驗豐富的球手，也非常適合初學者來體驗。Nicole 表示，匹克球是一項非常注重社交的運動，她希望透過這個場地，讓大家在揮灑汗水的同時，也能結交新朋友。</p>

      <p>前瑞銀台灣區總經理 Dennis Chen 也是這裡的常客，他每週都會來打幾次球，並帶領團隊進行暖身與比賽。他表示：「退休後我開始打匹克球，因為球拍很輕，容易上手，而且打球時可以一直聊天，非常有趣。」</p>
      
      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.youtube.com/watch?v=xLSMBsQoxhU" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">民視新聞 FTV News</a></p>
    `,
    date: '2025-10-15', // Estimated date based on context
    category: 'Courts',
    image: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=2070&auto=format&fit=crop', // Using a generic indoor/rooftop vibe image if specific not available, keeping existing style
    source: '民視新聞 FTV News',
    link: 'https://www.youtube.com/watch?v=xLSMBsQoxhU',
    tags: ['New Court', 'New Taipei City', 'Community']
  },

  // Taiwan News
  {
    id: 'tw-new-1',
    title: '2025 星動盃明星匹克球公益賽圓滿成功',
    summary: '由中華民國匹克球總會主辦的星動盃公益賽於 11 月 23 日圓滿落幕，眾多明星藝人與球友熱情參與，共同支持公益。',
    content: `
      <p>2025 星動盃明星匹克球公益賽於 11 月 23 日畫下完美句點。這場賽事由中華民國匹克球總會 (CTPF) 主辦，旨在透過匹克球運動匯聚愛心，回饋社會。</p>

      <p>活動當天眾星雲集，多位知名藝人親臨現場參與比賽，與一般球友同場競技。現場氣氛熱烈，不僅展現了匹克球的競技魅力，更傳遞了滿滿的正能量。主辦單位感謝所有參與的明星、球友以及贊助商的大力支持，讓這次公益活動能夠順利成功。</p>

      <p>此次活動的收益將全數捐贈給相關公益團體，期望能為社會盡一份心力。總會也表示，未來將持續舉辦類似的公益賽事，推廣匹克球運動的同時，也為社會帶來更多溫暖。</p>
      
      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.shop3500.com/ctpf" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中華民國匹克球總會</a></p>
    `,
    date: '2025-11-23',
    category: 'Taiwan',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?q=80&w=2070&auto=format&fit=crop', // Tournament action
    source: '中華民國匹克球總會',
    link: 'https://www.shop3500.com/ctpf',
    tags: ['Tournament', 'Charity', 'Celebrity']
  },
  {
    id: 'tw-new-2',
    title: '2025 臺北匹克球公開賽圓滿落幕',
    summary: '全台最大規模戶外賽事於天母運動公園圓滿落幕！集結17面國際標準場地，展現高水準競技盛況。',
    content: `
      <p>「2025 臺北匹克球公開賽」於 12 月 14 日在台北市天母運動公園圓滿落幕。本屆賽事作為全台最大規模的戶外匹克球公開賽，特別啟用了 17 面全新整修的標準比賽場地，吸引了來自全國各地的頂尖好手同場競技。</p>

      <p>賽事期間天公作美，連兩天的好天氣讓比賽進行順利。這也是天母運動公園匹克球場啟用後的首場大型正式與國際賽事，完善的場地設施獲得參賽選手的一致好評。中華民國匹克球總會表示，未來將爭取更多國際積分賽事在此舉辦，讓台灣選手有更多與國際接軌的機會。</p>

      <p>本次賽事設有公開組與分齡組競賽，雖然詳細獲獎名單尚待總會官網正式公佈，但現場高水準的攻防對決已讓觀賽民眾大呼過癮，成功帶動了北台灣的匹克球觀賽熱潮。</p>
      
      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://www.shop3500.com/ctpf" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">中華民國匹克球總會</a></p>
    `,
    date: '2025-12-15',
    category: 'Tournament',
    image: 'https://images.unsplash.com/photo-1515523110800-9415d13b84a8?q=80&w=1974&auto=format&fit=crop', // Generic court
    source: '中華民國匹克球總會',
    link: 'https://www.shop3500.com/ctpf',
    tags: ['Tournament', 'Taipei', 'Results']
  },

  // International News
  {
    id: 'int-1',
    title: '2025 匹克球世界盃 (Pickleball World Cup)',
    summary: '年度最大國際盛事！2025 匹克球世界盃於 10 月 27 日至 11 月 2 日在美國佛羅里達州盛大舉行。',
    content: `
      <p>全球矚目的「2025 匹克球世界盃」(Pickleball World Cup) 暨國際錦標賽於 2025 年 10 月 27 日至 11 月 2 日在美國佛羅里達州 Fort Lauderdale 的 The FORT 俱樂部盛大登場。</p>

      <p>這場由 Swish Tournaments 舉辦的賽事，被視為匹克球界的頂級殿堂。來自世界各國的代表隊與職業好手齊聚一堂，爭奪世界冠軍的榮耀。賽事期間，除了高強度的競技對決，還舉辦了多場交流活動，讓不同國家的選手能互相切磋球技。</p>

      <p>The FORT 俱樂部作為本次賽事的主場館，提供了世界級的設施與比賽環境，讓所有參賽者與觀眾都能享受到最高品質的匹克球饗宴。</p>
      
      <p class="mt-8 text-sm text-gray-500">資料來源：<a href="https://swishtournaments.com/pbworldcup/" target="_blank" rel="noopener noreferrer" class="text-primary-600 hover:underline">Pickleball World Cup</a></p>
    `,
    date: '2025-11-02',
    category: 'International',
    image: 'https://images.unsplash.com/photo-1505235687559-28b5f54645b7?q=80&w=2070&auto=format&fit=crop', // Crowd/Stadium
    source: 'Pickleball World Cup',
    link: 'https://swishtournaments.com/pbworldcup/',
    tags: ['World Cup', 'USA']
  },
  {
    id: 'tech-news-1',
    title: '電競巨頭 Razer 進軍匹克球！推出這款超帥聯名球拍',
    summary: 'Razer 與 JOOLA 聯名推出限量版「Perseus Pro IV」匹克球拍，結合電競美學與專業性能，限量 1337 支秒殺。',
    content: `
      <p>電競潮牌 Razer 宣布與匹克球大廠 JOOLA 合作，推出限量版聯名球拍「Razer x JOOLA Perseus Pro IV」。這款球拍以 JOOLA 頂級的 Perseus Pro IV 為基礎，融入了 Razer 標誌性的黑綠配色與三頭蛇 Logo，外型極具科技感。</p>
      <p>除了外觀吸睛，性能也毫不馬虎。採用 16mm 碳纖維蜂巢核心，提供絕佳的控制力與回球手感。限量生產 1337 支（象徵電競術語 "LEET"），每支都有獨一無二的編號，不僅是實戰兵器，更是收藏逸品。</p>
      <p>這款球拍於 2025 年 12 月 9 日開賣，定價 $299.95 美金，開賣後短短幾秒內即被搶購一空，展顯出匹克球與年輕潮流文化的完美結合。</p>
    `,
    date: '2025-12-10',
    category: 'Equipment',
    image: 'https://assets2.razerzone.com/images/pnx.assets/618c0b6863158f964298150338787042/razer-joola-perseus-pro-iv-1920x1080-desktop.jpg',
    source: 'Razer Official',
    link: 'https://www.razer.com/collaborations/joola',
    tags: ['Gear', 'Razer', 'Limited Edition']
  },
  {
    id: 'tech-news-2',
    title: 'Tesla 也出球拍？Cybertruck 風格「Plaid Paddle」登場',
    summary: 'Tesla 跨界匹克球！由 Tesla 設計團隊與 Selkirk 聯手打造，運用空氣動力學設計，定價 $350 美金。',
    content: `
      <p>電動車龍頭 Tesla 正式跨足匹克球市場！Tesla 與知名球拍品牌 Selkirk Sport 合作，推出了名為「Tesla Plaid Paddle」的限量球拍。這款球拍由 Tesla 的車輛設計工程師親自操刀，將車輛空氣動力學的概念應用於球拍設計上。</p>
      <p>球拍採用了類似 Cybertruck 的未來感稜角設計，並在拍頸處設計了特殊的導流孔，據稱能有效降低揮拍風阻，提升擊球速度。材質方面使用了頂級碳纖維與專利吸震材料，定價高達 $350 美金。</p>
      <p>這款球拍於 12 月 12 日在 Tesla 官網與 Selkirk 官網同步上架，儘管價格不斐，依然在數小時內完售，再次證明了這兩大品牌的強大號召力。</p>
    `,
    date: '2025-12-13',
    category: 'Equipment',
    image: 'https://cdn.shopify.com/s/files/1/0257/2425/files/Tesla_Selkirk_Paddle_Lifestyle_1.jpg?v=1734032134',
    source: 'Selkirk Sport',
    link: 'https://www.selkirk.com/pages/tesla',
    tags: ['Gear', 'Tesla', 'Innovation']
  }
];
