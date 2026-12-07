import { usePageTitle } from '../hooks/usePageTitle';
import SEOHead from '../components/common/SEOHead';

const Contact = () => {
  usePageTitle('聯絡我們');

  return (
    <div className="min-h-screen bg-neutral-50">
      <SEOHead
        page="contact"
        title="聯絡我們 - Picklemaster Taiwan"
        description="聯絡 Picklemaster Taiwan。若您有任何問題、建議或合作機會，歡迎隨時與我們聯繫。"
      />
      <main className="container mx-auto px-4 py-12">
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg">
          <h1 className="text-4xl md:text-5xl font-black text-neutral-900 mb-8">
            聯絡我們 (Contact Us)
          </h1>
          <div className="prose prose-lg max-w-none text-neutral-700">
            <p>
              我們非常樂意聽取您的意見！不論是關於網站功能的建議、球場資訊的更新，或是任何合作機會，都歡迎您透過以下方式與我們聯繫：
            </p>

            <ul>
              <li>
                <strong>電子郵件：</strong>{' '}
                <a href="mailto:support@picklemastertw.com">support@picklemastertw.com</a>
                （網站、球場資料、揪團約打與匹克球遊戲都可以，通常三個工作天內回覆）
              </li>
              <li>
                <strong>GitHub Issues：</strong>{' '}
                <a href="https://github.com/wutiger555/picklemaster-tw/issues" target="_blank" rel="noopener noreferrer">
                  點此提交問題或建議
                </a>
              </li>
              <li>
                <strong>手機遊戲「匹克球硬邦幫」：</strong>{' '}
                <a href="/pickle-gang/">客服與常見問題</a>
              </li>
            </ul>

            <p>
              我們會盡快回覆您的訊息，感謝您對 Picklemaster Taiwan 的支持！
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
