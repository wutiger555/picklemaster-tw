import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import PageHero from '../components/layout/PageHero';
import { ROUTES } from '../utils/constants';

const LINKS = [
  { to: ROUTES.COURTS, label: '找球場', what: '全台球場地圖，看哪裡現在有人打' },
  { to: ROUTES.NEWCOMER_GUIDE, label: '新手懶人包', what: '第一次打，從這裡開始' },
  { to: ROUTES.GAME, label: '匹克硬邦幫', what: '用瀏覽器直接打一場' },
];

/** 網址打錯或頁面已經移走時看到的畫面 */
const NotFound = () => {
  useEffect(() => {
    const m = document.createElement('meta');
    m.name = 'robots';
    m.content = 'noindex';
    document.head.append(m);
    return () => m.remove();
  }, []);
  return (
    <>
      <SEOHead title="找不到這一頁 | 匹克大師" description="這個網址沒有對應的頁面。" />
      <PageHero title="這球打出界了" lead="這個網址沒有頁面，可能打錯字，或是那一頁已經移走了。" scene="faq">
        <Link to={ROUTES.HOME} className="inline-flex h-12 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white">
          回首頁
        </Link>
      </PageHero>
      <nav aria-label="常去的頁面" className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
        <ul className="border-t-[3px] border-ink">
          {LINKS.map((l) => (
            <li key={l.to} className="border-b border-neutral-300">
              <Link to={l.to} className="flex flex-col gap-1 py-5 hover:bg-ball md:flex-row md:items-baseline md:gap-8 md:px-2">
                <span className="font-round text-2xl md:w-56 md:text-[32px]">{l.label}</span>
                <span className="text-[17px]">{l.what}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
};

export default NotFound;
