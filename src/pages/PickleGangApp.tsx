import { useEffect } from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import SEOHead from '../components/common/SEOHead';

// 手機 App「匹克球硬邦幫」的客服與隱私權政策頁。App Store Connect 的「支援網址」填 /pickle-gang/，
// 「隱私權政策網址」填 /pickle-gang/#privacy。預渲染內容在 scripts/generate-static-pages.cjs 的 INDEX_PAGES，兩邊要一致。
export const SUPPORT_EMAIL = 'support@picklemastertw.com';

const FAQ = [
  {
    q: '換手機或重新安裝，進度會不見嗎？',
    a: '手機登入 iCloud 時，存檔會自動備份到你自己的 iCloud，換手機或重裝後用同一個 Apple 帳號就能接著玩。沒有登入 iCloud 的話，進度只存在這支手機上。',
  },
  {
    q: '要付費嗎？有廣告嗎？',
    a: '完全免費，沒有廣告、沒有內購。商店裡的造型與球拍都用比賽贏來的金幣購買。',
  },
  {
    q: '可以重看新手教學嗎？',
    a: '可以。大廳右上角的齒輪進入「設定」，按「重看新手教學」。',
  },
  {
    q: '怎麼關掉音效或震動？',
    a: '同樣在「設定」裡，音效、音樂、裁判語音和震動各有一個開關。',
  },
  {
    q: '遊戲裡的角色是真人嗎？',
    a: '不是。角色是虛構的惡搞角色，不代表任何真實人物；遊戲也沒有任何球員或廠商的授權或贊助。',
  },
];

