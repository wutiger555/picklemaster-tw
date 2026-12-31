import { usePageTitle } from '../hooks/usePageTitle';
import SEOHead from '../components/common/SEOHead';
import PageHero from '../components/layout/PageHero';

const LINK = 'inline-flex min-h-[44px] items-center font-bold text-deck underline decoration-2 underline-offset-4 hover:text-ink';

const Contact = () => {
  usePageTitle('聯絡我們');

  return (
    <div className="bg-white">
      <SEOHead
        page="contact"
        title="聯絡我們 - Picklemaster Taiwan"
        description="聯絡 Picklemaster Taiwan。若您有任何問題、建議或合作機會，歡迎隨時與我們聯繫。"
      />
      <PageHero title="聯絡我們" lead="球場資料有錯、有新球場、網站哪裡怪怪的，都寫信來。通常三個工作天內回。">
        <a href="mailto:support@picklemastertw.com" className="inline-flex min-h-[56px] max-w-full items-center break-all rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white md:text-xl">
          support@picklemastertw.com
        </a>
      </PageHero>
      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 className="mb-6 font-round text-[32px] leading-tight md:text-[44px]">寫信時附上這些，處理比較快</h2>
        <dl className="border-t-[3px] border-ink">
          {[
            ['球場資料', '哪座球場、哪裡不對。有現場照片或官方公告的連結最好。'],
            ['新球場', '名稱、地址、幾面、要不要錢。只知道名字也可以，我們去查。'],
            ['揪團和遊戲', '手機型號、用什麼瀏覽器、當時按了什麼。'],
          ].map(([k, v]) => (
            <div key={k} className="grid gap-x-10 gap-y-1 border-b border-neutral-300 py-5 md:grid-cols-[1fr_2fr] md:items-baseline">
              <dt className="font-round text-[24px] leading-tight">{k}</dt>
              <dd className="text-[17px] leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-1 text-[17px]">
          <a href="/pickle-gang/" className={LINK}>
            手機遊戲「匹克球硬邦幫」的客服
          </a>
          <a href="https://github.com/wutiger555/picklemaster-tw/issues" target="_blank" rel="noopener noreferrer" className={LINK}>
            會用 GitHub 的話，直接開 issue
          </a>
        </p>
      </section>
    </div>
  );
};

export default Contact;
