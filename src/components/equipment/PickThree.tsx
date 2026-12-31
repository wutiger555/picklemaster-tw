import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PADDLE_DATABASE, type Paddle, priceText } from '../../data/paddleDatabase';
import PaddleVisual from './PaddleVisual';

const QUESTIONS = [
  { id: 'level', q: '打多久了', options: ['還沒開始', '半年到兩年', '兩年以上'] },
  { id: 'style', q: '比較喜歡', options: ['用力打過去', '輕輕放網前', '都還好'] },
  { id: 'budget', q: '想花多少', options: ['三千以內', '三千到六千', '沒有上限'] },
  { id: 'arm', q: '手肘手腕', options: ['沒問題', '會不舒服'] },
] as const;
type Answers = Record<(typeof QUESTIONS)[number]['id'], number>;

const LEVELS = [['新手'], ['中階', '新手'], ['進階', '職業']];
const RANGE = [
  [0, 3000],
  [3000, 6000],
  [0, Infinity],
];

const score = (p: Paddle, a: Answers) => {
  const r = p.rating;
  let s = a.style === 0 ? r.power * 1.6 + r.spin * 0.6 : a.style === 1 ? r.control * 1.8 + r.forgiveness * 0.4 : (r.power + r.control + r.spin + r.forgiveness) * 0.55;
  s += r.forgiveness * [1.4, 0.6, 0.1][a.level] + (a.arm ? r.forgiveness * 1.4 + (p.tags?.includes('護肘友善') ? 14 : 0) : 0);
  s += LEVELS[a.level].includes(p.level) ? (LEVELS[a.level][0] === p.level ? 30 : 16) : 0;
  return s - (p.discontinued ? 25 : 0);
};
const why = (p: Paddle, a: Answers) => {
  const r = p.rating;
  const parts = [a.style === 0 ? `力量 ${r.power}` : a.style === 1 ? `控球 ${r.control}` : `力量 ${r.power}、控球 ${r.control}`];
  if (a.level === 0 || a.arm) parts.push(`容錯 ${r.forgiveness}`);
  return parts.join('，');
};

/** 四題一次攤開，改哪一題，下面三支就跟著換 */
const PickThree = () => {
  const [a, setA] = useState<Answers>({ level: 0, style: 2, budget: 1, arm: 0 });
  const top = useMemo(() => PADDLE_DATABASE.filter((p) => !!p.priceTWD && p.priceTWD >= RANGE[a.budget][0] && p.priceTWD <= RANGE[a.budget][1]).sort((x, y) => score(y, a) - score(x, a)).slice(0, 3), [a]);

  return (
    <div className="grid items-end gap-x-12 gap-y-10 lg:grid-cols-[330px_1fr]">
      <div className="space-y-6 self-start">
        {QUESTIONS.map((q) => (
          <fieldset key={q.id}>
            <legend className="mb-2 font-round text-[22px]">{q.q}</legend>
            <div className="flex flex-wrap gap-1.5">
              {q.options.map((o, i) => (
                <label key={o} className="cursor-pointer">
                  <input type="radio" name={q.id} checked={a[q.id] === i} onChange={() => setA((v) => ({ ...v, [q.id]: i }))} className="peer sr-only" />
                  <span className="flex h-11 items-center rounded-full bg-neutral-100 px-4 font-bold hover:bg-ball peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-deck">{o}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <ul aria-live="polite" className="grid grid-cols-3 gap-2 md:gap-6">
        {top.map((p, i) => (
          <li key={p.slug} className="min-w-0">
            <Link to={`/paddles/${p.slug}`} className="group block">
              <span className="flex h-[200px] items-end justify-center border-b-[5px] border-ink pb-3 md:h-[330px]">
                <PaddleVisual key={p.slug} paddle={p} className="paddle-in h-[165px] w-full origin-bottom object-contain md:h-[290px]" />
              </span>
              <span className="mt-3 block text-[15px] font-bold">{['最適合', '也可以', '再一支'][i]}</span>
              <span className="block break-words font-round text-lg leading-tight group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 md:text-[26px]">{p.model}</span>
              <span className="mt-1 block text-[15px]">{p.brand}</span>
              <span className="block text-[15px]">{why(p, a)}</span>
              <span className="block font-bold tabular-nums">{priceText(p)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PickThree;
