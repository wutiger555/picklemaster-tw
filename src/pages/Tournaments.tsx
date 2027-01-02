import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import { TAIWAN_PICKLEBALL_STATS_2026, TOURNAMENTS, type Tournament, type TournamentLevel } from '../data/tournamentsData';
import { ROUTES } from '../utils/constants';
import { plainText } from '../utils/plainText';

const LEVELS: { id: TournamentLevel; label: string; color: string }[] = [
  { id: '國際', label: '國際賽', color: '#F26444' },
  { id: '全國', label: '全國賽', color: '#E4F03F' },
  { id: '區域', label: '區域賽', color: '#7CC0E6' },
  { id: '分齡', label: '分齡賽', color: '#FFFFFF' },
  { id: '公益', label: '公益賽', color: '#3F9A70' },
].filter((l) => TOURNAMENTS.some((t) => t.level === l.id)) as { id: TournamentLevel; label: string; color: string }[];
const colorOf = (l: TournamentLevel) => LEVELS.find((x) => x.id === l)?.color ?? '#fff';

const STATUS = { upcoming: '還沒開打', registration: '報名中', ongoing: '進行中', completed: '打完了' } as const;

/** 日期還沒公布的只是先佔年底的位置，不放進月曆 */
const DATED = TOURNAMENTS.filter((t) => !t.dateLabel.includes('尚未')).sort((a, b) => a.date.localeCompare(b.date));
const UNDATED = TOURNAMENTS.filter((t) => t.dateLabel.includes('尚未'));
const OPEN = DATED.filter((t) => t.status !== 'completed');
const monthOf = (t: Tournament) => Number(t.date.slice(5, 7));
const yearOf = (t: Tournament) => Number(t.date.slice(0, 4));
const YEARS = [...new Set(DATED.map(yearOf))].sort();
/** 先打開下一場還沒開打的月份；跨年賽正在打的時候，也不要停在去年 12 月 */
const FIRST = OPEN.find((t) => t.status !== 'ongoing') ?? OPEN[0] ?? DATED[DATED.length - 1];
const openIn = (y: number) => OPEN.filter((t) => yearOf(t) === y).length;

