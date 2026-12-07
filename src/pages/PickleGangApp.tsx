import { usePageTitle } from '../hooks/usePageTitle';
import SEOHead from '../components/common/SEOHead';

// 手機 App「匹克球硬邦幫」的客服與隱私權政策頁。App Store Connect 的「支援網址」填 /pickle-gang/，
// 「隱私權政策網址」填 /pickle-gang/#privacy。預渲染內容在 scripts/generate-static-pages.cjs 的 INDEX_PAGES，兩邊要一致。
export const SUPPORT_EMAIL = 'support@picklemastertw.com';

const FAQ = [
  {
    q: '換手機或重新安裝，進度會不見嗎？',
    a: '1.0 版的進度只存在你的手機上，沒有雲端存檔。刪除 App 或換手機，角色、金幣與巡迴賽積分都會重新開始。雲端存檔會在之後的版本加入。',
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
    a: '同樣在「設定」裡，音效與震動各有一個開關。',
  },
  {
    q: '遊戲裡的角色是真人嗎？',
    a: '不是。角色是虛構的惡搞角色，不代表任何真實人物；遊戲也沒有任何球員或廠商的授權或贊助。',
  },
];

const PickleGangApp = () => {
  usePageTitle('匹克球硬邦幫 App 客服');

  return (
    <div className="min-h-screen bg-neutral-50">
      <SEOHead
        page="pickle-gang"
        title="匹克球硬邦幫 App｜客服與隱私權政策 - Picklemaster Taiwan"
        description="手機遊戲「匹克球硬邦幫」的客服聯絡方式、常見問題與隱私權政策。完全免費、沒有廣告與內購、不蒐集任何個人資料。"
      />
      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg">
          <p className="text-sm font-bold tracking-wider text-teal-600 mb-2">iPhone 遊戲</p>
          <h1 className="text-4xl md:text-5xl font-black text-neutral-900 mb-4">匹克球硬邦幫</h1>
          <p className="text-lg text-neutral-600 mb-10">
            單指就能打的匹克球對決：走位、丁克、截擊、殺球、撲救，再加一記必殺。從公園球場一路打到年終總決賽。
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
            <div className="prose max-w-none text-neutral-700">
              <p>以下說明適用於 iPhone 遊戲「匹克球硬邦幫」1.0 版。本站網頁的隱私權政策請見<a href="/privacy-policy/">網站隱私權政策</a>。</p>
              <h3>我們蒐集什麼</h3>
              <p>不蒐集。本遊戲不需要註冊帳號、不連接網路、沒有廣告、沒有內購，也沒有任何分析或追蹤工具。</p>
              <h3>資料存在哪裡</h3>
              <p>你在遊戲裡取的暱稱、角色外型、比賽進度、金幣與設定，只儲存在你自己的手機上，不會傳送給我們或任何第三方。</p>
              <h3>怎麼刪除</h3>
              <p>在遊戲的「設定」裡按「刪除我的資料」，或直接刪除 App，所有資料就會從手機上移除。</p>
              <h3>兒童</h3>
              <p>本遊戲不蒐集任何人的個人資料，包含兒童。</p>
              <h3>政策的變更</h3>
              <p>之後的版本如果加入線上功能（例如雲端存檔、排行榜），我們會先更新這份政策，並同步更新 App Store 上的隱私標示。</p>
              <h3>聯絡</h3>
              <p>對這份政策有疑問，請來信 <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>。</p>
              <p className="text-sm text-neutral-500">最後更新：2026-12-07</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default PickleGangApp;
