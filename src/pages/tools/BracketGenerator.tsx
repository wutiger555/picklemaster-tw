import { useMemo, useState } from 'react';
import PageHero from '../../components/layout/PageHero';
import SEOHead from '../../components/common/SEOHead';
import { roundRobin, singleElimination, type Slot } from '../../utils/brackets';

type Format = 'single' | 'round-robin';

const H2 = 'font-round text-[32px] leading-tight md:text-[44px]';
const roundName = (games: number) => (games === 1 ? '決賽' : games === 2 ? '準決賽' : `${games * 2} 強`);

const Trophy = ({ on }: { on: boolean }) => (
  <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden>
    <g fill={on ? '#E4F03F' : '#fff'} stroke="#10263D" strokeWidth={4} strokeLinejoin="round">
      <path d="M16 14H6c0 12 5 18 13 19M48 14h10c0 12-5 18-13 19" fill="none" />
      <path d="M15 8h34v16c0 12-7 19-17 19s-17-7-17-19z" /><path d="M32 43v9M20 56h24" strokeLinecap="round" />
    </g>
  </svg>
);

const BracketGenerator = () => {
  const [format, setFormat] = useState<Format>('single');
  const [input, setInput] = useState('阿哲\n小美\n大頭\nVivi\n阿宏\nKen\n小安\nLeo');
  const [winners, setWinners] = useState<Record<string, 0 | 1>>({});

  const players = useMemo(() => input.split('\n').map((s) => s.trim()).filter(Boolean).slice(0, 32), [input]);
  const rounds = useMemo(() => singleElimination(players, winners), [players, winners]);
  const robin = useMemo(() => roundRobin(players.length), [players.length]);

  const setNames = (s: string) => { setInput(s); setWinners({}); };
  const draw = () => {
    const p = [...players];
    for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
    setNames(p.join('\n'));
  };
  const win = (key: string, side: 0 | 1) => setWinners((w) => {
    const n = { ...w };
    if (n[key] === side) delete n[key]; else n[key] = side;
    return n;
  });

  const last = rounds[rounds.length - 1]?.[0];
  const champion = last?.winner === undefined ? undefined : last.winner === 0 ? last.a : last.b;
  const wins = players.map(() => 0);
  robin.forEach((games, r) => games.forEach((g, i) => { const w = winners[`${r}-${i}`]; if (w !== undefined) wins[g[w]]++; }));
  const table = players.map((n, i) => ({ n, w: wins[i], i })).sort((a, b) => b.w - a.w || a.i - b.i);
  const total = robin.reduce((s, g) => s + g.length, 0);

  const slot = (v: Slot, on: boolean, lost: boolean, ready: boolean, press: () => void) => (
    <button type="button" disabled={!ready} aria-pressed={on} onClick={press} className={`block h-11 w-full truncate px-3 text-left text-[17px] ${on ? 'bg-ball font-bold' : lost ? 'text-neutral-600 line-through' : ready ? 'font-bold hover:bg-kitchen-light' : v ? 'font-bold' : 'text-neutral-600'}`}>
      {v === null ? '輪空' : v ?? '等上一輪'}
    </button>
  );

  return (
    <>
      <SEOHead page="tool-bracket" />
      <div className="print:hidden">
        <PageHero title="比賽籤表產生器" lead="輸入名單，單淘汰或循環賽籤表就排好，可以直接列印。" />
        <section className="bg-kitchen-light">
          <div className="container mx-auto grid max-w-6xl gap-6 px-4 py-8 md:grid-cols-[1fr_1.2fr] md:gap-12">
            <div>
              <b className="block">怎麼比</b>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {([['single', '單淘汰', '輸一場就結束'], ['round-robin', '循環賽', '每個人都碰一次']] as const).map(([k, l, s]) => (
                  <button key={k} type="button" aria-pressed={format === k} onClick={() => { setFormat(k); setWinners({}); }} className={`p-4 text-left ${format === k ? 'bg-ink text-white' : 'bg-white hover:bg-ball'}`}>
                    <b className="block font-round text-2xl">{l}</b>{s}
                  </button>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={draw} className="h-12 rounded-full bg-ball px-6 text-[17px] font-bold hover:bg-ball-dark">重新抽籤</button>
                <button type="button" onClick={() => window.print()} className="h-12 rounded-full bg-white px-6 text-[17px] font-bold hover:bg-ink hover:text-white">列印</button>
              </div>
            </div>
            <label className="block">
              <b>名單，一行一位，現在 {players.length} 位，最多 32 位</b>
              <textarea value={input} onChange={(e) => setNames(e.target.value)} rows={6} className="mt-2 block w-full rounded-[20px] border-2 border-ink bg-white px-5 py-3 text-[17px] leading-relaxed" />
            </label>
          </div>
        </section>
      </div>

      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20 print:py-0">
        {players.length < 2 ? <p className="text-[19px]">先填兩個人以上。</p> : format === 'single' ? (
          <>
            <h2 className={H2}>{players.length} 人單淘汰</h2>
            <p className="mt-2 text-[17px] print:hidden">點贏的人，就會晉級到下一輪。</p>
            <div className="-mx-4 mt-6 overflow-x-auto px-4 pb-4">
              <div className="flex min-w-max">
                {rounds.map((games, r) => (
                  <div key={r} className="flex w-[196px] flex-col">
                    <h3 className="mr-7 border-b-[3px] border-ink pb-2 font-round text-xl">{roundName(games.length)}</h3>
                    {games.map((m, i) => {
                      const ready = !!m.a && !!m.b;
                      return (
                        <div key={i} className="relative flex flex-1 items-center py-2">
                          <div className="w-[168px] divide-y-2 divide-ink border-2 border-ink bg-white">
                            {slot(m.a, m.winner === 0, m.winner === 1, ready, () => win(`${r}-${i}`, 0))}
                            {slot(m.b, m.winner === 1, m.winner === 0 && m.b !== null, ready, () => win(`${r}-${i}`, 1))}
                          </div>
                          {games.length > 1 && <i aria-hidden className={`absolute left-[168px] h-1/2 w-[14px] border-r-2 border-ink ${i % 2 ? 'bottom-1/2 border-b-2' : 'top-1/2 border-t-2'}`} />}
                          {(games.length === 1 || i % 2 === 0) && <i aria-hidden className={`absolute h-0 border-t-2 border-ink ${games.length === 1 ? 'left-[168px] top-1/2 w-[28px]' : 'bottom-0 left-[182px] w-[14px]'}`} />}
                        </div>
                      );
                    })}
                  </div>
                ))}
                <div className="flex w-[150px] flex-col">
                  <h3 className="border-b-[3px] border-ink pb-2 font-round text-xl">冠軍</h3>
                  <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center" aria-live="polite">
                    <Trophy on={!!champion} />
                    <b className="font-round text-2xl">{champion ?? '還沒產生'}</b>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className={H2}>{players.length} 人循環賽</h2>
              <p className="mt-2 text-[17px]">{robin.length} 輪，{total} 場。<span className="print:hidden">點贏的人，右邊的排名會跟著變。</span></p>
              <ol className="mt-6 border-t-[3px] border-ink">
                {robin.map((games, r) => (
                  <li key={r} className="grid gap-3 border-b border-neutral-300 py-4 md:grid-cols-[86px_1fr] print:break-inside-avoid">
                    <b className="font-round text-xl">第 {r + 1} 輪</b>
                    <div className="grid gap-2">
                      {games.map((g, i) => {
                        const w = winners[`${r}-${i}`];
                        return (
                          <div key={i} className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                            {([0, 1] as const).map((s) => (
                              <button key={s} type="button" aria-pressed={w === s} onClick={() => win(`${r}-${i}`, s)} className={`h-11 truncate px-3 text-[17px] font-bold ${s ? 'order-3 text-left' : 'text-right'} ${w === s ? 'bg-ball' : 'bg-neutral-100 hover:bg-kitchen-light'}`}>{players[g[s]]}</button>
                            ))}
                            <span className="order-2">對</span>
                          </div>
                        );
                      })}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="print:hidden">
              <h2 className="font-round text-[28px] leading-tight">目前排名</h2>
              <ol className="mt-4 border-t-[3px] border-ink">
                {table.map((p) => (
                  <li key={p.i} className="border-b border-neutral-300 py-3">
                    <span className="flex justify-between gap-3 text-[17px]"><b className="truncate">{p.n}</b><span className="flex-none">{p.w} 勝</span></span>
                    <i aria-hidden className="mt-1.5 block h-3 bg-turf transition-[width]" style={{ width: `${(p.w / Math.max(1, players.length - 1)) * 100}%` }} />
                  </li>
                ))}
              </ol>
              <p className="mt-3">同勝場時，先看兩人對戰，再看得失分差。</p>
            </div>
          </div>
        )}
      </section>
    </>
  );
};

export default BracketGenerator;