const Row = ({ t }: { t: Tournament }) => {
  const day = t.dateLabel.replace(/^\d{4} 年\s*/, '');
  return (
    <li className="grid gap-x-10 gap-y-3 border-b border-neutral-300 py-7 md:grid-cols-[210px_1fr]">
      <div>
        <p className="font-round text-[26px] leading-tight">{day}</p>
        <p className="mt-1.5 flex items-center gap-2 text-[17px]">
          <span aria-hidden className="h-4 w-4 shrink-0 rounded-full border-2 border-ink" style={{ background: colorOf(t.level) }} />
          {LEVELS.find((l) => l.id === t.level)?.label}，{STATUS[t.status]}
        </p>
      </div>
      <div>
        <h3 className="font-round text-[26px] leading-snug md:text-[30px]">{t.name}</h3>
        <p className="mt-1 text-[17px]">
          {t.city}，{t.venue}
        </p>
        <p className="mt-3 max-w-[42em] text-[17px] leading-[1.8]">{plainText(t.summary)}</p>
        <p className="mt-2 leading-relaxed">組別：{t.categories.join('、')}</p>
        <p className="mt-1 leading-relaxed">主辦：{plainText(t.organizer)}</p>
        {t.registrationDeadline && t.status !== 'completed' && <p className="mt-1 font-bold">報名到 {t.registrationDeadline}</p>}
        {t.officialUrl && (
          <a href={t.officialUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-[44px] items-center font-bold text-deck underline decoration-2 underline-offset-4">
            官方資訊
          </a>
        )}
      </div>
    </li>
  );
};

const Tournaments = () => {
  const [year, setYear] = useState(yearOf(FIRST));
  const [month, setMonth] = useState(monthOf(FIRST));
  const [level, setLevel] = useState<TournamentLevel | null>(null);
  const byMonth = useMemo(() => Array.from({ length: 12 }, (_, i) => DATED.filter((t) => yearOf(t) === year && monthOf(t) === i + 1)), [year]);
  const pickYear = (y: number) => {
    const list = DATED.filter((t) => yearOf(t) === y);
    setYear(y);
    setMonth(monthOf(list.find((t) => t.status !== 'completed') ?? list[list.length - 1]));
  };
  const rows = byMonth[month - 1].filter((t) => !level || t.level === level);
  const tallest = Math.max(4, ...byMonth.map((m) => m.length));

  return (
    <div className="bg-white">
      <SEOHead page="tournaments" />
      <PageHero title="台灣匹克球賽事" lead={OPEN.length ? `接下來有 ${OPEN.length} 場可以看、可以報名，也能回頭查 ${YEARS[0]} 年的賽果。` : `收錄 ${DATED.length} 場，都打完了。新賽程公布後會更新在這裡。`}>
        <Link to={ROUTES.AEPL} className="inline-flex h-12 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white">
          看 AEPL 職業聯賽
        </Link>
      </PageHero>

      <section className="bg-deck text-white" aria-labelledby="year">
        <div className="container mx-auto max-w-6xl px-4 pt-12 md:pt-16">
          <h2 id="year" className="font-round text-[36px] leading-[1.1] md:text-[56px]">
            一顆球是一場賽事
          </h2>
          {YEARS.length > 1 && (
            <div className="mt-5 flex gap-2" role="group" aria-label="年份">
              {YEARS.map((y) => (
                <button key={y} type="button" aria-pressed={year === y} onClick={() => pickYear(y)} className={`h-12 rounded-full px-5 font-round text-xl ${year === y ? 'bg-ball text-ink' : 'border-2 border-white hover:bg-deck-dark'}`}>
                  {y} 年{openIn(y) ? '' : '賽果'}
                </button>
              ))}
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="賽事類型">
            {LEVELS.map((l) => (
              <button key={l.id} type="button" aria-pressed={level === l.id} onClick={() => setLevel(level === l.id ? null : l.id)} className={`flex h-11 items-center gap-2 rounded-full border-2 border-white px-4 font-bold ${level === l.id ? 'bg-white text-ink' : 'hover:bg-deck-dark'}`}>
                <span aria-hidden className="h-4 w-4 rounded-full border-2 border-ink" style={{ background: l.color }} />
                {l.label}
              </button>
            ))}
          </div>
          <div className="mt-8">
            <div className="grid grid-cols-12 border-b-[5px] border-white">
              {byMonth.map((list, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={month === i + 1}
                  aria-label={`${i + 1} 月，${list.length} 場`}
                  onClick={() => setMonth(i + 1)}
                  className={`flex flex-col justify-end border-l border-white/25 pt-4 md:border-l-2 first:border-l-0 ${month === i + 1 ? 'bg-ink' : 'hover:bg-deck-dark'}`}
                  style={{ minHeight: tallest * 27 + 74 }}
                >
                  <span className="flex flex-col-reverse items-center gap-[3px] pb-3">
                    {list.map((t) => (
                      <span key={t.id} className="h-[22px] w-[22px] rounded-full border-[3px] md:h-6 md:w-6 border-ink transition-opacity" style={{ background: colorOf(t.level), opacity: level && level !== t.level ? 0.18 : 1, outline: month === i + 1 ? '2px solid #fff' : 'none', outlineOffset: -1 }} />
                    ))}
                  </span>
                  <span className="pb-3 text-center font-round text-lg md:text-xl">
                    {i + 1}
                    <span className="hidden md:inline"> 月</span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-12 md:py-16" aria-live="polite">
        <h2 className="border-b-[3px] border-ink pb-4 font-round text-[32px] leading-tight md:text-5xl">
          {year} 年 {month} 月{rows.length ? `，${rows.length} 場` : ''}
        </h2>
        {rows.length ? (
          <ul>
            {rows.map((t) => (
              <Row key={t.id} t={t} />
            ))}
          </ul>
        ) : (
          <p className="py-8 text-[17px]">這個月沒有{level ? LEVELS.find((l) => l.id === level)?.label : '收錄到賽事'}，換一個月看看。</p>
        )}
        {UNDATED.length > 0 && (
          <div className="mt-14">
            <h2 className="border-b-[3px] border-ink pb-4 font-round text-[32px] leading-tight">日期還沒公布</h2>
            {UNDATED.map((t) => (
              <div key={t.id} className="border-b border-neutral-300 py-6">
                <h3 className="font-round text-[26px] leading-snug">{t.name}</h3>
                <p className="mt-2 max-w-[42em] text-[17px] leading-[1.8]">{plainText(t.summary)}</p>
              </div>
            ))}
          </div>
        )}
        <p className="mt-8 max-w-[46em] text-[15px] leading-relaxed text-neutral-600">
          資料整理自
          <a href="https://www.ctpf.org.tw/" target="_blank" rel="noopener" className="mx-1 underline underline-offset-2">
            中華民國匹克球總會
          </a>
          、
          <a href="https://pickleball.org.tw/" target="_blank" rel="noopener" className="mx-1 underline underline-offset-2">
            中華民國匹克球協會
          </a>
          和各賽事的規程與報導，{TAIWAN_PICKLEBALL_STATS_2026.lastUpdated} 更新。報名和賽程以主辦單位公告為準。
        </p>
      </section>
    </div>
  );
};

export default Tournaments;
