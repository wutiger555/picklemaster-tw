import type { Paddle } from '../../data/paddleDatabase';

export const RATINGS: { key: keyof Paddle['rating']; label: string; what: string }[] = [
  { key: 'power', label: '力量', what: '同樣揮速下，球出去多快。' },
  { key: 'control', label: '控球', what: '落點好不好拿捏，網前小球最有感。' },
  { key: 'spin', label: '旋轉', what: '拍面抓球的能力，發球和下切會更彎。' },
  { key: 'forgiveness', label: '容錯', what: '沒打在正中間，球還過不過得去。' },
];

/** 四項分數：線是場線，球停在分數上（從 60 分畫起） */
const RatingBars = ({ rating, explain }: { rating: Paddle['rating']; explain?: boolean }) => (
  <dl className="space-y-3">
    {RATINGS.map(({ key, label, what }) => {
      const pct = Math.max(2, ((rating[key] - 60) / 40) * 100);
      return (
        <div key={key}>
          <div className="flex items-center gap-3">
            <dt className="w-[2.4em] shrink-0 font-bold">{label}</dt>
            <dd className="flex flex-1 items-center gap-3">
              <span aria-hidden className="relative h-6 flex-1">
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-current opacity-20" />
                <span className="absolute left-0 top-1/2 h-[5px] -translate-y-1/2 bg-current transition-[width] duration-300" style={{ width: `${pct}%` }} />
                <span className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[2.5px] border-ink bg-ball transition-[left] duration-300" style={{ left: `${pct}%` }} />
              </span>
              <span className="w-8 shrink-0 text-right font-round text-xl tabular-nums">{Math.round(rating[key])}</span>
            </dd>
          </div>
          {explain && <p className="pl-[3.2em] text-[15px] text-neutral-600">{what}</p>}
        </div>
      );
    })}
  </dl>
);

export default RatingBars;
