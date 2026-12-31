import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchEntries, type SearchEntry } from '../../data/searchFilter';

/** 全站搜尋。索引很大，第一次點進來才載入 */
const SearchBar = ({ onClose }: { onClose?: () => void }) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const loading = useRef(false);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const id = useId();
  const navigate = useNavigate();

  const load = useCallback(() => {
    if (index || loading.current) return;
    loading.current = true;
    import('../../data/searchIndex')
      .then((x) => x.buildSearchIndex())
      .then(setIndex)
      .catch(() => { loading.current = false; });
  }, [index]);

  const q = query.trim();
  const results = q && index ? searchEntries(index, q) : [];
  const show = open && !!q && !!index;

  useEffect(() => {
    const away = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', away);
    return () => document.removeEventListener('mousedown', away);
  }, []);

  useEffect(() => { list.current?.children[at]?.scrollIntoView({ block: 'nearest' }); }, [at]);

  const pick = (r: SearchEntry) => {
    navigate(r.path);
    setQuery('');
    setOpen(false);
    onClose?.();
  };

  const key = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // 注音選字時的 Enter、方向鍵不算
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Escape') { setOpen(false); e.currentTarget.blur(); return; }
    if (!show || !results.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      setAt((i) => (i + (e.key === 'ArrowDown' ? 1 : results.length - 1)) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[at]) pick(results[at]);
    }
  };

  return (
    <div ref={root} className="relative text-ink">
      <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" aria-hidden><circle cx={10.5} cy={10.5} r={6.5} /><path d="M15.5 15.5L21 21" /></svg>
      <input
        type="search"
        role="combobox"
        aria-label="搜尋全站"
        aria-expanded={show}
        aria-controls={id}
        aria-activedescendant={show && results.length ? `${id}-${at}` : undefined}
        autoComplete="off"
        value={query}
        onChange={(e) => { setQuery(e.target.value); setAt(0); setOpen(true); load(); }}
        onFocus={() => { load(); setOpen(true); }}
        onKeyDown={key}
        placeholder="找球場、技巧、選手"
        className="h-11 w-full rounded-full border-2 border-white bg-white pl-11 pr-4 text-[15px] placeholder:text-neutral-600 focus:border-ink focus:outline-none sm:w-52 [&::-webkit-search-cancel-button]:hidden"
      />
      {show && (
        <ul ref={list} id={id} role="listbox" aria-label="搜尋結果" className="absolute right-0 top-full z-50 mt-2 max-h-[min(460px,60vh)] w-full overflow-y-auto border-[3px] border-ink bg-white sm:w-[400px]">
          {results.map((r, i) => (
            <li key={r.path + r.title} id={`${id}-${i}`} role="option" aria-selected={i === at} onMouseEnter={() => setAt(i)} onClick={() => pick(r)} className={`flex cursor-pointer items-start justify-between gap-3 border-b border-neutral-300 px-4 py-3 last:border-b-0 ${i === at ? 'bg-ball' : ''}`}>
              <span className="min-w-0"><b className="block text-[17px] leading-snug">{r.title}</b><span className="line-clamp-1 text-[15px]">{r.description}</span></span>
              <span className="flex-none text-[15px] font-bold">{r.category}</span>
            </li>
          ))}
          {!results.length && <li className="px-4 py-4 text-[17px]">找不到「{q}」，換個詞試試，例如縣市或技巧名稱。</li>}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;