const PickleGangApp = () => {
  usePageTitle('匹克球硬邦幫 App 客服');

  // 頁面是延遲載入的，瀏覽器處理 #privacy 時區塊還沒出現，載入後要自己捲過去
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50">
      <SEOHead
        page="pickle-gang"
        title="匹克球硬邦幫 App｜客服與隱私權政策 - Picklemaster Taiwan"
        description="手機遊戲「匹克球硬邦幫」的客服聯絡方式、常見問題與隱私權政策。完全免費、沒有廣告與內購。"
      />
      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg">
          <p className="text-sm font-bold tracking-wider text-teal-600 mb-2">iPhone 遊戲</p>
          <h1 className="text-4xl md:text-5xl font-black text-neutral-900 mb-4">匹克球硬邦幫</h1>
          <p className="text-lg text-neutral-600 mb-10">
            左手走位、右手擊球的匹克球對決：丁克、截擊、殺球、撲救，再加一記必殺。從公園球場一路打到年終總決賽。
          </p>

          <section id="support" className="mb-12 scroll-mt-24">
            <h2 className="text-2xl font-black text-neutral-900 mb-4">聯絡客服</h2>
            <div className="rounded-xl border border-teal-200 bg-teal-50 p-6">
              <p className="text-neutral-700 mb-3">遇到問題、發現錯誤，或有任何建議，請來信：</p>
              <a href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('匹克球硬邦幫 客服')}`} className="text-xl font-bold text-teal-700 underline underline-offset-4 break-all">
                {SUPPORT_EMAIL}
              </a>
              <p className="text-sm text-neutral-500 mt-3">來信時附上手機型號、iOS 版本、App 版本（「設定」最下面）與發生的情況，可以更快幫你處理。通常三個工作天內回覆。</p>
            </div>
          </section>

          <section id="faq" className="mb-12 scroll-mt-24">
            <h2 className="text-2xl font-black text-neutral-900 mb-4">常見問題</h2>
            <div className="divide-y divide-neutral-200">
              {FAQ.map((f) => (
                <div key={f.q} className="py-4">
                  <h3 className="font-bold text-neutral-900 mb-1">{f.q}</h3>
                  <p className="text-neutral-600">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="privacy" className="scroll-mt-24">
            <h2 className="text-2xl font-black text-neutral-900 mb-4">隱私權政策</h2>
            <div className="text-neutral-700 leading-relaxed [&_p]:mb-3 [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-neutral-900 [&_ul]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:text-teal-700 [&_a]:underline">
              <p>以下說明適用於 iPhone 遊戲「匹克球硬邦幫」（以下稱「本遊戲」）1.0 版。本站網頁的隱私權政策請見<a href="/privacy-policy/">網站隱私權政策</a>。</p>
              <p>本遊戲不需要註冊帳號，沒有廣告、沒有內購，也沒有分析或追蹤工具。單機遊玩的資料只存在你的裝置和你自己的 iCloud。只有進入「線上配對」連線對戰時，遊戲才會把資料傳到我們的伺服器。</p>
              <h3>iCloud 存檔</h3>
              <p>裝置登入 iCloud 時，存檔會自動備份到你自己的 iCloud 帳號，換手機或重裝後可以接著玩。存檔包含你取的暱稱、角色外型、比賽進度與紀錄、金幣、商品和設定。這份資料由 Apple 保管，我們看不到。</p>
              <h3>Game Center 排行榜</h3>
              <p>登入 Game Center 後，遊戲會自動送出你的「硬邦評等」和「巡迴積分」。其他玩家會在排行榜上看到這兩項成績和你的 Game Center 名稱。排行榜由 Apple 提供與保管，我們的伺服器不會收到這些資料。不想上榜的話，可以在 iPhone 的「設定」裡登出 Game Center，遊戲照樣能玩。</p>
              <h3>線上配對（連線對戰）</h3>
              <p>進入線上配對時，遊戲會把下列資料傳到我們的伺服器：</p>
              <ul>
                <li>角色外觀、慣用手，以及使用的球拍和握把布</li>
                <li>排隊、觀戰，以及比賽中的走位和擊球操作</li>
                <li>一組隨機的臨時連線代碼，讓你斷線後能回到原本的比賽</li>
              </ul>
              <p>你取的暱稱不會傳到我們的伺服器。線上的名字由伺服器從預設清單隨機指派。同時在線上配對裡的其他玩家會看到這個名字、你的角色外觀、排隊狀態、比賽動作和比分。人數不足，或你在比賽中斷線、離開時，會由電腦球員補位。</p>
              <p>線上暫時沒有其他人時，你會先跟電腦打一場。這段時間遊戲會保持連線、繼續替你排隊；離開那場比賽或把遊戲切到背景，就會停止排隊並中斷連線。</p>
              <p>這些資料只用來進行連線對戰，只放在伺服器的記憶體，不寫入檔案或資料庫。你離開線上配對時就會刪除，斷線時最多保留約 30 秒等你重連。</p>
              <p>連線會經過 Cloudflare 的網路，Cloudflare 會依它自己的隱私權政策處理你的 IP 位址。為了限制同一個網路的連線數，我們會先把 IP 位址換成無法直接看出原位址的代碼，再交給線上配對的伺服器。這個代碼在連線結束時就會移除。線上配對伺服器的運作紀錄只有場次、比分、人數、流量和效能，不含你的 IP 位址。</p>
              <h3>我們不會做的事</h3>
              <p>我們不會把這些資料拿去做廣告、賣給別人，或跟其他公司的資料合併。</p>
              <h3>怎麼刪除</h3>
              <p>在遊戲的「設定 → 關於與授權」按「刪除我的資料」，裝置上和 iCloud 裡的存檔都會刪除。只刪除 App 的話，iCloud 裡的存檔會留著，讓你重裝後接著玩；不想留的話，請先在遊戲裡刪除資料，再刪除 App。已經送到 Game Center 排行榜的成績由 Apple 管理。線上配對伺服器裡的資料會照上面的時間自動移除，不需要另外申請。</p>
              <h3>兒童</h3>
              <p>本遊戲不會要求任何人提供真實姓名、年齡或聯絡方式，遊戲裡也沒有聊天。Game Center 和 iCloud 的使用，由 Apple 帳號的家長控制設定管理。</p>
              <h3>政策的變更</h3>
              <p>之後的版本如果會收集或傳送其他資料，我們會先更新這份政策和 App Store 上的隱私標示。</p>
              <h3>聯絡</h3>
              <p>想查詢、更正或刪除資料，或對這份政策有疑問，請來信 <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>。</p>
              <p className="text-sm text-neutral-500">最後更新：2026-12-30</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default PickleGangApp;
