import { SPORT_COMPARISON_FAQS } from '../../data/sportComparisonFaq';
import QaList from '../common/QaList';

/** 三個球場照同一個比例畫，單位公尺 */
const COURTS = [
  { name: '匹克球', w: 13.41, h: 6.1, zone: 2.13, color: '#1F5FAE', line: '13.4 × 6.1 公尺' },
  { name: '羽球', w: 13.4, h: 6.1, zone: 1.98, color: '#2C7A57', line: '13.4 × 6.1 公尺' },
  { name: '網球', w: 23.77, h: 10.97, zone: 6.4, color: '#D9502F', line: '23.8 × 11 公尺' },
];
const ROWS = [
  { name: '球', v: ['有洞的塑膠球', '羽毛球', '有毛的橡膠球'] },
  { name: '拍子', v: ['200 到 250 公克，沒有線', '70 到 100 公克', '250 到 350 公克'] },
  { name: '發球', v: ['從腰部以下打', '從腰部以下打', '可以過頭打'] },
  { name: '特別的規則', v: ['網前 2.1 公尺內不能打沒落地的球', '球落地就輸', '最多彈一下'] },
];

const FAQ = SPORT_COMPARISON_FAQS.map((f) => ({
  q: f.question,
  a: f.answer
    .replace(/[\p{Extended_Pictographic}\uFE0F]\s*/gu, '')
    .replace(/\*\*/g, '')
    .trim(),
}));

const SportComparison = () => (
  <div>
    <div className="grid grid-cols-3 items-end gap-3 md:gap-8">
      {COURTS.map((c) => (
        <div key={c.name}>
          <svg viewBox="0 0 11.4 24.2" className="mx-auto block w-full max-w-[230px]" role="img" aria-label={`${c.name}場 ${c.line}`}>
            <g transform={`translate(${(11.4 - c.h) / 2} ${24 - c.w})`}>
              <rect width={c.h} height={c.w} fill={c.color} />
              {c.name === '匹克球' && <rect y={c.w / 2 - c.zone} width={c.h} height={c.zone * 2} fill="#7CC0E6" />}
              <g stroke="#fff" strokeWidth={0.16} fill="none">
                <path d={`M0 ${c.w / 2 - c.zone}H${c.h}M0 ${c.w / 2 + c.zone}H${c.h}`} />
                <path d={c.name === '網球' ? `M${c.h / 2} ${c.w / 2 - c.zone}V${c.w / 2 + c.zone}M1.37 0V${c.w}M${c.h - 1.37} 0V${c.w}` : `M${c.h / 2} 0V${c.w / 2 - c.zone}M${c.h / 2} ${c.w / 2 + c.zone}V${c.w}`} />
              </g>
              <path d={`M-0.3 ${c.w / 2}H${c.h + 0.3}`} stroke="#10263D" strokeWidth={0.3} />
            </g>
          </svg>
          <h3 className="mt-4 text-center font-round text-[24px] leading-tight md:text-[32px]">{c.name}</h3>
          <p className="text-center">{c.line}</p>
        </div>
      ))}
    </div>
    <dl className="mt-10 border-t-[3px] border-ink">
      {ROWS.map((r) => (
        <div key={r.name} className="border-b border-neutral-300 py-4">
          <dt className="font-round text-xl">{r.name}</dt>
          <dd className="mt-1.5 grid grid-cols-3 gap-3 leading-relaxed md:gap-8 md:text-center md:text-[17px]">
            {r.v.map((x, i) => (
              <span key={i} className={i === 0 ? 'font-bold' : ''}>
                {x}
              </span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
    <div className="mt-14">
      <QaList items={FAQ} title="換過來會不會很難" />
    </div>
  </div>
);

export default SportComparison;
