import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import QaList from '../common/QaList';
import { FAQ_DATA } from '../../data/faqData';
import { setJsonLd } from '../../utils/initialPage';
import { ROUTES } from '../../utils/constants';

const PICKS = ['什麼是匹克球（Pickleball）？', '廚房區（Non-Volley Zone）的規則是什麼？', '匹克球打到幾分算贏？', '第一支球拍該花多少錢？', '台灣有多少匹克球場？', '哪裡有免費的匹克球場？'];
const ITEMS = PICKS.map((q) => FAQ_DATA.find((f) => f.question === q)!).map((f) => ({ q: f.question, a: f.answer }));

/** 第一次來的人最常問的六題。結構化資料跟畫面上的問答是同一份 */
const HomeFaq = () => {
  useEffect(
    () =>
      setJsonLd('faq-home', {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: ITEMS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }).remove,
    [],
  );
  return (
    <div className="bg-kitchen-light">
      <div className="container mx-auto grid max-w-6xl gap-x-14 gap-y-7 px-4 py-14 md:grid-cols-[1fr_1.6fr] md:py-20">
        <div>
          <h2 className="font-round text-[40px] leading-[1.08] tracking-[-0.02em] md:text-6xl">
            <span className="inline-block">第一次聽到</span>
            <span className="inline-block">匹克球？</span>
          </h2>
          <Link to={ROUTES.FAQ} className="mt-5 inline-flex min-h-[44px] items-center text-[17px] font-bold text-deck underline decoration-2 underline-offset-4">
            看全部 {FAQ_DATA.length} 題
          </Link>
        </div>
        <QaList items={ITEMS} />
      </div>
    </div>
  );
};

export default HomeFaq;
