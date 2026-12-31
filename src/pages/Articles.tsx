import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ARTICLES, ARTICLE_CATEGORIES, type ArticleCategory } from '../data/articlesData';
import { coverOf } from '../config/covers';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import Chips from '../components/common/Chips';

const Articles = () => {
  const [cat, setCat] = useState<'全部' | ArticleCategory>('全部');
  const list = useMemo(() => ARTICLES.filter((a) => cat === '全部' || a.category === cat).sort((a, b) => b.publishedDate.localeCompare(a.publishedDate)), [cat]);

  return (
    <>
      <SEOHead page="articles" />
      <PageHero title="匹克球深度專欄" lead="器材評測、運動科學、戰術分析。想把一件事弄懂的時候讀。" />
      <div className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
        <Chips
          label="專欄分類"
          value={cat}
          onChange={setCat}
          options={[{ value: '全部', label: '全部', count: ARTICLES.length }, ...ARTICLE_CATEGORIES.map((c) => ({ value: c, label: c, count: ARTICLES.filter((a) => a.category === c).length })).filter((o) => o.count)]}
        />
        {/* 最新一篇放大，其餘兩欄 */}
        <ul className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {list.map((a, i) => {
            const lead = i === 0;
            return (
              <li key={a.slug} className={lead ? 'md:col-span-2' : ''}>
                <Link to={`/articles/${a.slug}`} className={`group block ${lead ? 'md:grid md:grid-cols-[1.5fr_1fr] md:items-center md:gap-10' : ''}`}>
                  <span className={`block overflow-hidden ${lead ? 'aspect-[16/10] md:aspect-[16/9]' : 'aspect-[16/9]'}`}>
                    <img src={coverOf(a.slug, a.category)} alt="" loading={lead ? 'eager' : 'lazy'} className="h-full w-full object-cover object-[84%_50%] transition-transform duration-500 ease-out group-hover:scale-[1.04]" />
                  </span>
                  <span className="mt-4 block md:mt-5">
                    <span className={`block font-round leading-[1.2] group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-[6px] ${lead ? 'text-[30px] md:text-[42px]' : 'text-[24px] md:text-[28px]'}`}>{a.title}</span>
                    <span className="mt-2.5 line-clamp-2 text-[17px] leading-relaxed">{a.summary}</span>
                    <span className="mt-2 block text-[15px] text-neutral-600">
                      {a.category}，讀完約 {a.readingTime} 分鐘
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};

export default Articles;
