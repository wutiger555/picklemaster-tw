import { useEffect, useMemo, useState } from 'react';
import { PLAYBOOK, PLAYBOOK_CATEGORIES, type PlaybookCategory, type PlaybookScenario } from '../data/playbookData';
import { PLAYBOOK_BOARDS, PLAYBOOK_CUES } from '../data/boards';
import CourtBoard from '../components/board/CourtBoard';
import Chips from '../components/common/Chips';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';

type Level = PlaybookScenario['level'];
const LEVELS: Level[] = ['新手必備', '中階關鍵', '進階武器'];

/** 左邊選情境，右邊戰術板就播給你看；手機上直接在該情境下方展開 */
const Detail = ({ s }: { s: PlaybookScenario }) => {
  const board = PLAYBOOK_BOARDS[s.id];
  const cues = PLAYBOOK_CUES[s.id];
  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,330px)_1fr] xl:gap-8">
      {board ? (
        <CourtBoard board={board} label={`戰術示意：${s.scenario}`} className="mx-auto w-full max-w-[360px]" />
      ) : (
        cues && (
          <ul className="grid content-start gap-3">
            {cues.map((c) => (
              <li key={c} className="bg-ball px-5 py-6 font-round text-[26px] leading-tight">
                {c}
              </li>
            ))}
          </ul>
        )
      )}
      <div className="space-y-5 text-[17px] leading-relaxed">
        <div>
          <h3 className="font-round text-xl">這樣回</h3>
          <p className="mt-1.5 font-bold">{s.bestResponse}</p>
        </div>
        {!!s.alternativeResponses?.length && (
          <div>
            <h3 className="font-round text-xl">也可以</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-turf">
              {s.alternativeResponses.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        )}
        <div>
          <h3 className="font-round text-xl">為什麼會這樣</h3>
          <p className="mt-1.5 text-neutral-700">{s.whyHappens}</p>
        </div>
        {s.proExample && (
          <div>
            <h3 className="font-round text-xl">職業選手怎麼做</h3>
            <p className="mt-1.5 text-neutral-700">{s.proExample}</p>
          </div>
        )}
      </div>
    </div>
  );
};

const useWide = () => {
  const [wide, setWide] = useState(() => window.matchMedia('(min-width: 1024px)').matches);
  useEffect(() => {
    const m = window.matchMedia('(min-width: 1024px)');
    const on = () => setWide(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return wide;
};

const Playbook = () => {
  const [category, setCategory] = useState<'all' | PlaybookCategory>('all');
  const [level, setLevel] = useState<'all' | Level>('all');
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState<string | null>(null);
  const wide = useWide();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PLAYBOOK.filter(
      (s) => (category === 'all' || s.category === category) && (level === 'all' || s.level === level) && (!q || s.scenario.toLowerCase().includes(q) || s.bestResponse.toLowerCase().includes(q)),
    );
  }, [category, level, search]);

  const groups = PLAYBOOK_CATEGORIES.map((c) => ({ c, items: filtered.filter((s) => s.category === c) })).filter((g) => g.items.length);
  const ordered = groups.flatMap((g) => g.items);
  // 寬螢幕右側永遠有一個情境；手機則等使用者點開
  const current = ordered.find((s) => s.id === openId) ?? (wide ? ordered[0] : undefined);

  return (
    <div className="bg-white">
      <SEOHead page="playbook" />
      <PageHero title="匹克球戰術板" lead="對方這樣打，我該怎麼辦？選一個情境，看站位和球路怎麼走。">
        <input
          type="search"
          aria-label="搜尋情境"
          placeholder="搜尋：反手、高吊、左撇子"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-12 w-full max-w-md rounded-full border-2 border-white bg-white px-5 text-base text-ink outline-none placeholder:text-neutral-500 focus-visible:ring-4 focus-visible:ring-ball"
        />
      </PageHero>

      <div className="container mx-auto max-w-6xl px-4 py-6 md:py-10">
        <div className="space-y-2.5">
          <Chips
            label="分類"
            value={category}
            onChange={setCategory}
            options={[{ value: 'all' as const, label: '全部', count: PLAYBOOK.length }, ...PLAYBOOK_CATEGORIES.map((c) => ({ value: c, label: c, count: PLAYBOOK.filter((s) => s.category === c).length })).filter((o) => o.count)]}
          />
          <Chips label="程度" value={level} onChange={setLevel} options={[{ value: 'all' as const, label: '全部程度' }, ...LEVELS.map((l) => ({ value: l, label: l }))]} />
        </div>

        {!ordered.length && <p className="py-16 text-lg">沒有符合的情境。換個關鍵字，或把分類改回「全部」。</p>}

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-12">
          <div>
            {groups.map((g) => (
              <section key={g.c} className="mb-7">
                <h2 className="border-b-2 border-ink pb-1.5 font-round text-xl">{g.c}</h2>
                <ul>
                  {g.items.map((s) => {
                    const on = current?.id === s.id;
                    return (
                      <li key={s.id} className="border-b border-neutral-200">
                        <button
                          type="button"
                          aria-expanded={wide ? undefined : on}
                          aria-pressed={wide ? on : undefined}
                          onClick={() => setOpenId(on && !wide ? null : s.id)}
                          className={`flex w-full items-start gap-3 px-3 py-3 text-left text-[17px] leading-snug transition-colors ${on ? 'bg-ball font-bold' : 'hover:bg-neutral-100'}`}
                        >
                          <span aria-hidden className="mt-1.5 flex shrink-0 gap-0.5">
                            {LEVELS.map((l, i) => (
                              <span key={l} className={`h-2 w-2 rounded-full border border-ink ${i <= LEVELS.indexOf(s.level) ? 'bg-ink' : ''}`} />
                            ))}
                          </span>
                          <span>
                            {s.scenario}
                            <span className="sr-only">，{s.level}</span>
                          </span>
                        </button>
                        {!wide && on && (
                          <div className="pb-7 pt-4">
                            <Detail s={s} />
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
          {wide && current && (
            <div className="sticky top-24 self-start">
              <h2 className="mb-5 font-round text-[28px] leading-tight">{current.scenario}</h2>
              <Detail key={current.id} s={current} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Playbook;
