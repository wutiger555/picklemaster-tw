import { Link } from 'react-router-dom';
import PaddleLab from '../components/equipment/PaddleLab';
import PaddleVisual from '../components/equipment/PaddleVisual';
import PickThree from '../components/equipment/PickThree';
import PageHero from '../components/layout/PageHero';
import QaList from '../components/common/QaList';
import SEOHead from '../components/common/SEOHead';
import { usePageTitle } from '../hooks/usePageTitle';
import { PADDLE_DATABASE } from '../data/paddleDatabase';
import { FAQ_DATA } from '../data/faqData';
import { ROUTES } from '../utils/constants';

const H2 = 'font-round text-[36px] leading-[1.1] md:text-[56px]';
/** 資料庫裡有代言選手的球拍，每位選手只放一支 */
const PRO = PADDLE_DATABASE.filter((p) => p.endorser && p.image)
  .filter((p, i, all) => all.findIndex((x) => x.endorser === p.endorser) === i)
  .slice(0, 5);

const QA = FAQ_DATA.filter((f) => f.category === '裝備器材').map((f) => ({ q: f.question, a: f.answer }));

const Equipment = () => {
  usePageTitle('匹克球裝備指南');
  return (
    <div className="bg-white">
      <SEOHead page="equipment" />
      <PageHero title="匹克球挑拍指南" lead="回答四題，馬上看到三支。想弄懂規格，再往下自己調一支。">
        <Link to={ROUTES.PADDLE_DATABASE} className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-ball hover:bg-deck-dark hover:text-white">
          直接看球拍資料庫
        </Link>
      </PageHero>

      <section id="recommender" className="container mx-auto max-w-6xl scroll-mt-24 px-4 py-14 md:py-20" aria-labelledby="pick">
        <h2 id="pick" className={`${H2} mb-9`}>
          哪一支適合你
        </h2>
        <PickThree />
      </section>

      <section id="guide" className="scroll-mt-24 bg-kitchen" aria-labelledby="lab">
        <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 id="lab" className={H2}>
            自己調一支拍
          </h2>
          <p className="mb-9 mt-3 max-w-[34em] text-[17px] leading-relaxed">厚一點、重一點，球會怎麼變？拉拉看，右邊的分數會跟著動。</p>
          <PaddleLab />
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20" aria-labelledby="limit">
        <div className="grid items-center gap-x-14 gap-y-8 md:grid-cols-2">
          <div>
            <h2 id="limit" className={H2}>
              比賽能用的大小
            </h2>
            <p className="mt-4 max-w-[30em] text-[17px] leading-relaxed">
              拍長不能超過 43 公分（17 吋），長加寬不能超過 61 公分（24 吋）。厚度和重量沒有規定。要打有認證的比賽，買之前先確認球拍有 USAP 認證。
            </p>
          </div>
          <svg viewBox="0 0 420 330" className="block w-full max-w-[460px] justify-self-center" role="img" aria-label="球拍長最多 43 公分，長加寬最多 61 公分">
            <rect x={120} y={20} width={150} height={190} rx={46} fill="#E4F03F" stroke="#10263D" strokeWidth={7} />
            <path d="M181 205h28l-3 34h-22z" fill="#E4F03F" stroke="#10263D" strokeWidth={6} strokeLinejoin="round" />
            <rect x={182} y={232} width={26} height={78} rx={6} fill="#10263D" />
            <path d="M310 20V310M298 20h24M298 310h24" stroke="#D9502F" strokeWidth={5} />
            <text x={328} y={172} fontSize={22} fontWeight={700} fill="#10263D">
              長 43
            </text>
            <path d="M120 115H270" stroke="#D9502F" strokeWidth={5} strokeDasharray="2 10" strokeLinecap="round" />
            <text x={195} y={103} textAnchor="middle" fontSize={20} fontWeight={700} fill="#10263D">
              長＋寬 61
            </text>
          </svg>
        </div>
      </section>

      <section id="pro-paddles" className="scroll-mt-24 bg-ink text-white" aria-labelledby="pro">
        <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 id="pro" className={H2}>
            職業選手拿什麼拍
          </h2>
          <ul className="no-scrollbar -mx-4 mt-9 flex gap-4 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-5 md:gap-x-6 md:gap-y-12 md:px-0">
            {PRO.map((p) => (
              <li key={p.slug} className="w-[46vw] shrink-0 md:w-auto">
                <Link to={`/paddles/${p.slug}`} className="group block">
                  <span className="flex h-[230px] items-center justify-center bg-white transition-colors group-hover:bg-ball">
                    <PaddleVisual paddle={p} className="h-[200px] w-[120px] object-contain mix-blend-multiply transition-transform duration-300 group-hover:-rotate-6" />
                  </span>
                  <span className="mt-3 block font-round text-[22px] leading-tight">{p.endorser}</span>
                  <span className="mt-1 block text-white/85">
                    {p.brand} {p.model}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link to={ROUTES.PRO_PLAYERS} className="mt-10 inline-flex h-12 items-center rounded-full bg-ball px-6 text-[17px] font-bold text-ink hover:bg-white">
            看選手資料
          </Link>
        </div>
      </section>

      <div className="container mx-auto max-w-4xl px-4 py-14 md:py-20">
        <QaList title="買之前常問的" items={QA} />
      </div>
    </div>
  );
};

export default Equipment;
