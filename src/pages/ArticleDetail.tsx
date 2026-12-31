import { useEffect } from 'react';
import ArticleBlockRenderer from '../components/articles/ArticleBlocks';
import { useParams, Link, Navigate } from 'react-router-dom';
import { getArticleBySlug, ARTICLES } from '../data/articlesData';
import QaList from '../components/common/QaList';
import SEOHead from '../components/common/SEOHead';
import { coverOf } from '../config/covers';
import { ROUTES } from '../utils/constants';
import { plainText } from '../utils/plainText';

const ArticleDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  useEffect(() => {
    if (!article) return;
    // Article + FAQPage JSON-LD
    const articleSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.summary,
      author: { '@type': 'Organization', name: article.author },
      datePublished: article.publishedDate,
      dateModified: article.updatedDate,
      publisher: {
        '@type': 'Organization',
        name: 'Picklemaster Taiwan',
        logo: { '@type': 'ImageObject', url: 'https://picklemastertw.com/android-chrome-v2-512x512.png' }
      },
      mainEntityOfPage: `https://picklemastertw.com/articles/${article.slug}`,
      wordCount: article.sections.reduce((sum, s) => sum + s.content.length, 0),
      articleSection: article.category,
      keywords: article.tags.join(', '),
    };
    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqs.map(f => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    };
    const inject = (obj: object, key: string) => {
      const old = document.querySelector(`script[data-structured="${key}"]`);
      if (old) old.remove();
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-structured', key);
      s.textContent = JSON.stringify(obj);
      document.head.appendChild(s);
      return s;
    };
    const base = 'https://picklemastertw.com';
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首頁', item: base + '/' },
        { '@type': 'ListItem', position: 2, name: '深度專欄', item: base + '/articles/' },
        { '@type': 'ListItem', position: 3, name: article.title, item: `${base}/articles/${article.slug}/` },
      ],
    };
    const s1 = inject(articleSchema, 'article');
    const s2 = inject(faqSchema, 'article-faq');
    const s3 = inject(breadcrumbSchema, 'article-breadcrumb');
    return () => { s1.remove(); s2.remove(); s3.remove(); };
  }, [article]);

  if (!article) return <Navigate to="/articles" replace />;

  // 相關文章（同分類，排除自己）
  const related = ARTICLES.filter(a => a.category === article.category && a.slug !== article.slug).slice(0, 3);

  const cover = coverOf(article.slug, article.category);

  return (
    <div className="bg-white">
      <SEOHead customTitle={`${article.title} | 匹克球深度專欄`} customDescription={article.summary} />
      <section className="bg-turf text-white">
        <div className="container mx-auto max-w-6xl px-4 pb-8 pt-9 md:pb-12 md:pt-14">
          <h1 className="max-w-[18em] text-balance font-round text-[clamp(34px,8.6vw,68px)] leading-[1.12] tracking-[-0.02em]">{article.title}</h1>
          <p className="mt-5 max-w-[34em] text-[19px] leading-relaxed">{plainText(article.subtitle)}</p>
          <p className="mt-5">
            {article.category}，讀完約 {article.readingTime} 分鐘，{article.updatedDate} 更新
          </p>
        </div>
      </section>
      <div className="bg-[linear-gradient(#2C7A57_50%,#fff_50%)]">
        <div className="container mx-auto max-w-6xl px-4">
          <img src={cover} alt="" width={2000} height={760} className="h-[210px] w-full object-cover object-[84%_50%] md:h-[400px]" />
        </div>
      </div>

      <div className="container mx-auto grid max-w-6xl gap-x-16 px-4 pb-20 pt-10 lg:grid-cols-[240px_minmax(0,1fr)] md:pt-14">
        <nav aria-label="這篇的段落" className="mb-10 lg:sticky lg:top-28 lg:mb-0 lg:self-start">
          <details className="lg:hidden">
            <summary className="flex min-h-[48px] cursor-pointer items-center border-y-[3px] border-ink text-[17px] font-bold">這篇有 {article.sections.length} 段，直接跳到想看的</summary>
            <ol className="border-b-[3px] border-ink py-2">
              {article.sections.map((s, i) => (
                <li key={i}>
                  <a href={`#section-${i}`} className="block py-2.5 leading-snug underline underline-offset-4">
                    {plainText(s.heading)}
                  </a>
                </li>
              ))}
            </ol>
          </details>
          <ol className="hidden border-t-[3px] border-ink lg:block">
            {article.sections.map((s, i) => (
              <li key={i} className="border-b border-neutral-300">
                <a href={`#section-${i}`} className="block py-2.5 leading-snug hover:font-bold hover:text-deck">
                  {plainText(s.heading)}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 max-w-[760px]">
          <p className="font-round text-[24px] leading-[1.6] md:text-[28px]">{plainText(article.summary)}</p>
          <article>
            {article.sections.map((s, i) => (
              <section key={i} id={`section-${i}`} className="scroll-mt-28 pt-12">
                <h2 className="mb-5 font-round text-[30px] leading-tight md:text-[40px]">{plainText(s.heading)}</h2>
                <div className="article-content text-[18px] leading-[1.9]" dangerouslySetInnerHTML={{ __html: s.content }} />
                {s.block && <ArticleBlockRenderer block={s.block} />}
              </section>
            ))}
          </article>

          {article.faqs.length > 0 && (
            <div className="mt-16">
              <QaList title="常見問題" items={article.faqs.map((f) => ({ q: f.question, a: f.answer }))} />
            </div>
          )}

          {!!article.references?.length && (
            <details className="mt-8">
              <summary className="inline-flex min-h-[44px] cursor-pointer items-center font-bold text-deck underline decoration-2 underline-offset-4">參考資料</summary>
              <ul className="mt-2 space-y-2 leading-relaxed">
                {article.references.map((r, i) => (
                  <li key={i}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-deck">
                      {r.title}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-kitchen-light">
          <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
            <h2 className="mb-6 font-round text-[32px] leading-tight md:text-[44px]">接著讀</h2>
            <ul className="grid gap-x-6 gap-y-9 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link to={`/articles/${r.slug}`} className="group block">
                    <img src={coverOf(r.slug, r.category)} alt="" loading="lazy" width={2000} height={760} className="h-[180px] w-full object-cover object-[84%_50%]" />
                    <h3 className="mt-3 text-xl font-bold leading-snug group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{r.title}</h3>
                    <p className="mt-1">約 {r.readingTime} 分鐘</p>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={ROUTES.ARTICLES} className="mt-10 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
              看全部專欄
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default ArticleDetail;
