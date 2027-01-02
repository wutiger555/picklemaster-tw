// 球場動態：/courts/updates
// 資料來自 src/data/courtUpdates.ts（預渲染腳本讀同一份）；球場名稱從 courts.json 取目前值，
// 改名後這頁自動跟著變。
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Court, CourtsData } from '../types';
import { courtSlug } from '../utils/slugify';
import { COURT_UPDATES, COURT_UPDATE_KIND_LABEL, type CourtUpdate, type CourtUpdateKind } from '../data/courtUpdates';
import HeroStats from '../components/layout/HeroStats';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';

const KIND_COLOR: Record<CourtUpdateKind, string> = { added: 'bg-ball', corrected: 'bg-kitchen', removed: 'bg-neutral-300', status: 'bg-rally' };
/** 一次先列幾座，其他的收起來 */
const LIMIT = 8;

const UpdateItem = ({ u, courts }: { u: CourtUpdate; courts: Map<number, Court> }) => {
  const [all, setAll] = useState(false);
  const [, m, d] = u.date.split('-');
  const ids = u.courtIds ?? [];
  return (
    <li className="grid gap-x-8 gap-y-3 border-b border-neutral-300 py-7 md:grid-cols-[130px_1fr]">
      <div className="flex items-center gap-3 md:block">
        <time dateTime={u.date} className="font-round text-[30px] leading-none tabular-nums">
          {Number(m)}/{Number(d)}
        </time>
        <p className="flex items-center gap-2 font-bold md:mt-2.5">
          <span aria-hidden className={`h-4 w-4 rounded-full border-2 border-ink ${KIND_COLOR[u.kind]}`} />
          {COURT_UPDATE_KIND_LABEL[u.kind]}
        </p>
      </div>
      <div className="min-w-0">
        <h3 className="text-xl font-bold leading-snug">{u.title}</h3>
        <p className="mt-2 max-w-[46em] text-[17px] leading-relaxed">{u.detail}</p>
        {!!u.removedNames?.length && <p className="mt-3 text-[17px] text-neutral-600 line-through">{u.removedNames.join('、')}</p>}
        {ids.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-0">
            {(all ? ids : ids.slice(0, LIMIT)).map((id) => {
              const c = courts.get(id);
              return (
                c && (
                  <Link key={id} to={`/courts/${courtSlug(id)}`} className="inline-flex min-h-[44px] items-center font-bold text-deck underline decoration-2 underline-offset-4 hover:text-ink">
                    {c.name}
                  </Link>
                )
              );
            })}
            {ids.length > LIMIT && (
              <button type="button" onClick={() => setAll(!all)} aria-expanded={all} className="h-11 rounded-full bg-neutral-100 px-5 font-bold hover:bg-ball">
                {all ? '收起來' : `再看 ${ids.length - LIMIT} 座`}
              </button>
            )}
          </div>
        )}
      </div>
    </li>
  );
};

