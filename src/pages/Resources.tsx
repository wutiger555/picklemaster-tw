import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import PageHero from '../components/layout/PageHero';
import { usePageTitle } from '../hooks/usePageTitle';
import { SHOW_PLAY_ENTRY } from '../config/zones';
import { ROUTES } from '../utils/constants';

const yt = (q: string) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;

const ORGS = [
  { name: '中華民國匹克球協會', url: 'https://pickleball.org.tw', text: '台灣的賽事、教練培訓和球場資訊。' },
  { name: 'USA Pickleball', url: 'https://usapickleball.org', text: '美國協會，官方規則和球拍認證清單在這裡查。' },
  { name: 'International Federation of Pickleball', url: 'https://ifppickleball.org', text: '國際匹克球聯盟。' },
];
const CHANNELS = [
  { name: 'Third Shot Sports', text: '新手從這個開始，基礎動作講得很細。' },
  { name: 'Better Pickleball', text: '一個主題一個主題教，常講大家容易犯的錯。' },
  { name: 'Pickleball Kitchen', text: '技術分析和雙打戰術。' },
  { name: 'Pickleball 411', text: '進階技巧和比賽策略，中高階看。' },
];
const PEOPLE = [
  { name: 'Facebook 社團', url: 'https://www.facebook.com/search/groups/?q=%E5%8C%B9%E5%85%8B%E7%90%83', text: '搜「匹克球」加你的縣市，揪團和活動公告多半在這裡。' },
  { name: 'Instagram', url: 'https://www.instagram.com/explore/tags/%E5%8F%B0%E7%81%A3%E5%8C%B9%E5%85%8B%E7%90%83/', text: '看 #台灣匹克球，很多球館用這個貼開團。' },
  { name: 'LINE 群組', text: '各球場都有自己的群。到現場打一次，問主辦就會拉你進去。' },
];
const BOOKS = [
  { name: 'Pickleball Fundamentals', text: '初學者的基礎教學。' },
  { name: 'Championship Pickleball', text: '想參加比賽的人看，講策略。' },
  { name: 'Smart Pickleball', text: '講戰術思考和心理。' },
];

const Rows = ({ items }: { items: { name: string; url?: string; text: string }[] }) => (
  <ul className="border-t-[3px] border-current">
    {items.map((i) => {
      const body: ReactNode = (
        <>
          <span className="font-round text-[24px] leading-tight group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-4">{i.name}</span>
          <span className="text-[17px] leading-relaxed">{i.text}</span>
        </>
      );
      const cls = 'grid gap-x-10 gap-y-1 py-5 md:grid-cols-[1fr_1.2fr] md:items-baseline';
      return (
        <li key={i.name} className="border-b [border-color:color-mix(in_srgb,currentColor_30%,transparent)]">
          {i.url ? (
            <a href={i.url} target="_blank" rel="noopener noreferrer" className={`group ${cls}`}>
              {body}
            </a>
          ) : (
            <div className={cls}>{body}</div>
          )}
        </li>
      );
    })}
  </ul>
);

const Resources = () => {
  usePageTitle('匹克球資源');
  return (
    <div className="bg-white">
      <SEOHead page="resources" />
      <PageHero title="匹克球協會與社群資源" lead="想找官方規則、想看教學影片、想找人打，從這裡出去。" />
      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 className="font-round text-[36px] leading-[1.1] md:text-[56px] mb-6">官方組織</h2>
        <Rows items={ORGS} />
      </section>
      <section className="bg-ink text-white">
        <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 className="font-round text-[36px] leading-[1.1] md:text-[56px] mb-6">YouTube 上看這幾個</h2>
          <Rows items={CHANNELS.map((c) => ({ ...c, url: yt(c.name) }))} />
          <Link to={ROUTES.VIDEOS} className="mt-8 inline-flex h-12 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white">
            看我們挑好的影片
          </Link>
        </div>
      </section>
      <section className="bg-kitchen">
        <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 className="font-round text-[36px] leading-[1.1] md:text-[56px] mb-6">找到一起打的人</h2>
          <Rows items={PEOPLE} />
          <Link to={SHOW_PLAY_ENTRY ? ROUTES.PLAY : ROUTES.COURTS} className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
            {SHOW_PLAY_ENTRY ? '看這週哪裡有人打' : '找離你最近的球場'}
          </Link>
        </div>
      </section>
      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 className="font-round text-[36px] leading-[1.1] md:text-[56px] mb-6">英文書</h2>
        <Rows items={BOOKS} />
      </section>
    </div>
  );
};

export default Resources;
