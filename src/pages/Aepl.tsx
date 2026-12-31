import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import QaList from '../components/common/QaList';
import PageHero from '../components/layout/PageHero';
import SeasonRally from '../components/home/SeasonRally';
import { usePageTitle } from '../hooks/usePageTitle';
import { plainText } from '../utils/plainText';
import { AEPL_LEAGUE, AEPL_TEAMS, AEPL_STATIONS, AEPL_PLAYERS_SPOTLIGHT, AEPL_PRESEASON_RESULTS, AEPL_INTEL, AEPL_SOURCES, AEPL_STATION_REPORTS } from '../data/aeplData';
import { setJsonLd } from '../utils/initialPage';

const H2 = 'font-round text-[36px] leading-[1.1] md:text-[56px]';

const FAQS = [
  { q: 'AEPL 是什麼？', a: 'AEPL（亞洲菁英匹克球聯盟）是台灣第一個匹克球職業聯賽，由亞洲菁英匹克球股份有限公司於 2026 年 5 月成立，定位為「台灣匹克球賽事的最高殿堂」。創始賽季 6 支企業隊、全台 8 站巡迴、總獎金新台幣 100 萬元，藝人林志穎擔任賽事大使。' },
  { q: 'AEPL 的比賽怎麼進行？', a: '採企業隊際制：每隊編制 6-10 名選手，每個分站登錄 4 人出賽，創始賽季 8 月到 12 月巡迴全台 8 站，12 月 19、20 日在宜蘭打年度總決賽。分站刻意選在人潮聚集的公共場域（如台中火車站空中廊道、高雄駁二特區），讓路過民眾就能看到職業比賽。' },
  { q: 'AEPL 2026 年度總冠軍是誰？', a: '台南旭日雷霆。12 月 20 日在宜蘭運動公園的年度總決賽，以 3:0（21:10、21:20、21:13）擊敗新北蘆沐，拿下隊史首冠。季軍是桃園永豐雲豹，八個分站中拿了六座冠軍。' },
  { q: '有哪些球隊？', a: '創始賽季共 6 隊：台南旭日雷霆（尚騰汽車×寶嘉聯合，年度總冠軍）、桃園永豐雲豹（TPBL 雲豹體系，八個分站六冠）、新竹 YANKEY ACE（新竹、桃園站冠軍）、新北蘆沐（年度亞軍）、Ahhh（台北場館品牌）、富瑞特科技。' },
  {
    q: '在哪裡可以看比賽？',
    a: '分站均在開放公共場域舉行，現場觀賽免費。創始賽季走過：台中火車站空中廊道、高雄駁二特區、宜蘭運動公園、新竹孔廟前廣場、新北市政府市民廣場、台北 101 水舞廣場（因雨移至桃園補賽）、桃園藝文廣場、台南市體育公園，總決賽在宜蘭運動公園風雨球場。2027 年第二季的賽程還沒公布。',
  },
];

/** 戰報裡同一隊有好幾種寫法，用共同的字認 */
const KEY: Record<string, string> = {
  'tainan-sunrise-thunder': '雷霆',
  'taoyuan-leopards': '雲豹',
  ahhh: 'Ahhh',
  lumu: '蘆沐',
  'frt-tech': '富瑞特',
  'hsinchu-yankey-ace': 'YANKEY',
};
const DONE = AEPL_STATION_REPORTS.slice().sort((a, b) => a.station - b.station);
type Place = '冠' | '亞' | '季';
const placeOf = (key: string, r: (typeof DONE)[number]): Place | undefined => {
  if (r.champion.includes(key)) return '冠';
  if (r.runnerUp.includes(key)) return '亞';
  const third = r.semis.find((s) => s.startsWith('季軍戰'))?.match(/^季軍戰：(.+?) (?:\d:\d|勝)/)?.[1];
  return third?.includes(key) ? '季' : undefined;
};
const BOARD = AEPL_TEAMS.map((team) => {
  const places = DONE.map((r) => placeOf(KEY[team.id], r));
  const n = (p: Place) => places.filter((x) => x === p).length;
  return { team, places, order: (places[DONE.findIndex((r) => r.title === '年度總決賽')] === '冠' ? 1000 : 0) + n('冠') * 100 + n('亞') * 10 + n('季') };
}).sort((a, b) => b.order - a.order);
const PLACE_STYLE: Record<Place, string> = { 冠: 'bg-ball', 亞: 'bg-kitchen', 季: 'bg-white' };

/** 創始賽季都在 2026 年；比完但資料還沒補的站，不能再寫成下一站 */
const isPast = (label: string) => {
  const m = label.match(/(\d+) 月 (\d+)(?:\s*-\s*(\d+))? 日/);
  return !!m && Date.now() > new Date(2026, +m[1] - 1, +(m[3] ?? m[2]) + 1).getTime();
};

