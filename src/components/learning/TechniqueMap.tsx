import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { TECHNIQUES, TECHNIQUE_LEVELS, type TechniqueLevel } from '../../data/techniquesData';
import { TECHNIQUE_BOARDS, type Pt } from '../../data/boards';
import CourtBoard, { CourtLines } from '../board/CourtBoard';
import Chips from '../common/Chips';
import LevelBalls from '../common/LevelBalls';

/** 技巧地圖：你站在哪裡，就會用到哪一招。左邊選位置，右邊播那一招。 */

// 站位（英尺）；網子在 y=22，我方底線在 y=44
const SPOT: Record<string, { at: Pt; short: string }> = {
  erne: { at: [-0.9, 25.2], short: 'ERNE' },
  atp: { at: [20.9, 25.2], short: 'ATP' },
  volley: { at: [5, 29.2], short: '截擊' },
  dink: { at: [15, 29.2], short: '軟球' },
  reset: { at: [10, 32.7], short: '重置球' },
  'backhand-drive': { at: [4.8, 36.2], short: '反手抽球' },
  'forehand-drive': { at: [15.2, 36.2], short: '正手抽球' },
  'third-shot-drop': { at: [10, 39.6], short: '第三球下切' },
  'return-of-serve': { at: [4.6, 43], short: '接發球' },
  serve: { at: [15.4, 43], short: '發球' },
  stacking: { at: [4.8, 46.8], short: '疊站' },
  'continental-grip': { at: [15.2, 46.8], short: '握拍' },
};

const M = 4.6;
const TOP = 19.6; // 只畫網子附近到我方底線外
const VW = (20 + 2 * M) * 10;
const VH = (44 + M + 1.2 - TOP) * 10;
const pct = ([x, y]: Pt) => ({ left: `${(((x + M) * 10) / VW) * 100}%`, top: `${(((y - TOP) * 10) / VH) * 100}%` });

const TechniqueMap = () => {
  const [level, setLevel] = useState<'all' | TechniqueLevel>('all');
  const [slug, setSlug] = useState('dink');
  const detail = useRef<HTMLDivElement>(null);
  const t = useMemo(() => TECHNIQUES.find((x) => x.slug === slug)!, [slug]);
  const board = TECHNIQUE_BOARDS[slug];

  const pick = (s: string) => {
    setSlug(s);
    // 手機上示範在地圖下方，選了就帶過去
    if (window.matchMedia('(max-width: 1023px)').matches) {
      requestAnimationFrame(() => {
        const el = detail.current;
        if (!el) return;
        const y = el.getBoundingClientRect().top + window.scrollY - 80;
        const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
        if (lenis) lenis.scrollTo(y);
        else window.scrollTo({ top: y });
      });
    }
  };

  return (
    <div>
      <Chips
        label="程度"
        value={level}
        onChange={setLevel}
        options={[{ value: 'all' as const, label: '全部程度' }, ...TECHNIQUE_LEVELS.filter((l) => TECHNIQUES.some((x) => x.level === l)).map((l) => ({ value: l, label: l }))]}
      />
      <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,470px)_1fr] lg:gap-12">
        <div className="relative self-start" role="group" aria-label="在球場上選一個技巧">
          <svg viewBox={`0 ${(TOP + M) * 10} ${VW} ${VH}`} className="block w-full" aria-hidden>
            <rect y={(TOP + M) * 10} width={VW} height={VH} className="fill-turf" />
            <CourtLines layout="portrait" />
          </svg>
          {TECHNIQUES.map((x) => {
            const s = SPOT[x.slug];
            if (!s) return null;
            const on = x.slug === slug;
            const dim = level !== 'all' && x.level !== level;
            return (
              <button
                key={x.slug}
                type="button"
                aria-pressed={on}
                onClick={() => pick(x.slug)}
                style={pct(s.at)}
                className={`absolute flex h-11 -translate-x-1/2 -translate-y-1/2 items-center whitespace-nowrap rounded-full border-2 border-ink px-2.5 text-[15px] font-bold transition-[transform,background-color,opacity] duration-200 sm:px-3.5 ${
                  on ? 'z-10 scale-110 bg-ball text-ink' : 'bg-white text-ink hover:bg-ball'
                } ${dim && !on ? 'opacity-35' : ''}`}
              >
                {s.short}
              </button>
            );
          })}
        </div>

        <div ref={detail}>
          <CourtBoard board={board} layout="landscape" label={`${t.name}示範`} />
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <h2 className="font-round text-[28px] leading-tight">{t.name}</h2>
            <LevelBalls value={t.difficulty} />
            <span className="text-[15px] text-neutral-600">
              {t.level}，約 {t.timeToLearn}學會
            </span>
          </div>
          <p className="mt-2 text-lg leading-relaxed text-neutral-700">{t.tagline}</p>
          <Link to={`/techniques/${t.slug}`} className="mt-4 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
            看動作拆解與練習
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TechniqueMap;
