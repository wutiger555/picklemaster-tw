import { Link } from 'react-router-dom';
import type { Occurrence } from '../../utils/fixedSessions';
import { courtSlug } from '../../utils/slugify';
import { hm, tp } from './playFormat';

interface Props {
  o: Occurrence;
  count: number;
  mine: boolean;
  busy?: boolean;
  onToggle: () => void;
  canHost: boolean;
  now: number;
}

/** 時間軸從早上 6 點畫到半夜 12 點 */
const FROM = 6;
const TO = 24;
const at = (h: number) => `${Math.min(100, Math.max(0, ((h - FROM) / (TO - FROM)) * 100))}%`;
const hour = (ms: number) => {
  const t = tp(ms);
  return t.hh + t.mm / 60;
};
const GRID = 'md:grid md:grid-cols-[minmax(0,1.05fr)_minmax(0,1.4fr)_132px] md:gap-x-8';

/** 時間刻度；是今天的話，標出現在幾點 */
export const DayAxis = ({ now }: { now?: number }) => (
  <div className={`${GRID} border-b-[3px] border-ink pb-2`} aria-hidden>
    <span className="hidden md:block" />
    <div className="relative h-7">
      {[6, 9, 12, 15, 18, 21, 24].map((h) => (
        <span key={h} className={`absolute text-[15px] tabular-nums ${h === FROM ? '' : h === TO ? '-translate-x-full' : '-translate-x-1/2'}`} style={{ left: at(h) }}>
          {h}
        </span>
      ))}
      {now !== undefined && now >= FROM && <span className="absolute -bottom-[17px] h-4 w-4 -translate-x-1/2 rounded-full border-[3px] border-ink bg-ball" style={{ left: at(now) }} />}
    </div>
  </div>
);

// 固定球敘的一場：畫在時間軸上。人數是真的有人按了才會增加，沒有人按就老實說。
export default function SessionCard({ o, count, mine, busy, onToggle, canHost, now }: Props) {
  const s = o.session;
  const live = o.times.some((t) => t.startsAt <= now && now < t.endsAt);
  return (
    <article className={`${GRID} items-center border-b border-neutral-300 py-5`}>
      <div className="min-w-0">
        <h3 className="text-xl font-bold leading-snug">
          <Link to={`/courts/${courtSlug(s.courtId)}/`} className="hover:underline hover:decoration-2 hover:underline-offset-4">
            {s.courtName}
          </Link>
        </h3>
        <p className="mt-0.5">
          {s.city}
          {s.district ?? ''}
          {s.organizer && `，找 ${s.organizer}`}
        </p>
      </div>
      <div className="mt-3 md:mt-0">
        <div className="relative h-11 bg-neutral-100">
          {[9, 12, 15, 18, 21].map((h) => (
            <span key={h} aria-hidden className="absolute inset-y-0 w-px bg-neutral-300" style={{ left: at(h) }} />
          ))}
          {o.times.map((t) => {
            const a = hour(t.startsAt);
            const b = hour(t.endsAt) || 24;
            const on = t.startsAt <= now && now < t.endsAt;
            return (
              <span
                key={t.startsAt}
                className={`absolute inset-y-0 flex items-center justify-center overflow-visible whitespace-nowrap border-[3px] border-ink text-[15px] font-bold tabular-nums ${on ? 'bg-ball' : 'bg-kitchen'}`}
                style={{ left: at(a), width: `calc(${at(b)} - ${at(a)})` }}
              >
                {b - a >= 4 && <span className="hidden md:inline">{`${hm(t.startsAt)} 到 ${hm(t.endsAt)}`}</span>}
              </span>
            );
          })}
        </div>
        <p className="mt-1.5 text-[15px]">
          {live && <strong>現在有人在打，</strong>}
          {o.times.map((t) => `${hm(t.startsAt)} 到 ${hm(t.endsAt)}`).join('、')}
          {s.verified && `，${Number(s.verified.slice(5, 7))} 月 ${Number(s.verified.slice(8))} 日查證`}
        </p>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 md:mt-0 md:block md:text-center">
        <button type="button" onClick={onToggle} disabled={busy} aria-pressed={mine} className={`h-11 rounded-full px-5 text-[17px] font-bold disabled:opacity-60 md:w-full ${mine ? 'bg-ink text-white' : 'bg-ball hover:bg-ball-dark'}`}>
          {mine ? '你會去' : '我會去'}
        </button>
        {count > 0 && <span className="text-[15px] md:mt-1 md:block">{count} 個人會去</span>}
        {canHost && (
          <Link to={`/play/?new&court=${s.courtId}`} className="inline-flex min-h-[44px] items-center text-[15px] text-deck underline underline-offset-4 md:min-h-[34px]">
            我是主辦
          </Link>
        )}
      </div>
    </article>
  );
}