const CourtUpdates = () => {
  const [courts, setCourts] = useState<Map<number, Court>>(new Map());
  const [total, setTotal] = useState<number | null>(null);

  useEffect(() => {
    fetch('/data/courts.json')
      .then(r => r.json())
      .then((data: CourtsData) => {
        setCourts(new Map(data.courts.map(c => [c.id, c])));
        setTotal(data.courts.length);
      })
      .catch(() => setTotal(0));
  }, []);

  const byMonth = useMemo(() => {
    const m = new Map<string, CourtUpdate[]>();
    COURT_UPDATES.forEach(u => {
      const ym = u.date.slice(0, 7);
      m.set(ym, [...(m.get(ym) || []), u]);
    });
    return [...m.entries()];
  }, []);

  // 本月統計：新增幾座、修正幾座（以球場數計，不是以紀錄筆數計）
  const latestMonth = byMonth[0];
  const monthStats = useMemo(() => {
    if (!latestMonth) return null;
    const count = (k: CourtUpdateKind) =>
      latestMonth[1].filter(u => u.kind === k).reduce((n, u) => n + (u.courtIds?.length || 0), 0);
    return { month: latestMonth[0], added: count('added'), corrected: count('corrected') };
  }, [latestMonth]);

  const lastDate = COURT_UPDATES[0]?.date;
  const [ym, setYm] = useState(latestMonth?.[0]);
  const list = byMonth.find((m) => m[0] === ym)?.[1] ?? [];
  // 每個月新增幾座：左到右由舊到新，柱子高度照數量
  const added = [...byMonth].reverse().map(([month, us]) => ({ month, n: us.filter((u) => u.kind === 'added').reduce((n, u) => n + (u.courtIds?.length || 0), 0), all: us.length }));
  const max = Math.max(1, ...added.map((a) => a.n));

  return (
    <div className="bg-white">
      <SEOHead
        page="courts"
        customTitle="匹克球場動態 2027｜新開球場、位置修正與歇業紀錄"
        customDescription={`台灣匹克球場地變動很快。這裡按月記錄本站新增的球場、修正的位置與地址、以及確認歇業或重複而移除的資料，最近更新 ${lastDate}。`}
      />

      <PageHero title="球場動態" lead="新開、搬家、歇業都記在這裡，每筆都查證過才上線；寫「待查證」的，去之前先打電話確認。">
        <HeroStats
          items={[
            { n: total ?? 0, label: '座收錄中' },
            { n: monthStats?.added ?? 0, label: `座在 ${Number(monthStats?.month.slice(5))} 月新增` },
            { n: monthStats?.corrected ?? 0, label: `座在 ${Number(monthStats?.month.slice(5))} 月修正` },
          ]}
        />
      </PageHero>

      <div className="container mx-auto max-w-6xl px-4 py-14 md:py-20">
        <h2 className="font-round text-[36px] leading-[1.1] md:text-[56px]">哪個月多了幾座</h2>
        <div className="mt-6 grid items-end gap-1" style={{ gridTemplateColumns: `repeat(${added.length}, minmax(0, 1fr))` }} role="group" aria-label="月份">
          {added.map((a) => {
            const on = a.month === ym;
            return (
              <button key={a.month} type="button" aria-pressed={on} aria-label={`${Number(a.month.slice(5))} 月，新增 ${a.n} 座，共 ${a.all} 筆`} onClick={() => setYm(a.month)} className="group flex h-[230px] flex-col justify-end text-center md:h-[280px]">
                <span className="font-round text-[28px] leading-tight tabular-nums md:text-[40px]">{a.n}</span>
                <span className={`block w-full border-[3px] border-ink ${on ? 'bg-ball' : 'bg-kitchen group-hover:bg-kitchen-light'}`} style={{ height: `${Math.max(3, (a.n / max) * 62)}%` }} />
                <span className={`mt-2 text-[17px] font-bold ${on ? 'underline decoration-[3px] underline-offset-4' : ''}`}>{Number(a.month.slice(5))} 月</span>
              </button>
            );
          })}
        </div>

        <h2 className="mt-14 border-b-[3px] border-ink pb-3 font-round text-[32px] leading-tight md:text-[44px]" aria-live="polite">
          {Number(ym?.slice(5))} 月的 {list.length} 筆
        </h2>
        <ol>
          {list.map((u) => (
            <UpdateItem key={`${u.date}-${u.title}`} u={u} courts={courts} />
          ))}
        </ol>
        <p className="mt-8 max-w-[42em] text-[17px] leading-relaxed">
          紀錄從 2026 年 7 月 30 日開始。知道哪裡開了新球場，或看到資料有錯，
          <Link to="/contact" className="font-bold text-deck underline decoration-2 underline-offset-4">
            告訴我們
          </Link>
          。
        </p>
      </div>
    </div>
  );
};

export default CourtUpdates;
