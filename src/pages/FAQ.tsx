import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageTitle } from '../hooks/usePageTitle';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import { FAQ_DATA, FAQ_CATEGORIES, getFaqCountByCategory, generateFaqStructuredData, type FAQCategory } from '../data/faqData';

/** 左邊挑主題、右邊看問題；搜尋時跨主題一起找 */
const FAQ = () => {
  usePageTitle('常見問題 FAQ');
  const [cat, setCat] = useState<FAQCategory>(FAQ_CATEGORIES[0]);
  const [q, setQ] = useState('');
  const [open, setOpen] = useState<string | null>(FAQ_DATA[0].question);

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-faq', 'true');
    script.textContent = JSON.stringify(generateFaqStructuredData());
    document.head.appendChild(script);
    return () => script.remove();
  }, []);

  const word = q.trim().toLowerCase();
  const items = useMemo(
    () => FAQ_DATA.filter((f) => (word ? `${f.question}${f.answer}`.toLowerCase().includes(word) : f.category === cat)),
    [cat, word],
  );

  return (
    <>
      <SEOHead page="faq" />
      <PageHero title="匹克球常見問題" lead={`從「什麼是匹克球」到「心臟病能打嗎」，${FAQ_DATA.length} 題直接給答案。`}>
        <label className="block max-w-md">
          <span className="sr-only">搜尋問題</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="打關鍵字，例如：膝蓋、費用、廚房"
            className="h-14 w-full rounded-full border-0 bg-white px-6 text-[17px] text-ink outline-none placeholder:text-neutral-500 focus:ring-4 focus:ring-ball"
          />
        </label>
      </PageHero>

      <div className="container mx-auto grid max-w-6xl gap-x-14 gap-y-6 px-4 py-10 md:grid-cols-[230px_1fr] md:py-16">
        <nav aria-label="問題主題" className={`min-w-0 ${word ? 'opacity-40' : ''}`}>
          <ul className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 md:sticky md:top-28 md:mx-0 md:block md:px-0">
            {FAQ_CATEGORIES.map((c) => {
              const on = !word && c === cat;
              return (
                <li key={c} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => {
                      setQ('');
                      setCat(c);
                      setOpen(null);
                    }}
                    className={`flex items-baseline gap-2 border-b-4 py-1.5 font-round text-[22px] leading-tight md:text-[26px] ${on ? 'border-ball text-ink' : 'border-transparent text-neutral-500 hover:text-ink'}`}
                  >
                    {c}
                    <span className="font-sans text-sm font-bold tabular-nums">{getFaqCountByCategory(c)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div aria-live="polite" className="min-w-0">
          {word && (
            <p className="mb-4 text-lg">
              「{q.trim()}」找到 <strong>{items.length}</strong> 題
            </p>
          )}
          <ul className="border-t-[3px] border-ink">
            {items.map((f, i) => {
              const on = open === f.question;
              return (
                <li key={f.question} className="border-b border-neutral-300">
                  <h2>
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`faq-${i}`}
                      onClick={() => setOpen(on ? null : f.question)}
                      className="group flex w-full items-center justify-between gap-6 py-4 text-left text-lg font-bold leading-snug md:text-xl"
                    >
                      <span className="group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{f.question}</span>
                      {/* 收合是球停在左邊，打開就滾到右邊 */}
                      <span aria-hidden className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${on ? 'bg-turf' : 'bg-neutral-200'}`}>
                        <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full border-2 border-ink bg-ball transition-transform duration-200 ${on ? 'translate-x-5' : ''}`} />
                      </span>
                    </button>
                  </h2>
                  {on && (
                    <div id={`faq-${i}`} className="max-w-[42em] pb-6 pr-4">
                      <p className="whitespace-pre-line text-[17px] leading-[1.85]">{f.answer}</p>
                      {!!f.relatedLinks?.length && (
                        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
                          {f.relatedLinks.map((l) =>
                            l.url.startsWith('/') ? (
                              <Link key={l.url} to={l.url} className="font-bold text-deck underline decoration-2 underline-offset-4">
                                {l.text}
                              </Link>
                            ) : (
                              <a key={l.url} href={l.url} className="font-bold text-deck underline decoration-2 underline-offset-4">
                                {l.text}
                              </a>
                            ),
                          )}
                        </p>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          {!items.length && <p className="py-10 text-lg">沒有找到。換短一點的詞，或從主題裡挑。</p>}
        </div>
      </div>
    </>
  );
};

export default FAQ;
