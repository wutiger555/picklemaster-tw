// 資料查證方法頁 /data-method
//
// 為什麼要有這一頁：本站最難被取代的不是「收了幾座球場」，而是每一筆都經過人工查證、
// 而且標示查證日期。這件事原本只散落在各球場頁的一行小字，對讀者與搜尋引擎都不明顯。
// 頁面上所有數字都從 courts.json 即時計算，不寫死 —— 寫死的數字遲早會變成謊話。
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Court, CourtsData } from '../types';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';

const daysSince = (iso?: string) => {
  if (!iso) return null;
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return null;
  return Math.floor((Date.now() - t) / 86400000);
};

const STEPS = [
  { title: '先確認真的有這座', body: '新球場來自協會名錄、運動部 iPlay、場館社群和你們的回報。要對得到地址和座標才收錄，只有一則貼文的不收。' },
  { title: '一座一座查，記下日期', body: '地址、幾面、室內戶外、收不收費、開到幾點。查證日期直接寫在球場頁，你看得到這筆是什麼時候確認的。' },
  { title: '每次更新，程式先掃一遍', body: '連結壞了、超過 120 天沒查、資料缺漏或格式不對，都會被挑出來。' },
  { title: '關了沒，用人看', body: '官網打得開不代表還在營業，我們遇過官網正常、Google 地圖卻標永久歇業的。確認歇業會寫【已歇業】，不會偷偷刪掉。' },
];

/** 一座球場一顆球，顏色是多久前查過 */
const AGES = [
  { label: '一個月內', max: 30, cls: 'bg-ball' },
  { label: '三個月內', max: 90, cls: 'bg-kitchen' },
  { label: '更久以前', max: Infinity, cls: 'bg-white' },
];
const ageOf = (d: number) => AGES.findIndex((a) => d <= a.max);

const DataMethod = () => {
  const [courts, setCourts] = useState<Court[] | null>(null);

  useEffect(() => {
    fetch('/data/courts.json')
      .then(r => r.json())
      .then((data: CourtsData) => setCourts(data.courts))
      .catch(() => setCourts([]));
  }, []);

  const stats = useMemo(() => {
    if (!courts || courts.length === 0) return null;
    const ages = courts.map(c => daysSince(c.last_updated)).filter((d): d is number => d !== null).sort((a, b) => a - b);
    if (ages.length === 0) return null;
    return {
      total: courts.length,
      verified: ages.length,
      ages,
      median: ages[Math.floor(ages.length / 2)],
      within90: ages.filter(d => d <= 90).length,
      newest: ages[0],
    };
  }, [courts]);

  return (
    <div className="bg-white">
      <SEOHead
        page="about"
        customTitle="球場資料怎麼來、怎麼查證｜Picklemaster 資料方法"
        customDescription={
          stats
            ? `本站 ${stats.total} 座匹克球場全部人工查證並標示查證日期，中位查證時距 ${stats.median} 天、${Math.round((stats.within90 / stats.verified) * 100)}% 在 90 天內確認過。說明資料來源、查證流程、歇業複查方式與錯誤回報管道。`
            : '本站匹克球場資料的來源、查證流程、歇業複查方式與錯誤回報管道。每座球場都標示最後查證日期。'
        }
      />

      <PageHero title="球場資料怎麼來、怎麼查證" lead="場館會搬家、會漲價、會歇業，過期的資訊會讓你白跑一趟。所以每一座都人工查過，查證日期直接標在球場頁上。" />

      <section className="container mx-auto min-h-[520px] max-w-6xl px-4 py-14 md:py-20">
        {stats && (
          <>
            <h2 className="font-round text-[36px] leading-[1.1] md:text-[56px]">{stats.total} 座，都查過</h2>
            <p className="mt-3 max-w-[36em] text-[17px] leading-relaxed">
              一顆球是一座球場。一半以上在 {stats.median} 天內查過，最近一次是 {stats.newest ? `${stats.newest} 天前` : '今天'}。數字是開這頁時現算的。
            </p>
            <div className="mt-7 flex flex-wrap gap-1.5" role="img" aria-label={`${stats.within90} 座在 90 天內查證過，共 ${stats.verified} 座`}>
              {stats.ages.map((d, i) => (
                <span key={i} className={`h-5 w-5 rounded-full border-2 border-ink md:h-6 md:w-6 ${AGES[ageOf(d)].cls}`} />
              ))}
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[17px]">
              {AGES.map((a, i) => (
                <li key={a.label} className="flex items-center gap-2.5">
                  <span aria-hidden className={`h-5 w-5 rounded-full border-2 border-ink ${a.cls}`} />
                  {a.label} <strong className="tabular-nums">{stats.ages.filter((d) => ageOf(d) === i).length} 座</strong>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="bg-kitchen-light">
        <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
          <h2 className="font-round text-[36px] leading-[1.1] md:text-[56px]">怎麼查</h2>
          <ol className="ml-3 mt-8 border-l-4 border-ink">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative pb-9 pl-10 last:pb-0">
                <span className="absolute -left-[24px] -top-1 grid h-11 w-11 place-items-center rounded-full border-4 border-ink bg-ball font-round text-xl">{i + 1}</span>
                <h3 className="font-round text-[26px] leading-tight">{s.title}</h3>
                <p className="mt-2 max-w-[42em] text-[17px] leading-relaxed">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container mx-auto grid max-w-6xl gap-x-16 gap-y-12 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h2 className="font-round text-[32px] leading-tight md:text-[44px]">看到錯的，跟我們說</h2>
          <p className="mt-3 text-[17px] leading-relaxed">地址、費用、時段跟現場不一樣，或有球場還沒收錄，寫信來。改好會一起更新查證日期。</p>
          <Link to="/contact" className="mt-5 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
            回報錯誤
          </Link>
        </div>
        <div>
          <h2 className="font-round text-[32px] leading-tight md:text-[44px]">資料從哪來</h2>
          <p className="mt-3 text-[17px] leading-relaxed">
            部分場館的位置、聯絡方式、交通和照片來自
            <a href="https://iplay.sports.gov.tw/" target="_blank" rel="noopener noreferrer" className="mx-1 font-bold text-deck underline decoration-2 underline-offset-4">
              運動部全國運動場館資訊網 iPlay
            </a>
            ，依政府網站資料開放宣告使用，球場頁上都有註明。其他是我們自己查的。
          </p>
        </div>
      </section>
    </div>
  );
};

export default DataMethod;
