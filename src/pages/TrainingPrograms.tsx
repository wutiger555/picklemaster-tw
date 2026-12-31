import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { TRAINING_PROGRAMS, PROGRAM_LEVELS, type ProgramLevel } from '../data/trainingProgramsData';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import Chips from '../components/common/Chips';

const LONGEST = Math.max(...TRAINING_PROGRAMS.map((p) => parseInt(p.duration)));

/** 每套課表畫成一排球，一顆是一週：要投入多久，看一眼就知道 */
const TrainingPrograms = () => {
  const [level, setLevel] = useState<'全部' | ProgramLevel>('全部');
  const list = useMemo(() => TRAINING_PROGRAMS.filter((p) => level === '全部' || p.level === level), [level]);

  return (
    <>
      <SEOHead page="training-programs" />
      <PageHero title="匹克球訓練菜單" lead={`${TRAINING_PROGRAMS.length} 套課表，每週每天練什麼都排好了。一顆球是一週，照著打勾就好。`} />
      <div className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
        <Chips
          label="程度"
          value={level}
          onChange={setLevel}
          options={[{ value: '全部', label: '全部', count: TRAINING_PROGRAMS.length }, ...PROGRAM_LEVELS.map((l) => ({ value: l, label: l, count: TRAINING_PROGRAMS.filter((p) => p.level === l).length })).filter((o) => o.count)]}
        />
        <ul className="mt-6 border-t-[3px] border-ink">
          {list.map((p) => {
            const weeks = parseInt(p.duration);
            return (
              <li key={p.slug} className="border-b border-neutral-300">
                <Link to={`/training-programs/${p.slug}`} className="group block py-7 md:py-9">
                  <span className="grid gap-x-10 gap-y-4 md:grid-cols-[1fr_1fr] md:items-end">
                    <span>
                      <span className="block font-round text-[28px] leading-[1.15] group-hover:underline group-hover:decoration-[3px] group-hover:underline-offset-[6px] md:text-[38px]">{p.title}</span>
                      <span className="mt-2 block text-[17px] leading-relaxed">{p.subtitle}</span>
                    </span>
                    <span className="block md:pb-1">
                      <span className="block text-[17px] leading-relaxed">
                        <strong>練完可以：</strong>
                        {p.outcome}
                      </span>
                    </span>
                  </span>
                  {/* 場線上的球 */}
                  <span className="relative mt-6 block h-12 bg-deck" aria-label={`${weeks} 週，每週 ${p.weeklyHours}`} role="img">
                    <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 bg-white" />
                    <span className="absolute inset-y-0 left-0 flex items-center" style={{ width: `${(weeks / LONGEST) * 68}%` }}>
                      {Array.from({ length: weeks }, (_, i) => (
                        <span key={i} className="flex flex-1 justify-center">
                          <span className="h-[18px] w-[18px] rounded-full border-2 border-ink bg-ball transition-transform duration-300 group-hover:-translate-y-2 md:h-6 md:w-6" style={{ transitionDelay: `${i * 35}ms` }} />
                        </span>
                      ))}
                    </span>
                    <span className="absolute right-0 top-0 flex h-full items-center bg-ink px-3 text-[15px] font-bold tabular-nums text-white md:px-4">
                      {p.duration}，每週 {p.weeklyHours}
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

export default TrainingPrograms;
