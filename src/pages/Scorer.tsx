import { useCallback, useEffect, useRef, useState } from 'react';
import { usePageTitle } from '../hooks/usePageTitle';
import SEOHead from '../components/common/SEOHead';

type Team = 0 | 1;
/** 站在自己場內面向球網時的左右 */
type Box = 'right' | 'left';

interface Play {
  score: [number, number];
  serving: Team;
  server: 1 | 2;
  box: Box;
}

// 雙打開局由第二發球員開始（0-0-2），這是官方規則：先發球的一方少一次機會
const start = (doubles: boolean): Play => ({ score: [0, 0], serving: 0, server: doubles ? 2 : 1, box: 'right' });
const flip = (b: Box): Box => (b === 'right' ? 'left' : 'right');

/** 誰贏這一球：發球方得分並換邊，接球方則換發球 */
function rally(p: Play, won: Team, doubles: boolean): Play {
  if (won === p.serving) {
    const score: [number, number] = [...p.score];
    score[won]++;
    return { ...p, score, box: flip(p.box) };
  }
  if (doubles && p.server === 1) return { ...p, server: 2, box: flip(p.box) };
  return { ...p, serving: won, server: 1, box: doubles || p.score[won] % 2 === 0 ? 'right' : 'left' };
}

function winnerOf(p: Play, target: number): Team | null {
  const [a, b] = p.score;
  if (Math.max(a, b) < target || Math.abs(a - b) < 2) return null;
  return a > b ? 0 : 1;
}

const ctrl = 'inline-flex h-12 items-center justify-center rounded-full bg-white px-4 text-[17px] font-bold text-ink hover:bg-ball disabled:opacity-40 disabled:hover:bg-white';

