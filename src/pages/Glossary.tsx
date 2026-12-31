import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GLOSSARY, GLOSSARY_CATEGORIES, type GlossaryTerm } from '../data/glossaryData';
import { TECHNIQUE_BOARDS } from '../data/boards';
import { TECHNIQUES } from '../data/techniquesData';
import CourtBoard from '../components/board/CourtBoard';
import Chips from '../components/common/Chips';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';

/** 術語對應到有動畫的技巧，展開時直接播給你看 */
const techniqueFor = (t: GlossaryTerm) => TECHNIQUES.find((x) => x.slug === t.id || t.termEn.toLowerCase() === x.nameEn.toLowerCase());

const Glossary = () => {
  const { hash } = useLocation();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | GlossaryTerm['category']>('all');
  const [open, setOpen] = useState<string | null>(null);

  const jump = useCallback((id: string) => {
    setQuery('');
    setCategory('all');
    setOpen(id);
    // 等清單還原、內容展開後再捲過去
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'center' }), 60);
  }, []);

  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    if (id && GLOSSARY.some((t) => t.id === id)) jump(id);
  }, [hash, jump]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY.filter((t) => (category === 'all' || t.category === category) && (!q || [t.term, t.termEn, t.definition].some((s) => s.toLowerCase().includes(q))));
  }, [query, category]);

  // 只有一個結果就直接打開
  const shownId = filtered.length === 1 ? filtered[0].id : open;

  const renderTerm = (t: GlossaryTerm) => {
    const on = shownId === t.id;
    const tech = techniqueFor(t);
    return (
      <li id={t.id} key={t.id} className="scroll-mt-24 border-b border-neutral-200">
        <h2>
          <button type="button" aria-expanded={on} aria-controls={`def-${t.id}`} onClick={() => setOpen(on ? null : t.id)} className={`flex w-full items-baseline justify-between gap-4 px-3 py-3 text-left transition-colors ${on ? 'bg-ball' : 'hover:bg-neutral-100'}`}>
            <span className="text-[17px] font-bold leading-snug">{t.term}</span>
            <span className={`text-right text-sm leading-snug ${on ? 'text-ink' : 'text-neutral-500'}`}>{t.termEn}</span>
          </button>
        </h2>
        {/* 內容一直在頁面裡，瀏覽器的頁內搜尋與搜尋引擎都找得到 */}
        <div id={`def-${t.id}`} hidden={!on} className="px-3 pb-5 pt-3">
          {on && tech && (
            <div className="mb-4">
              <CourtBoard board={TECHNIQUE_BOARDS[tech.slug]} layout="landscape" caption={false} label={`${t.term}示範`} />
            </div>
          )}
          <p className="leading-relaxed">{t.definition}</p>
          {t.example && <p className="mt-2 leading-relaxed text-neutral-600">例如：{t.example}</p>}
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-bold">
            {tech && (
              <Link to={`/techniques/${tech.slug}`} className="underline decoration-2 underline-offset-4">
                {tech.name}怎麼練
              </Link>
            )}
            {t.relatedTerms?.map((r) => {
              const to = GLOSSARY.find((x) => x.term === r || x.term.startsWith(r));
              return to ? (
                <button key={r} type="button" onClick={() => jump(to.id)} className="underline decoration-2 underline-offset-4">
                  {r}
                </button>
              ) : null;
            })}
          </div>
        </div>
      </li>
    );
  };

  // 兩欄各自往下排，展開一個不會推動另一欄
  const half = Math.ceil(filtered.length / 2);

  return (
    <div className="bg-white">
      <SEOHead page="glossary" />
      <PageHero title="匹克球術語字典" lead={`球友講的那個詞是什麼意思？${GLOSSARY.length} 個中英對照，有些還能看球怎麼飛。`}>
        <input
          type="search"
          aria-label="搜尋術語"
          placeholder="搜尋：dink、廚房、ERNE"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-12 w-full max-w-md rounded-full border-2 border-white bg-white px-5 text-base text-ink outline-none placeholder:text-neutral-500 focus-visible:ring-4 focus-visible:ring-ball"
        />
      </PageHero>
      <div className="container mx-auto max-w-6xl px-4 py-6 md:py-10">
        <Chips label="分類" value={category} onChange={setCategory} options={[{ value: 'all' as const, label: '全部', count: GLOSSARY.length }, ...GLOSSARY_CATEGORIES.map((c) => ({ value: c, label: c, count: GLOSSARY.filter((t) => t.category === c).length }))]} />
        {!filtered.length && <p className="py-16 text-lg">找不到這個詞。試試英文，或少打幾個字。</p>}
        {filtered.length > 0 && (
          <div className="mt-6 border-t-2 border-ink lg:grid lg:grid-cols-2 lg:gap-x-12">
            <ul>{filtered.slice(0, half).map(renderTerm)}</ul>
            <ul>{filtered.slice(half).map(renderTerm)}</ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Glossary;
