import { Link } from 'react-router-dom';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import { FOUNDERS, PIONEERS, LEGENDS, TAIWAN, type HoFMember } from '../data/hallOfFameData';
import { ROUTES } from '../utils/constants';

const GROUPS: { title: string; members: HoFMember[]; color: string }[] = [
  { title: '三位後院父親', members: FOUNDERS, color: '#E4F03F' },
  { title: '建立組織的人', members: PIONEERS, color: '#7CC0E6' },
  { title: '當代傳奇選手', members: LEGENDS, color: '#F26444' },
  { title: '在台灣推廣的人', members: TAIWAN, color: '#3C9470' },
];
const FROM = 1960;
const TO = new Date().getFullYear() + 1;
const pct = (y: number) => ((y - FROM) / (TO - FROM)) * 100;
const span = (era: string): [number, number] => {
  const y = era.match(/\d{4}/g)?.map(Number) ?? [];
  const a = y[0] ?? FROM;
  return [a, era.includes('至今') ? TO : (y[1] ?? a + 1)];
};

/** 每個人在同一條年份軸上佔一段：看得出誰接了誰的棒 */
const HallOfFame = () => (
  <div className="bg-ink text-white">
    <SEOHead page="hall-of-fame" />
    <PageHero title="匹克球名人堂" lead="從 1965 年在後院發明這項運動的三位父親，到今天的世界冠軍。" />
    <div className="container mx-auto max-w-6xl px-4 pb-20 pt-6">
      {GROUPS.map((g) => (
        <section key={g.title} className="mb-14">
          <h2 className="border-b-4 border-white pb-3 font-round text-[32px] leading-tight md:text-[44px]">{g.title}</h2>
          <ul>
            {g.members.map((m) => {
              const [a, b] = span(m.era);
              return (
                <li key={m.name} className="grid gap-x-10 gap-y-3 border-b border-white/25 py-6 md:grid-cols-[300px_1fr]">
                  <div>
                    <h3 className="font-round text-[26px] leading-tight">{m.name}</h3>
                    {m.nameZh && <p className="mt-0.5 text-white/80">{m.nameZh}</p>}
                    <p className="mt-1.5 text-[15px] leading-relaxed text-white/85">{m.role}</p>
                  </div>
                  <div>
                    <div className="relative h-7" role="img" aria-label={m.era}>
                      <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-white/25" />
                      <span className="absolute top-1/2 h-3 -translate-y-1/2 rounded-full" style={{ left: `${pct(a)}%`, width: `max(12px, ${pct(b) - pct(a)}%)`, background: g.color }} />
                      <span className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-[15px] font-bold tabular-nums ${a > 1990 ? '-translate-x-full pr-3' : 'hidden'}`} style={{ left: `${pct(a)}%` }}>
                        {m.era}
                      </span>
                    </div>
                    {a <= 1990 && <p className="text-[15px] font-bold tabular-nums">{m.era}</p>}
                    <p className="mt-2 max-w-[42em] text-[17px] leading-relaxed">{m.contribution}</p>
                    {m.inducted && <p className="mt-2 text-[15px] text-ball">{m.inducted}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
      <div className="flex flex-wrap gap-3">
        <Link to={ROUTES.HISTORY} className="inline-flex h-12 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white">
          看匹克球編年史
        </Link>
        <Link to={ROUTES.PRO_PLAYERS} className="inline-flex h-12 items-center rounded-full bg-white px-6 text-[17px] font-bold text-ink hover:bg-ball">
          看現役頂尖選手
        </Link>
      </div>
    </div>
  </div>
);

export default HallOfFame;
