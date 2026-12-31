import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { TECHNIQUES, TECHNIQUE_CATEGORIES, TECHNIQUE_LEVELS, type TechniqueCategory, type TechniqueLevel } from '../data/techniquesData';
import { TECHNIQUE_BOARDS } from '../data/boards';
import CourtBoard from '../components/board/CourtBoard';
import Chips from '../components/common/Chips';
import LevelBalls from '../components/common/LevelBalls';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';

const Techniques = () => {
  const [category, setCategory] = useState<'all' | TechniqueCategory>('all');
  const [level, setLevel] = useState<'all' | TechniqueLevel>('all');
  const filtered = useMemo(() => TECHNIQUES.filter((t) => (category === 'all' || t.category === category) && (level === 'all' || t.level === level)), [category, level]);

  return (
    <div className="bg-white">
      <SEOHead page="techniques" />
      <PageHero title="匹克球技巧百科" lead={`${TECHNIQUES.length} 招的球路、步驟、常見錯誤與練習菜單。先看圖，再決定要練哪一招。`} />
      <div className="container mx-auto max-w-6xl px-4 py-6 md:py-10">
        <div className="space-y-2.5">
          <Chips label="分類" value={category} onChange={setCategory} options={[{ value: 'all' as const, label: '全部' }, ...TECHNIQUE_CATEGORIES.filter((c) => TECHNIQUES.some((t) => t.category === c)).map((c) => ({ value: c, label: c }))]} />
          <Chips label="程度" value={level} onChange={setLevel} options={[{ value: 'all' as const, label: '全部程度' }, ...TECHNIQUE_LEVELS.filter((l) => TECHNIQUES.some((t) => t.level === l)).map((l) => ({ value: l, label: l }))]} />
        </div>
        {!filtered.length && <p className="py-16 text-lg">這個組合沒有技巧。換一個程度，或把分類改回「全部」。</p>}
        <ul className="mt-7 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => (
            <li key={t.slug}>
              <Link to={`/techniques/${t.slug}`} className="group block">
                <CourtBoard board={TECHNIQUE_BOARDS[t.slug]} layout="landscape" still label={`${t.name}的站位與球路`} className="overflow-hidden ring-ball transition-shadow group-hover:ring-4" />
                <div className="mt-3 flex items-center justify-between gap-3">
                  <h2 className="font-round text-[22px] leading-tight underline-offset-4 group-hover:underline">{t.name}</h2>
                  <LevelBalls value={t.difficulty} />
                </div>
                <p className="mt-1 leading-relaxed text-neutral-700">{t.tagline}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Techniques;
