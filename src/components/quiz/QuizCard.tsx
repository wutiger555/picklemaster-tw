import { useState } from 'react';

const QUESTIONS = [
  { q: '廚房（非截擊區）離球網多深？', options: ['1.5 公尺', '2.13 公尺', '3 公尺', '4.5 公尺'], answer: 1, why: '2.13 公尺，也就是 7 英尺。球網兩側各一塊，在裡面不能凌空打球。' },
  { q: '發球壓到對方的廚房線，算什麼？', options: ['界內，繼續打', '重發一次', '發球失誤'], answer: 2, why: '廚房線算廚房的一部分，發球碰到就失誤。壓到其他線則算進。' },
  { q: '對方發球過來，什麼時候可以打？', options: ['隨時都可以', '落地一次之後', '落地兩次之後'], answer: 1, why: '接發球要先落地一次，發球方的下一拍也一樣。這叫雙彈跳規則。' },
  { q: '對打時，球壓到邊線怎麼算？', options: ['界內', '出界', '看對方怎麼喊'], answer: 0, why: '壓線算界內。要整個落點都在線外，才是出界。' },
  { q: '雙打開局，先發球的那隊有幾次發球機會？', options: ['1 次', '2 次', '發到輸為止'], answer: 0, why: '開局只有一個人能發，所以報分是「0-0-2」。之後每次輪到，兩個人都能發。' },
  { q: '正式比賽一局通常打到幾分？', options: ['7 分', '11 分', '25 分'], answer: 1, why: '11 分，而且要領先 2 分才算贏。有些比賽會打 15 或 21 分。' },
];

/** 六題規則測驗，答完馬上看到為什麼 */
export default function QuizCard() {
  const [picks, setPicks] = useState<number[]>([]);
  const [at, setAt] = useState(0);
  const done = at >= QUESTIONS.length;
  const right = picks.filter((p, i) => p === QUESTIONS[i].answer).length;

  const balls = (
    <ol className="flex gap-2" aria-label={`答對 ${right} 題`}>
      {QUESTIONS.map((x, i) => {
        const r = picks[i] === undefined ? null : picks[i] === x.answer;
        return <li key={x.q} className={`h-7 w-7 rounded-full border-[3px] ${r === true ? 'border-ink bg-ball' : r === false ? 'border-ink bg-rally' : i === at ? 'border-ball' : 'border-white/60'}`} />;
      })}
    </ol>
  );

  if (done) {
    return (
      <div className="bg-deck px-6 py-14 text-white md:px-14 md:py-20" aria-live="polite">
        {balls}
        <p className="mt-6 font-round text-[72px] leading-none md:text-[120px]">{right} 比 {QUESTIONS.length - right}</p>
        <h2 className="mt-4 font-round text-[28px] leading-tight md:text-[36px]">{right === QUESTIONS.length ? '全對，可以去當裁判了' : right >= 4 ? '夠上場了，錯的再看一眼' : '先看一次規則，再回來打一局'}</h2>
        {right < QUESTIONS.length && (
          <ul className="mt-6 max-w-[62ch] border-t-2 border-white">
            {QUESTIONS.map((x, i) => picks[i] !== x.answer && <li key={x.q} className="border-b border-white/50 py-3 text-[17px] leading-relaxed"><b className="block">{x.q}{x.options[x.answer]}</b>{x.why}</li>)}
          </ul>
        )}
        <button type="button" onClick={() => { setPicks([]); setAt(0); }} className="mt-8 h-14 rounded-full bg-ball px-8 text-[19px] font-bold text-ink hover:bg-ball-dark">再玩一次</button>
      </div>
    );
  }

  const x = QUESTIONS[at];
  const pick = picks[at];
  const answered = pick !== undefined;
  return (
    <div className="grid lg:grid-cols-2">
      <div className="flex flex-col gap-8 bg-deck px-6 py-8 text-white md:p-12">
        {balls}
        <h2 className="mt-auto font-round text-[32px] leading-[1.2] md:text-[48px]">{x.q}</h2>
      </div>
      <div className="flex flex-col justify-center gap-2.5 bg-kitchen-light p-6 md:p-12">
        {x.options.map((o, i) => {
          const good = answered && i === x.answer;
          const bad = answered && i === pick && !good;
          return (
            <button key={o} type="button" disabled={answered} onClick={() => setPicks([...picks, i])} className={`flex min-h-[60px] items-center justify-between gap-3 px-5 text-left text-[19px] font-bold ${good ? 'bg-ball' : bad ? 'bg-rally' : answered ? 'bg-white text-neutral-600' : 'bg-white hover:bg-ball'}`}>
              {o}
              {(good || bad) && <span>{good ? '答案' : '你選的'}</span>}
            </button>
          );
        })}
        <div className="min-h-[132px] pt-3" aria-live="polite">
          {answered && (
            <>
              <p className="text-[17px] leading-relaxed">{x.why}</p>
              <button type="button" autoFocus onClick={() => setAt(at + 1)} className="mt-4 h-12 rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">{at + 1 < QUESTIONS.length ? '下一題' : '看結果'}</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
