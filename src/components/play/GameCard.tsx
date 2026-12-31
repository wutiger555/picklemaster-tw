import { Link } from 'react-router-dom';
import type { GameSummary } from '../../utils/playApi';
import { FORMAT_LABEL, dayLabel, hm, levelText, needsNet, perPerson } from './playFormat';

const TYPE = { indoor: '室內', outdoor: '戶外', covered: '風雨' } as const;

// 大廳的一團：一個人一顆球，黃的是已經報名、空的是還有位子，不用讀字就知道還剩幾位
export default function GameCard({ g }: { g: GameSummary }) {
  const filled = g.confirmedCount ?? 0;
  const waiting = g.waitlistCount ?? 0;
  const left = Math.max(g.capacity - filled, 0);
  const per = perPerson(g, Math.max(filled, Math.min(g.capacity, g.minPlayers)));
  return (
    <Link to={`/play/?g=${g.id}`} className="group grid grid-cols-[92px_1fr] gap-x-5 border-b border-neutral-300 py-6">
      <div>
        <span className="block text-[17px] font-bold">{dayLabel(g.startsAt)}</span>
        <span className="block font-round text-[34px] leading-tight tabular-nums">{hm(g.startsAt)}</span>
      </div>
      <div className="min-w-0">
        <h3 className="text-xl font-bold leading-snug group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{g.title}</h3>
        <p className="mt-0.5">
          {g.court.name ?? '球場'}
          {g.court.type ? `，${TYPE[g.court.type]}` : ''} {g.courtsBooked} 面
        </p>
        <div className="my-3 flex flex-wrap items-center gap-1" aria-hidden>
          {Array.from({ length: g.capacity }, (_, i) => (
            <i key={i} className={`h-6 w-6 rounded-full border-[3px] border-ink ${i < filled ? 'bg-ball' : 'bg-white'}`} />
          ))}
        </div>
        <p className="text-[17px] font-bold">
          {left ? `還有 ${left} 個位子` : `滿了，候補 ${waiting} 人`}，{g.feeTotal ? `一人約 ${per} 元` : '免費'}
        </p>
        <p>
          程度 {levelText(g)}，{FORMAT_LABEL[g.format].name}
          {g.beginner && '，新手也可以'}
          {needsNet(g.court.net) && '，要帶球網'}
        </p>
      </div>
    </Link>
  );
}
