import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import PageHero from '../components/layout/PageHero';
import { CourtLines } from '../components/board/CourtBoard';
import { ROUTES } from '../utils/constants';

/** 工具頁的每一塊都先給你看它做出來的東西長怎樣 */

const ScoreArt = () => {
  const [s, setS] = useState<[number, number]>([9, 7]);
  return (
    <div className="grid grid-cols-2 gap-2">
      {s.map((n, i) => (
        <button
          key={i}
          type="button"
          onClick={() => setS((p) => (i ? [p[0], (p[1] + 1) % 12] : [(p[0] + 1) % 12, p[1]]))}
          aria-label={`${i ? '對方' : '我方'}加一分，目前 ${n} 分`}
          className={`relative z-10 h-32 font-round text-7xl tabular-nums leading-none sm:h-40 sm:text-8xl ${i ? 'bg-rally' : 'bg-ball'} text-ink`}
        >
          {n}
        </button>
      ))}
    </div>
  );
};

const PEOPLE = ['安', '柏', '嘉', '德', '恩', '芳'];
const RotationArt = () => {
  const [r, setR] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setInterval(() => setR((x) => x + 1), 2200);
    return () => window.clearInterval(t);
  }, []);
  // 6 個人、4 個位子，其餘在場邊等；每輪順移兩位
  const seat: [number, number][] = [[16, 28], [16, 72], [50, 28], [50, 72], [86, 28], [86, 72]];
  return (
    <div className="relative h-32 sm:h-40" aria-hidden>
      <div className="absolute inset-y-0 left-0 w-[68%] border-2 border-white bg-deck">
        <span className="absolute inset-y-[-6px] left-1/2 w-1 -translate-x-1/2 bg-ink" />
      </div>
      {PEOPLE.map((p, i) => {
        const at = seat[(i + r * 2) % 6];
        return (
          <span key={p} style={{ left: `${at[0]}%`, top: `${at[1]}%` }} className="absolute grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ink bg-white font-bold transition-all duration-700">
            {p}
          </span>
        );
      })}
    </div>
  );
};

const BracketArt = () => (
  <svg viewBox="0 0 300 130" className="h-32 w-full sm:h-40" aria-hidden>
    <g fill="none" stroke="#10263D" strokeWidth="4">
      <path d="M60,16H105V48H60M105,32H150M60,82H105V114H60M105,98H150M150,32V98M150,65H205" />
    </g>
    {[16, 48, 82, 114].map((y, i) => (
      <rect key={y} x="6" y={y - 12} width="62" height="24" className={i === 1 ? 'fill-ball' : 'fill-white'} stroke="#10263D" strokeWidth="3" />
    ))}
    <path d="M105,48V32H150V65H205M68,48H105" fill="none" stroke="#C3D021" strokeWidth="6" />
    <path d="M222,40h42v20a21,21 0 0 1 -42,0zM222,46h-12c0,14 5,20 14,20M264,46h12c0,14 -5,20 -14,20M243,81v14M228,99h30" fill="#E4F03F" stroke="#10263D" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);

const DuprArt = () => (
  <svg viewBox="0 0 300 130" className="h-32 w-full sm:h-40" aria-hidden>
    <path d="M8,108H292" stroke="#10263D" strokeWidth="3" />
    <path d="M14,92L62,84L108,90L156,62L204,68L258,30" fill="none" stroke="#2C7A57" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
    {[[14, 92], [62, 84], [108, 90], [156, 62], [204, 68]].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="7" fill="#fff" stroke="#10263D" strokeWidth="3" />
    ))}
    <circle cx="258" cy="30" r="13" fill="#E4F03F" stroke="#10263D" strokeWidth="3" />
    <text x="150" y="36" fontSize="28" fontWeight="800" fill="#10263D">
      +0.05
    </text>
  </svg>
);

const LinesArt = () => (
  <svg viewBox="26 26 480 240" className="h-32 w-full sm:h-40" aria-hidden>
    <CourtLines layout="landscape" />
  </svg>
);

const LadderArt = () => (
  <div className="flex h-32 items-end gap-1.5 sm:h-40" aria-hidden>
    {[2, 2.5, 3, 3.5, 4, 4.5, 5.5].map((n, i) => (
      <span key={n} style={{ height: `${34 + i * 11}%` }} className={`flex flex-1 justify-center border-2 border-ink pt-1.5 text-sm font-bold tabular-nums ${i === 3 ? 'bg-ball' : i < 3 ? 'bg-turf text-white' : 'bg-white'}`}>
        {n.toFixed(1)}
      </span>
    ))}
  </div>
);

const Tile = ({ to, title, desc, art, className = '' }: { to: string; title: string; desc: string; art: ReactNode; className?: string }) => (
  <article className={`group relative flex flex-col p-5 sm:p-6 ${className}`}>
    {art}
    <h2 className="mt-5 font-round text-[26px] leading-tight">
      <Link to={to} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">
        {title}
      </Link>
    </h2>
    <p className="mt-1 text-[17px] leading-relaxed">{desc}</p>
  </article>
);

const Tools = () => (
  <div className="bg-white">
    <SEOHead page="tools" />
    <PageHero title="匹克球工具" lead="上場前、比賽中會用到的都在這裡。免下載、免註冊，打開就能用。" />
    <div className="container mx-auto max-w-6xl px-4 py-8 md:py-12">
      <div className="grid gap-4 md:grid-cols-6">
        <Tile to={ROUTES.SCORER} title="計分器" desc="單打、雙打，11、15、21 分制。上面的數字可以先按按看。" art={<ScoreArt />} className="bg-kitchen-light md:col-span-3" />
        <Tile to={ROUTES.TOOL_ROTATION} title="輪轉排程" desc="4 到 16 人約球，自動排誰跟誰打、誰休息。" art={<RotationArt />} className="bg-kitchen md:col-span-3" />
        <Tile to={ROUTES.TOOL_BRACKET} title="籤表產生器" desc="單淘汰、循環賽，排好直接列印。" art={<BracketArt />} className="bg-kitchen-light md:col-span-2" />
        <Tile to={ROUTES.TOOL_DUPR} title="DUPR 模擬器" desc="這場贏了或輸了，分數大概怎麼變。" art={<DuprArt />} className="bg-kitchen-light md:col-span-2" />
        <Tile to={ROUTES.TOOL_COURT_LINES} title="場地劃線" desc="標準尺寸，還有羽球場怎麼改。" art={<LinesArt />} className="bg-turf text-white md:col-span-2" />
        <Tile to={ROUTES.RATINGS} title="DUPR 評級" desc="3.5 是多強？每一級打得到什麼、下一級差什麼。" art={<LadderArt />} className="bg-kitchen-light md:col-span-6" />
      </div>
    </div>
  </div>
);

export default Tools;