const ROUNDS = [
  { name: '男雙', who: ['男', '男'] },
  { name: '女雙', who: ['女', '女'] },
  { name: '混雙', who: ['男', '女'] },
  { name: '混雙', who: ['男', '女'] },
];

const Dot = ({ p }: { p: Place }) => <span className={`grid h-9 w-9 place-items-center rounded-full border-[3px] border-ink font-bold leading-none xl:h-10 xl:w-10 ${PLACE_STYLE[p]}`}>{p}</span>;

const Aepl = () => {
  usePageTitle('AEPL 職業聯賽專區');

  useEffect(() => {
    const base = 'https://picklemastertw.com';
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'SportsOrganization',
          name: AEPL_LEAGUE.name,
          alternateName: AEPL_LEAGUE.nameEn,
          sport: 'Pickleball',
          foundingDate: AEPL_LEAGUE.founded,
          areaServed: { '@type': 'Country', name: 'Taiwan' },
          url: `${base}/aepl/`,
          description: '台灣第一個匹克球職業聯賽：6 支企業隊、全台 8 站巡迴、總獎金新台幣 100 萬元。',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: '首頁', item: base + '/' },
            { '@type': 'ListItem', position: 2, name: 'AEPL 職業聯賽', item: `${base}/aepl/` },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        },
      ],
    };
    return setJsonLd('aepl', data).remove;
  }, []);

  const [id, setId] = useState(BOARD[0].team.id);
  const next = AEPL_STATIONS.find((s) => (s.status === 'live' || s.status === 'scheduled') && !isPast(s.dateLabel));

  return (
    <div className="bg-white">
      <SEOHead
        customTitle="AEPL 職業聯賽專區｜台灣匹克球職業聯盟 球隊・賽程・戰力分析"
        customDescription="台灣第一個匹克球職業聯賽 AEPL 完整追蹤：創始賽季由台南旭日雷霆奪下年度總冠軍，桃園永豐雲豹八個分站六冠；6 隊戰力卡、八站與總決賽戰報、比分、Dreambreaker 賽制解說。總獎金百萬的創始賽季一站掌握。"
      />

      <PageHero title="AEPL 職業聯賽專區" lead="台灣第一個匹克球職業聯賽。六支企業隊，全台八站，總獎金一百萬元。">
        {next && (
          <p className="inline-block rounded-full bg-ball px-5 py-2.5 text-[17px] font-bold text-ink">
            第 {next.station} 站，{next.dateLabel}，{next.city}
          </p>
        )}
      </PageHero>

      <div className="border-t-[5px] border-white">
        <SeasonRally full />
      </div>

      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20" aria-labelledby="teams">
        <h2 id="teams" className={H2}>
          六支球隊
        </h2>
        <p className="mb-8 mt-3 text-[17px] leading-relaxed">每站前三名，年度總冠軍排最前面。點隊名看是誰出錢、誰上場。</p>
        <div className="grid gap-x-10 gap-y-10 lg:grid-cols-[1.7fr_1fr]">
          <div className="no-scrollbar -mx-4 min-w-0 self-start overflow-x-auto px-4">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b-[3px] border-ink">
                  <th scope="col" className="sr-only">
                    球隊
                  </th>
                  {DONE.map((r) => (
                    <th key={r.station} scope="col" className="pb-2 text-center">
                      {r.title.replace(/站|年度/, '')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BOARD.map(({ team, places }) => (
                  <tr key={team.id} className={`border-b border-neutral-300 ${team.id === id ? 'bg-kitchen-light' : ''}`}>
                    <th scope="row" className="sticky left-0 bg-inherit p-0">
                      <button
                        type="button"
                        aria-pressed={team.id === id}
                        onClick={() => setId(team.id)}
                        className={`flex h-[60px] w-[150px] items-center px-3 text-left text-[17px] font-bold leading-tight hover:underline hover:decoration-2 hover:underline-offset-4 ${team.id === id ? '' : 'bg-white'}`}
                      >
                        {team.name}
                      </button>
                    </th>
                    {places.map((p, i) => (
                      <td key={DONE[i].station} className="px-1">
                        <span className="flex justify-center">{p ? <Dot p={p} /> : <span className="h-1 w-3 bg-neutral-300" aria-label="沒進前三" />}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div aria-live="polite" className="border-t-[5px] border-ink pt-5">
            {AEPL_TEAMS.map((t) => (
              <div key={t.id} hidden={t.id !== id}>
                <h3 className="font-round text-[32px] leading-tight">{t.name}</h3>
                <p className="mt-1">{[t.homeBase && `主場${t.homeBase}`, t.backer !== t.name && !t.backer.startsWith('待') && t.backer].filter(Boolean).join('，') || '背景還沒公布'}</p>
                <p className="mt-4 text-[17px] leading-[1.8]">{plainText(t.analysis)}</p>
                {t.knownPlayers.length > 0 && (
                  <dl className="mt-5 border-t border-neutral-300">
                    {t.knownPlayers.map((p) => (
                      <div key={p.name} className="grid grid-cols-[84px_1fr] gap-3 border-b border-neutral-300 py-3">
                        <dt className="font-bold">{p.name}</dt>
                        <dd className="leading-relaxed">{plainText(p.note)}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <details className="mt-4">
                  <summary className="inline-flex min-h-[44px] cursor-pointer items-center font-bold text-deck underline decoration-2 underline-offset-4">這一季的紀錄</summary>
                  <ul className="mt-2 space-y-2 leading-relaxed">
                    {t.facts.map((f) => (
                      <li key={f} className="border-b border-neutral-200 pb-2">
                        {plainText(f)}
                      </li>
                    ))}
                  </ul>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-deck text-white" aria-labelledby="format">
        <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 id="format" className={H2}>
            先拿三點的隊伍贏
          </h2>
          <p className="mt-3 max-w-[36em] text-[17px] leading-relaxed">每站一隊派四個人，先打四場雙打。打成二比二，就進第五點「Dreambreaker」，兩隊派人輪流單打，一路打到分出勝負。</p>
          <ol className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5 md:gap-5">
            {ROUNDS.map((r, i) => (
              <li key={i} className="border-[3px] border-white p-4">
                <span className="flex gap-2">
                  {r.who.map((w, k) => (
                    <span key={k} className={`grid h-11 w-11 place-items-center rounded-full border-[3px] border-ink font-bold text-ink ${w === '男' ? 'bg-kitchen' : 'bg-rally'}`}>
                      {w}
                    </span>
                  ))}
                </span>
                <span className="mt-6 block">第 {i + 1} 點</span>
                <span className="block font-round text-[28px] leading-tight">{r.name}</span>
              </li>
            ))}
            <li className="col-span-2 bg-ball p-4 text-ink md:col-span-1">
              <span className="block h-11 w-11 rounded-full border-[3px] border-ink bg-white" aria-hidden />
              <span className="mt-6 block">打平才有</span>
              <span className="block font-round text-[28px] leading-tight">輪流單打</span>
            </li>
          </ol>
        </div>
      </section>

      <section className="container mx-auto max-w-6xl px-4 py-14 md:py-20" aria-labelledby="faces">
        <h2 id="faces" className={`${H2} mb-8`}>
          記住這幾個人
        </h2>
        <div className="grid gap-x-14 border-t-[3px] border-ink md:grid-cols-2">
          {AEPL_PLAYERS_SPOTLIGHT.map((p) => (
            <article key={p.name} className="border-b border-neutral-300 py-6">
              <h3 className="font-round text-[30px] leading-tight">{p.name}</h3>
              <p className="mt-1 font-bold">
                {p.team}，{p.role}
              </p>
              <p className="mt-3 text-[17px] leading-[1.8]">{plainText(p.story)}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {AEPL_PRESEASON_RESULTS.events.map((e) => (
            <div key={e.event}>
              <h3 className="mb-3 font-round text-2xl">季前賽{e.event}</h3>
              <ol className="flex flex-wrap gap-x-6 gap-y-3">
                {e.results.map((r) => (
                  <li key={r.name} className="flex items-center gap-2 text-[17px] font-bold">
                    <Dot p={r.place[0] as Place} />
                    {r.name}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <div className="container mx-auto grid max-w-6xl gap-x-14 gap-y-14 px-4 pb-20 lg:grid-cols-[1.5fr_1fr]">
        <QaList title="常見問題" items={FAQS} />
        <div>
          <h2 className="mb-5 font-round text-[32px] leading-tight md:text-5xl">還沒公布</h2>
          <ul className="border-t-[3px] border-ink">
            {AEPL_INTEL.pending.map((x) => (
              <li key={x} className="border-b border-neutral-300 py-3.5 text-[17px] leading-relaxed">
                {x}
              </li>
            ))}
          </ul>
          <p className="mt-6">
            <Link to="/articles/taiwan-pro-pickleball-2026" className="inline-flex min-h-[44px] items-center text-[17px] font-bold text-deck underline decoration-2 underline-offset-4">
              讀完整的產業分析
            </Link>
          </p>
          <details className="mt-2">
            <summary className="inline-flex min-h-[44px] cursor-pointer items-center font-bold text-deck underline decoration-2 underline-offset-4">資料來源，{AEPL_LEAGUE.lastUpdated} 更新</summary>
            <ul className="mt-2 space-y-2 text-[15px] leading-relaxed">
              {AEPL_SOURCES.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-deck">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </div>
  );
};

export default Aepl;
