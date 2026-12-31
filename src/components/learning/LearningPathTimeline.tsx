import { useState } from 'react';
import { learningPaths } from '../../data/learning-modules';

const DONE_KEY = 'pm-learning-done';
const loadDone = (): Set<string> => {
  try {
    const v: unknown = JSON.parse(localStorage.getItem(DONE_KEY) ?? '[]');
    return new Set(Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []);
  } catch {
    return new Set();
  }
};
/** 標題裡的「第一章：」跟清單順序重複，畫面上拿掉 */
const short = (title: string) => title.replace(/^第.+?章：/, '');

/** 課程進度：上完一課，那一課的球就變成黃色 */
export default function LearningPathTimeline() {
  const [done, setDone] = useState(loadDone);
  const [id, setId] = useState(() => (learningPaths.find((p) => p.lessons.some((l) => !loadDone().has(l.id))) ?? learningPaths[0]).id);
  const path = learningPaths.find((p) => p.id === id)!;
  const n = path.lessons.filter((l) => done.has(l.id)).length;

  const toggle = (lesson: string) => {
    const next = new Set(done);
    if (!next.delete(lesson)) next.add(lesson);
    setDone(next);
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify([...next]));
    } catch {
      // 無痕模式存不了就只留在這次瀏覽
    }
  };

  return (
    <div>
      <div className="grid gap-1 sm:grid-cols-3" role="group" aria-label="程度">
        {learningPaths.map((p) => {
          const k = p.lessons.filter((l) => done.has(l.id)).length;
          return (
            <button key={p.id} type="button" aria-pressed={p.id === id} onClick={() => setId(p.id)} className={`p-5 text-left ${p.id === id ? 'bg-ball' : 'bg-turf text-white hover:bg-turf-dark'}`}>
              <span className="block font-round text-[28px] leading-tight">{p.level}</span>
              <span className="mt-1 block">
                {p.totalDuration}，{p.lessons.length} 課{k > 0 && `，上完 ${k} 課`}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-10 max-w-[36em] text-[19px] leading-[1.75]">{path.storyIntro}</p>
      <div className="mt-6 flex flex-wrap items-center gap-2" role="img" aria-label={`上完 ${n} 課，共 ${path.lessons.length} 課`}>
        {path.lessons.map((l) => (
          <span key={l.id} className={`h-6 w-6 rounded-full border-[3px] border-ink transition-colors ${done.has(l.id) ? 'bg-ball' : 'bg-white'}`} />
        ))}
        <span className="ml-2 font-round text-xl">{n === path.lessons.length ? '全部上完了' : `還有 ${path.lessons.length - n} 課`}</span>
      </div>

      <ol className="mt-8 border-t-[3px] border-ink">
        {path.lessons.map((l) => {
          const on = done.has(l.id);
          return (
            <li key={l.id} className="grid grid-cols-[48px_1fr] gap-x-3 border-b border-neutral-300 md:gap-x-6">
              <button type="button" aria-pressed={on} aria-label={`${short(l.title)}，${on ? '改成還沒上' : '標記上完了'}`} onClick={() => toggle(l.id)} className="group grid h-[76px] w-12 place-items-center">
                <span className={`grid h-10 w-10 place-items-center rounded-full border-[3px] border-ink transition-colors ${on ? 'bg-ball' : 'bg-white group-hover:bg-kitchen-light'}`}>
                  {on && (
                    <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden>
                      <path d="M4 10.5l4 4L16 6" fill="none" stroke="#10263D" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
              </button>
              <details className="group min-w-0">
                <summary className="flex min-h-[76px] cursor-pointer list-none flex-wrap items-center gap-x-5 gap-y-0.5 py-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-round text-[24px] leading-tight group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{short(l.title)}</h3>
                  <span className="text-neutral-600">{l.duration}</span>
                </summary>
                <div className="pb-8">
                  <p className="text-[17px] leading-relaxed">{l.description}</p>
                  {l.keyPoints && (
                    <ul className="mt-3 grid gap-x-10 gap-y-1.5 text-[17px] leading-relaxed md:grid-cols-2">
                      {l.keyPoints.map((k) => (
                        <li key={k} className="flex gap-3">
                          <span aria-hidden className="mt-[9px] h-2.5 w-2.5 shrink-0 rounded-full bg-turf" />
                          {k}
                        </li>
                      ))}
                    </ul>
                  )}
                  {l.content && <div className="mt-8">{l.content}</div>}
                </div>
              </details>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
