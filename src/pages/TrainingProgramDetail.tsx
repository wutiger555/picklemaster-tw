import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { getProgramBySlug, TRAINING_PROGRAMS } from '../data/trainingProgramsData';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import { plainText } from '../utils/plainText';

const TrainingProgramDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const program = slug ? getProgramBySlug(slug) : undefined;
  const [activeWeek, setActiveWeek] = useState(0);
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  // Load completion progress from localStorage
  useEffect(() => {
    if (!program) return;
    const saved = localStorage.getItem(`pickle-progress-${program.slug}`);
    if (saved) {
      try {
        setCompleted(new Set(JSON.parse(saved)));
      } catch {/* ignore */}
    }
  }, [program]);

  useEffect(() => {
    if (!program) return;
    // HowTo schema
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: program.title,
      description: program.subtitle,
      totalTime: `P${program.duration.replace(/[^\d]/g, '') || '4'}W`,
      tool: program.equipment.map(e => ({ '@type': 'HowToTool', name: e })),
      step: program.weeks.map((w, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: `第 ${w.week} 週：${w.theme}`,
        text: w.goals.join('、'),
      })),
    };
    const old = document.querySelector('script[data-structured="program"]');
    if (old) old.remove();
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.setAttribute('data-structured', 'program');
    s.textContent = JSON.stringify(schema);
    document.head.appendChild(s);
    return () => { s.remove(); };
  }, [program]);

  if (!program) return <Navigate to="/training-programs" replace />;

  const week = program.weeks[activeWeek];

  const toggleComplete = (key: string) => {
    const next = new Set(completed);
    if (next.has(key)) next.delete(key); else next.add(key);
    setCompleted(next);
    localStorage.setItem(`pickle-progress-${program.slug}`, JSON.stringify([...next]));
  };

  const totalDrills = program.weeks.reduce((sum, w) => sum + w.days.reduce((s2, d) => s2 + d.drills.length, 0), 0);
  const keysOf = (w: (typeof program.weeks)[number]) => w.days.flatMap((d, di) => d.drills.map((_, dri) => `w${w.week}-d${di}-dr${dri}`));
  const goWeek = (i: number) => {
    setActiveWeek(i);
    document.getElementById('week')?.scrollIntoView({ block: 'start' });
  };

  // 同焦點/同程度優先的其他菜單（消除頁面死路、強化內部連結）
  const otherPrograms = TRAINING_PROGRAMS
    .filter(p => p.slug !== program.slug)
    .sort((a, b) => {
      const aRel = (a.focus === program.focus ? 2 : 0) + (a.level === program.level ? 1 : 0);
      const bRel = (b.focus === program.focus ? 2 : 0) + (b.level === program.level ? 1 : 0);
      return bRel - aRel;
    })
    .slice(0, 3);

  return (
    <div className="bg-white">
      <SEOHead
        customTitle={`${program.title} | 匹克球訓練菜單`}
        customDescription={`${program.subtitle} - ${program.duration} 系統化訓練計劃，每週逐日詳細安排。`}
      />

      <PageHero title={program.title} lead={plainText(program.subtitle)}>
        <p className="text-xl font-bold">
          {program.duration}，{program.weeklyHours}
        </p>
      </PageHero>

      <div className="container mx-auto max-w-6xl px-4 pb-20 pt-10 md:pt-14">
        <dl className="grid gap-x-10 border-t-[3px] border-ink md:grid-cols-3">
          {[
            ['開始前要會', program.prerequisite],
            ['練完會到哪', program.outcome],
            ['要帶什麼', program.equipment.join('、')],
          ].map(([k, v]) => (
            <div key={k} className="border-b border-neutral-300 py-4 md:border-0">
              <dt className="font-round text-xl">{k}</dt>
              <dd className="mt-1 text-[17px] leading-relaxed">{plainText(v)}</dd>
            </div>
          ))}
        </dl>

        <h2 id="week" className="mt-14 scroll-mt-28 font-round text-[36px] leading-[1.1] md:text-[56px]">
          一週一週練
        </h2>
        <p className="mt-2 text-[17px]">
          練完就打勾，下次回來還在。{completed.size > 0 && `已經練了 ${completed.size} 項，全部 ${totalDrills} 項。`}
        </p>
        {/* 每週一顆球，練多少就填多滿 */}
        <div className="mt-6 flex flex-wrap gap-x-3 gap-y-4 md:gap-x-6" role="group" aria-label="第幾週">
          {program.weeks.map((w, i) => {
            const keys = keysOf(w);
            const part = keys.filter((k) => completed.has(k)).length / keys.length;
            const on = i === activeWeek;
            return (
              <button key={w.week} type="button" aria-pressed={on} aria-label={`第 ${w.week} 週，練了 ${Math.round(part * 100)}%`} onClick={() => setActiveWeek(i)} className="group w-[72px] text-center">
                <span className={`mx-auto block h-16 w-16 rounded-full border-ink ${on ? 'border-[6px]' : 'border-[3px]'} group-hover:border-deck`} style={{ background: `linear-gradient(to top, #E4F03F ${part * 100}%, #fff ${part * 100}%)` }} />
                <span className={`mt-1.5 inline-block text-[15px] font-bold ${on ? 'underline decoration-[3px] underline-offset-4' : ''}`}>第 {w.week} 週</span>
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-x-14 gap-y-10 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="self-start bg-turf p-6 text-white lg:sticky lg:top-28">
            <h3 className="font-round text-[30px] leading-tight">{plainText(week.theme)}</h3>
            <ul className="mt-5 space-y-3 text-[17px] leading-relaxed">
              {week.goals.map((g) => (
                <li key={g} className="flex gap-3">
                  <span aria-hidden className="mt-[7px] h-3.5 w-3.5 shrink-0 rounded-full border-2 border-ink bg-ball" />
                  {plainText(g)}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t-2 border-white/50 pt-4 leading-relaxed">
              <strong className="block text-[17px]">這週過關的標準</strong>
              {plainText(week.weeklyCheckpoint)}
            </p>
          </aside>
          <div className="space-y-12">
            {week.days.map((day, di) => (
              <section key={di}>
                <div className="flex flex-wrap items-baseline gap-x-4 border-b-[3px] border-ink pb-3">
                  <h3 className="font-round text-[28px] leading-tight">{day.day}</h3>
                  <p className="text-[17px]">
                    {plainText(day.sessionType)}，{day.totalTime}
                  </p>
                </div>
                {day.drills.map((drill, dri) => {
                  const key = `w${week.week}-d${di}-dr${dri}`;
                  const done = completed.has(key);
                  return (
                    <label key={key} className="flex cursor-pointer gap-4 border-b border-neutral-300 py-4 hover:bg-kitchen-light">
                      <input type="checkbox" checked={done} onChange={() => toggleComplete(key)} className="peer sr-only" />
                      <span aria-hidden className={`mt-0.5 h-8 w-8 shrink-0 rounded-full border-[3px] border-ink transition-colors peer-focus-visible:ring-4 peer-focus-visible:ring-deck ${done ? 'bg-ball' : 'bg-white'}`} />
                      <span className="min-w-0 text-[17px] leading-relaxed">
                        <span className="block text-lg font-bold">{plainText(drill.name)}</span>
                        <span className="block font-bold text-turf">
                          {drill.duration}
                          {drill.reps && `，${drill.reps}`}
                        </span>
                        {plainText(drill.description)}
                      </span>
                    </label>
                  );
                })}
              </section>
            ))}
            <div className="flex flex-wrap gap-3">
              {activeWeek > 0 && (
                <button type="button" onClick={() => goWeek(activeWeek - 1)} className="h-12 rounded-full bg-neutral-100 px-6 text-[17px] font-bold hover:bg-ball">
                  上一週
                </button>
              )}
              {activeWeek < program.weeks.length - 1 ? (
                <button type="button" onClick={() => goWeek(activeWeek + 1)} className="h-12 rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
                  下一週
                </button>
              ) : (
                <Link to="/courts" className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
                  練完了，找球場打
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="bg-kitchen-light">
        <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
          <h2 className="mb-6 font-round text-[32px] leading-tight md:text-[44px]">其他菜單</h2>
          <ul className="grid gap-1 md:grid-cols-3">
            {otherPrograms.map((p) => (
              <li key={p.slug}>
                <Link to={`/training-programs/${p.slug}`} className="flex h-full min-h-[150px] flex-col justify-end bg-turf p-5 text-white hover:bg-ball hover:text-ink">
                  <span className="font-round text-[26px] leading-tight">{p.title}</span>
                  <span className="mt-1.5">
                    {p.level}，{p.duration}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
};

export default TrainingProgramDetail;
