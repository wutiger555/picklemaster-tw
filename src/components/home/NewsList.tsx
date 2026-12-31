import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NEWS_DATA } from '../../data/newsData';
import type { NewsCategory } from '../../types/news';

const LABEL: Record<NewsCategory, string> = { Taiwan: '台灣', International: '國際', Courts: '球場', Equipment: '裝備', Tournament: '賽事' };
const LIVE = NEWS_DATA.filter((n) => !n.archived).sort((a, b) => b.date.localeCompare(a.date));
const CATS = (Object.keys(LABEL) as NewsCategory[]).filter((c) => LIVE.some((n) => n.category === c));
const FIRST = 6;

/** 新聞用清單就好：標題最重要，不再配無關的圖庫照片 */
const NewsList = () => {
  const [cat, setCat] = useState<NewsCategory | null>(null);
  const [all, setAll] = useState(false);
  const items = cat ? LIVE.filter((n) => n.category === cat) : LIVE;
  const shown = all ? items : items.slice(0, FIRST);

  return (
    <section className="bg-white" aria-labelledby="news">
      <div className="container mx-auto grid max-w-6xl gap-x-14 gap-y-6 px-4 py-14 md:grid-cols-[240px_1fr] md:py-20">
        <div>
          <h2 id="news" className="font-round text-[40px] leading-[1.08] tracking-[-0.02em] md:text-6xl">
            最新消息
          </h2>
          <div className="mt-4 flex flex-wrap gap-2 md:flex-col md:items-start" role="group" aria-label="新聞分類">
            {[null, ...CATS].map((c) => (
              <button key={c ?? 'all'} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`h-10 rounded-full px-4 text-[15px] font-bold transition-colors ${cat === c ? 'bg-ball' : 'hover:bg-neutral-100'}`}>
                {c ? LABEL[c] : '全部'}
              </button>
            ))}
          </div>
        </div>
        <div>
          <ul className="border-t-2 border-ink">
            {shown.map((n) => (
              <li key={n.id} className="border-b border-neutral-200">
                <Link to={`/news/${n.id}`} className="group grid grid-cols-[72px_1fr] gap-4 py-4">
                  <time dateTime={n.date} className="pt-0.5 leading-none">
                    <span className="block font-round text-2xl tabular-nums">
                      {+n.date.slice(5, 7)}/{+n.date.slice(8, 10)}
                    </span>
                    <span className="mt-1 block text-sm text-neutral-500">{n.date.slice(0, 4)}</span>
                  </time>
                  <span>
                    <span className="block text-lg font-bold leading-snug group-hover:text-deck group-hover:underline group-hover:underline-offset-4">{n.title}</span>
                    <span className="mt-1 line-clamp-1 text-[15px] text-neutral-500">{n.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {items.length > FIRST && (
            <button type="button" onClick={() => setAll(!all)} aria-expanded={all} className="mt-5 inline-flex h-11 items-center rounded-full border-2 border-ink px-5 font-bold hover:bg-neutral-100">
              {all ? '收起' : `看全部 ${items.length} 則`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default NewsList;