const Scorer = () => {
  usePageTitle('匹克球計分器');
  const [doubles, setDoubles] = useState(true);
  const [target, setTarget] = useState(11);
  const [names, setNames] = useState<[string, string]>(['綠隊', '藍隊']);
  const [history, setHistory] = useState<Play[]>([start(true)]);
  const [settings, setSettings] = useState(false);
  const [full, setFull] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  const now = history[history.length - 1];
  const winner = winnerOf(now, target);
  const call = doubles
    ? `${now.score[now.serving]}-${now.score[now.serving ? 0 : 1]}-${now.server}`
    : `${now.score[now.serving]}-${now.score[now.serving ? 0 : 1]}`;

  const tap = (t: Team) => {
    if (winner !== null) return;
    navigator.vibrate?.(t === now.serving ? 50 : [40, 40, 40]);
    setHistory((h) => [...h, rally(h[h.length - 1], t, doubles)]);
  };
  const undo = useCallback(() => setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h)), []);
  const reset = (d = doubles) => setHistory([start(d)]);

  useEffect(() => {
    if (settings) dialog.current?.showModal(); else dialog.current?.close();
  }, [settings]);

  // 放大時不讓後面的頁面跟著捲
  useEffect(() => {
    if (!full) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setFull(false); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc); };
  }, [full]);

  const half = (t: Team) => {
    const serving = now.serving === t && winner === null;
    // 直的：上半場面朝下，右手邊在畫面左側；橫的：左半場面朝右，右手邊在下方
    const near = (now.box === 'right') === (t === 1);
    const ball = near ? 'left-[75%] top-[16%] landscape:top-[25%]' : 'left-[25%] top-[16%] landscape:top-[75%]';
    const side = t === 0 ? 'landscape:left-[14%]' : 'top-[84%] landscape:left-[86%]';
    return (
      <button
        type="button"
        onClick={() => tap(t)}
        disabled={winner !== null}
        aria-label={`${names[t]} ${now.score[t]} 分${serving ? '，發球中' : ''}。這球${names[t]}贏就按這裡`}
        className={`relative min-h-0 flex-1 text-white focus-visible:z-10 ${t === 0 ? 'bg-turf' : 'bg-deck'}`}
      >
        {/* 半面球場：底線、邊線、中線、廚房 */}
        <span aria-hidden className={`absolute border-white ${t === 0 ? 'inset-x-3 bottom-0 top-3 border-x-4 border-t-4 landscape:inset-y-3 landscape:left-3 landscape:right-0 landscape:border-y-4 landscape:border-l-4 landscape:border-r-0' : 'inset-x-3 bottom-3 top-0 border-x-4 border-b-4 landscape:inset-y-3 landscape:left-0 landscape:right-3 landscape:border-y-4 landscape:border-l-0 landscape:border-r-4'}`}>
          <i className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-white landscape:left-0 landscape:top-1/2 landscape:h-1 landscape:w-full landscape:-translate-y-1/2 landscape:translate-x-0" />
          <i className={`absolute bg-kitchen ${t === 0 ? 'inset-x-0 bottom-0 h-[16%] border-t-4 border-white landscape:inset-y-0 landscape:left-auto landscape:right-0 landscape:h-auto landscape:w-[16%] landscape:border-l-4 landscape:border-t-0' : 'inset-x-0 top-0 h-[16%] border-b-4 border-white landscape:inset-y-0 landscape:left-0 landscape:right-auto landscape:h-auto landscape:w-[16%] landscape:border-b-0 landscape:border-r-4'}`} />
        </span>
        <span className={`absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center px-5 ${t === 0 ? 'bg-turf' : 'bg-deck'}`}>
          <b className="max-w-[9em] truncate font-round text-[22px] leading-tight md:text-[32px]">{names[t]}</b>
          <span className="font-round text-[min(24vh,44vw)] leading-[0.95] tabular-nums landscape:text-[min(44vh,24vw)]">{now.score[t]}</span>
          <span className="h-6 text-[17px] font-bold">{serving ? (doubles ? `第 ${now.server} 發球員` : '發球') : ''}</span>
        </span>
        {serving && <i aria-hidden className={`absolute h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-ink bg-ball md:h-12 md:w-12 ${ball} ${side}`} />}
      </button>
    );
  };

  return (
    <>
      <SEOHead page="scorer" />
      <h1 className="sr-only">匹克球計分器</h1>
      <div className={`flex flex-col landscape:flex-row ${full ? 'fixed inset-0 z-[70]' : 'relative h-[calc(100dvh-106px)] min-h-[560px] landscape:min-h-[360px]'}`}>
        {half(0)}
        <div className="z-10 flex flex-none items-center justify-between gap-2 bg-ink px-3 py-3 text-white landscape:w-[132px] landscape:flex-col landscape:justify-center landscape:gap-3">
          <p className="text-center leading-tight landscape:mb-auto landscape:pt-2"><span className="block text-[15px]">報分</span><b className="font-round text-[26px] tabular-nums landscape:text-[32px]" aria-live="polite">{call}</b></p>
          <button type="button" className={ctrl} onClick={undo} disabled={history.length < 2}>退一步</button>
          <button type="button" className={ctrl} onClick={() => setSettings(true)}>設定</button>
          <button type="button" className={`${ctrl} landscape:mb-auto`} aria-pressed={full} onClick={() => setFull((f) => !f)}>{full ? '縮小' : '放大'}</button>
        </div>
        {half(1)}

        {winner !== null && (
          <div role="alert" className="absolute inset-0 z-20 grid place-items-center bg-ball p-6 text-center text-ink">
            <div>
              <p className="font-round text-[clamp(44px,12vw,120px)] leading-none">{names[winner]}贏了</p>
              <p className="mt-3 font-round text-[clamp(32px,8vw,72px)] leading-none tabular-nums">{now.score[winner]} 比 {now.score[winner ? 0 : 1]}</p>
              <div className="mt-8 flex justify-center gap-3">
                <button type="button" autoFocus onClick={() => reset()} className="h-14 rounded-full bg-ink px-8 text-[19px] font-bold text-white hover:bg-deck">再來一局</button>
                <button type="button" onClick={undo} className="h-14 rounded-full bg-white px-6 text-[19px] font-bold hover:bg-kitchen-light">按錯了，退一步</button>
              </div>
            </div>
          </div>
        )}
      </div>

      <section className="container mx-auto max-w-6xl px-4 py-12">
        <h2 className="font-round text-[32px] leading-tight md:text-[44px]">誰贏這一球，就按誰那半場</h2>
        <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed">發球方贏就加分、換邊發；接球方贏就換人發球。黃球停在哪一格，下一球就從那格發。雙打開局報「0-0-2」，先發球的一方只有一次機會，這是官方規則。</p>
      </section>

      <dialog ref={dialog} aria-labelledby="scorer-settings" onClose={() => setSettings(false)} onClick={(e) => { if (e.target === dialog.current) setSettings(false); }} className="w-[min(480px,calc(100vw-32px))] rounded-[28px] bg-white p-0 text-ink backdrop:bg-ink/70">
        <div className="p-6">
          <h2 id="scorer-settings" className="font-round text-[32px] leading-tight">設定</h2>
          <fieldset className="mt-5">
            <legend className="mb-2 font-bold">單打還是雙打（會重新開始）</legend>
            <div className="grid grid-cols-2 gap-2">
              {[true, false].map((d) => <button key={String(d)} type="button" aria-pressed={doubles === d} onClick={() => { if (d !== doubles) { setDoubles(d); reset(d); } }} className={`h-12 rounded-full text-[17px] font-bold ${doubles === d ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}>{d ? '雙打' : '單打'}</button>)}
            </div>
          </fieldset>
          <fieldset className="mt-5">
            <legend className="mb-2 font-bold">打到幾分，要贏 2 分</legend>
            <div className="grid grid-cols-3 gap-2">
              {[11, 15, 21].map((n) => <button key={n} type="button" aria-pressed={target === n} onClick={() => setTarget(n)} className={`h-12 rounded-full font-round text-xl ${target === n ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}>{n}</button>)}
            </div>
          </fieldset>
          <fieldset className="mt-5">
            <legend className="mb-2 font-bold">隊名</legend>
            <div className="grid grid-cols-2 gap-2">
              {([0, 1] as const).map((t) => (
                <input key={t} aria-label={t ? '另一隊隊名' : '先發球那隊隊名'} maxLength={8} value={names[t]} onChange={(e) => setNames((n) => (t ? [n[0], e.target.value] : [e.target.value, n[1]]))} className="h-12 w-full min-w-0 rounded-full border-2 border-ink px-4 text-[17px]" />
              ))}
            </div>
          </fieldset>
          <div className="mt-7 flex justify-between gap-2">
            <button type="button" onClick={() => { reset(); setSettings(false); }} className="h-12 rounded-full bg-neutral-100 px-6 text-[17px] font-bold hover:bg-rally">重新計分</button>
            <button type="button" onClick={() => setSettings(false)} className="h-12 rounded-full bg-ball px-8 text-[17px] font-bold hover:bg-ball-dark">好</button>
          </div>
        </div>
      </dialog>
    </>
  );
};

export default Scorer;
