import { Link } from 'react-router-dom';
import CourtNav from '../components/layout/CourtNav';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import { usePageTitle } from '../hooks/usePageTitle';
import { ROUTES } from '../utils/constants';

const LINK = 'font-bold text-deck underline decoration-2 underline-offset-4';

const NOTES = [
  {
    h: '資料怎麼來的',
    body: (
      <>
        球場一座一座查過，賽事和戰報都附上出處。查不到的就寫還沒公布，不亂猜。做法寫在
        <Link to={ROUTES.DATA_METHOD} className={`${LINK} mx-1`}>
          資料怎麼查證
        </Link>
        。
      </>
    ),
  },
  {
    h: '發現哪裡寫錯',
    body: (
      <>
        球場搬了、時間改了、比分不對，都請
        <Link to={ROUTES.CONTACT} className={`${LINK} mx-1`}>
          告訴我們
        </Link>
        ，查證後會改。
      </>
    ),
  },
  {
    h: '拿去用',
    body: (
      <>
        遊戲裡的 3D 球場開放下載，標上出處就能用。先去
        <Link to={ROUTES.COURT_TOUR} className={`${LINK} mx-1`}>
          3D 球場
        </Link>
        逛一圈。
      </>
    ),
  },
];

const About = () => {
  usePageTitle('關於我們');
  return (
    <div className="bg-white">
      <SEOHead page="about" />
      <PageHero title="關於匹克大師" lead="想讓台灣每個人都打得到匹克球。學規則、找球場、挑球拍、看比賽，都整理在這裡。" />

      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20" aria-labelledby="who">
        <div className="grid gap-x-16 gap-y-12 md:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 id="who" className="font-round text-[36px] leading-[1.1] md:text-[56px]">
              誰在做
            </h2>
            <p className="mt-5 text-[19px] leading-[1.8]">Max Wu，一個寫程式的球友。網站、地圖、遊戲和 3D 球場都是自己做的，原始碼放在 GitHub 上。</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="https://github.com/wutiger555/picklemaster-tw" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
                看原始碼
              </a>
              <a href="https://github.com/wutiger555" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full bg-neutral-100 px-6 text-[17px] font-bold hover:bg-ball">
                Max 的 GitHub
              </a>
            </div>
          </div>
          <dl className="self-start border-t-[3px] border-ink">
            {NOTES.map((n) => (
              <div key={n.h} className="border-b border-neutral-300 py-5">
                <dt className="font-round text-[26px] leading-tight">{n.h}</dt>
                <dd className="mt-2 text-[17px] leading-[1.8]">{n.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-turf-dark text-white" aria-labelledby="what">
        <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 id="what" className="mb-8 font-round text-[36px] leading-[1.1] md:text-[56px]">
            這裡有什麼
          </h2>
          <CourtNav />
        </div>
      </section>
    </div>
  );
};

export default About;
