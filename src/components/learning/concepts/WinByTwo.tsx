import { useState } from 'react';

const WinByTwo = () => {
  const [log, setLog] = useState<('你' | '對方')[]>([]);
  const me = 10 + log.filter((x) => x === '你').length;
  const you = 10 + log.length - (me - 10);
  const over = Math.abs(me - you) >= 2;
  const say = over ? `${me > you ? '你贏了' : '對方贏了'}，${Math.max(me, you)} 比 ${Math.min(me, you)}` : me === you ? '平手，誰都還沒贏' : `${me > you ? '你' : '對方'}再拿一分就贏`;

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 md:gap-6">
        {(
          [
            ['你', me, 'bg-kitchen'],
            ['對方', you, 'bg-rally'],
          ] as const
        ).map(([who, n, cls]) => (
          <button key={who} type="button" disabled={over} onClick={() => setLog((l) => [...l, who])} className={`${cls} group px-4 py-6 text-left text-ink disabled:cursor-default md:px-8 md:py-9 ${over && (who === '你') !== me > you ? 'opacity-40' : ''}`}>
            <span className="block text-lg font-bold">{who}</span>
            <span key={n} className="score-pop block font-round text-[88px] leading-none tabular-nums md:text-[150px]">
              {n}
            </span>
            <span className="mt-4 inline-flex h-11 items-center rounded-full bg-ink px-5 font-bold text-white group-hover:bg-ball group-hover:text-ink group-disabled:invisible">加一分</span>
          </button>
        ))}
      </div>
      <div className="mt-6 flex min-h-[52px] flex-wrap items-center gap-x-6 gap-y-3">
        <p aria-live="polite" className="font-round text-[28px] leading-tight md:text-4xl">
          {say}
        </p>
        {log.length > 0 && (
          <button type="button" onClick={() => setLog([])} className="h-12 rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white">
            回到 10 比 10
          </button>
        )}
      </div>
    </div>
  );
};

export default WinByTwo;
