import { useState } from 'react';
import { RATING_TIERS } from '../../data/ratingsData';

/**
 * DUPR 階梯：拖滑桿或點一階，看那一級打得到什麼、下一級要補什麼。
 */
const START = [1, 2.5, 3, 3.5, 4, 4.5, 5.5];
const MIN = 1;
const MAX = 8;
const tierOf = (v: number) => START.reduce((a, s, i) => (v >= s ? i : a), 0);
const pos = (v: number) => ((v - MIN) / (MAX - MIN)) * 100;

const RatingLadder = () => {
  const [v, setV] = useState(3);
  const i = tierOf(v);
  const t = RATING_TIERS[i];

  return (
    <div>
      <div className="flex h-44 items-end gap-1 sm:h-60 sm:gap-1.5">
        {RATING_TIERS.map((x, k) => (
          <button
            key={x.range}
            type="button"
            aria-pressed={k === i}
            onClick={() => setV(START[k])}
            style={{ height: `${28 + k * 12}%` }}
            className={`relative flex flex-1 flex-col items-center justify-start overflow-hidden border-2 border-b-0 border-ink pt-2 transition-colors sm:pt-3 ${k === i ? 'bg-ball' : k < i ? 'bg-turf text-white' : 'bg-white hover:bg-neutral-100'}`}
          >
            <span className="font-round text-sm leading-tight sm:text-xl">{x.level}</span>
            <span className="mt-0.5 hidden text-sm tabular-nums sm:block">{x.range}</span>
          </button>
        ))}
      </div>
      <div className="relative border-t-4 border-ink pt-4">
        <label className="block">
          <span className="sr-only">DUPR 分數</span>
          <input type="range" min={MIN} max={MAX} step={0.1} value={v} onChange={(e) => setV(+e.target.value)} aria-valuetext={`${v.toFixed(1)}，${t.level}`} className="ball-range w-full" style={{ '--fill': `${pos(v)}%` } as React.CSSProperties} />
        </label>
        <div className="mt-1 flex justify-between text-sm tabular-nums text-neutral-600" aria-hidden>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <span key={n} className="w-7 text-center">
              {n}
            </span>
          ))}
        </div>
      </div>

      {RATING_TIERS.map((t, k) => {
        const next = RATING_TIERS[k + 1];
        return (
          <div key={t.range} hidden={k !== i} className={k === i ? 'mt-8 grid gap-8 md:grid-cols-[minmax(0,240px)_1fr_1fr] md:gap-10' : ''}>
            <div>
              <p className="font-round text-7xl tabular-nums leading-none">{k === i ? v.toFixed(1) : t.range}</p>
              <p className="mt-2 font-round text-[28px]">{t.level}</p>
            </div>
            <div>
              <p className="text-lg leading-relaxed">{t.description}</p>
              <p className="mt-3 text-neutral-600">像這樣的人：{t.typicalPlayer}</p>
              <ul className="mt-4 space-y-2">
                {t.skills.map((s) => (
                  <li key={s} className="flex items-start gap-3 font-bold">
                    <span aria-hidden className="mt-1.5 h-4 w-4 shrink-0 rounded-full border-2 border-ink bg-ball" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            {next ? (
              <div className="bg-kitchen-light p-5">
                <h3 className="font-round text-xl">
                  想到{next.level}（{next.range}）
                </h3>
                <ul className="mt-3 space-y-2">
                  {next.skills.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <span aria-hidden className="mt-1.5 h-4 w-4 shrink-0 rounded-full border-2 border-ink" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="bg-kitchen-light p-5">
                <h3 className="font-round text-xl">已經是最上面一級</h3>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default RatingLadder;
