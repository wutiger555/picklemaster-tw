import { Link, Navigate, useParams } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import { sceneUrl } from '../config/scenes';
import { NEWS_DATA } from '../data/newsData';
import { ROUTES } from '../utils/constants';

const CATEGORY: Record<string, string> = { Taiwan: '台灣消息', International: '國際消息', Equipment: '裝備', Courts: '新球場', Tournament: '賽事' };

const SCENE: Record<string, string> = { Taiwan: 'aepl', International: 'tournaments', Equipment: 'paddles', Courts: 'courts', Tournament: 'fame' };
const BTN = 'inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck';

const NewsDetail = () => {
  const { id } = useParams<{ id: string }>();
  const item = NEWS_DATA.find((n) => n.id === id);
  if (!item) return <Navigate to={ROUTES.HOME} replace />;

  const at = NEWS_DATA.indexOf(item);
  const next = [...NEWS_DATA.slice(at + 1), ...NEWS_DATA.slice(0, at)].filter((n) => !n.archived).slice(0, 3);

  return (
    <div className="bg-white">
      <SEOHead
          title={`${item.title} | PickleMaster TW`}
          description={item.summary}
          image={item.image}
      />

      <section className="bg-ink text-white">
        <div className="container mx-auto max-w-6xl px-4 pb-8 pt-9 md:pb-12 md:pt-14">
          <h1 className="max-w-[18em] text-balance font-round text-[clamp(32px,8vw,64px)] leading-[1.14] tracking-[-0.02em]">{item.title}</h1>
          <p className="mt-5 text-[17px]">
            {CATEGORY[item.category] ?? item.category}，{item.date}
          </p>
        </div>
      </section>
      <div className="bg-[linear-gradient(#10263D_50%,#fff_50%)]">
        <div className="container mx-auto max-w-6xl px-4">
          {/* 新聞資料的照片是圖庫照（有些還是羽球），畫面上用自己的場景 */}
          <img src={sceneUrl(SCENE[item.category] ?? 'tournaments')} alt="" width={2000} height={760} className="h-[210px] w-full object-cover object-[84%_50%] md:h-[400px]" />
        </div>
      </div>
      <div className="container mx-auto max-w-6xl px-4 pb-16 pt-10 md:pt-14">
        <div className="max-w-[760px]">
          {item.content ? (
            <div className="article-content text-[18px] leading-[1.9]" dangerouslySetInnerHTML={{ __html: item.content }} />
          ) : (
            <p className="text-[21px] leading-[1.8]">{item.summary}</p>
          )}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t-[3px] border-ink pt-6">
            {item.link.startsWith('/') ? (
              <Link to={item.link} className={BTN}>
                看完整資料
              </Link>
            ) : (
              <a href={item.link} target="_blank" rel="noopener noreferrer" className={BTN}>
                看原始報導
              </a>
            )}
            <p>資料來源：{item.source}</p>
          </div>
        </div>
      </div>
      <section className="bg-kitchen-light">
        <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 className="mb-5 font-round text-[32px] leading-tight md:text-[44px]">其他消息</h2>
          <ul className="border-t-[3px] border-ink">
            {next.map((n) => (
              <li key={n.id} className="border-b border-ink/25">
                <Link to={`/news/${n.id}`} className="group grid gap-x-6 py-4 md:grid-cols-[130px_1fr]">
                  <span className="tabular-nums">{n.date}</span>
                  <span className="text-xl font-bold leading-snug group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{n.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default NewsDetail;
