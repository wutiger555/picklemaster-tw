import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import Chips from '../components/common/Chips';
import StatRadar from '../components/players/StatRadar';
import { SIDE } from '../components/players/statColors';
import { usePageTitle } from '../hooks/usePageTitle';
import { PLAYERS, PLAYER_CATEGORIES, getPlayerBySlug, type Player, type PlayerCategory } from '../data/playersData';

const RANKED = [...PLAYERS].sort((a, b) => (a.rank || 99) - (b.rank || 99));

/** 選手名單在左，右邊的記分板放著選中的兩位，可以直接比 */
const ProPlayers = () => {
  usePageTitle('頂尖選手資料庫');
  const [cat, setCat] = useState<'全部' | PlayerCategory>('全部');
  const [pick, setPick] = useState<string[]>(['ben-johns', 'anna-leigh-waters'].filter((s) => getPlayerBySlug(s)));
  const list = useMemo(() => RANKED.filter((p) => cat === '全部' || p.category === cat), [cat]);
  const chosen = pick.map((s) => getPlayerBySlug(s)).filter(Boolean) as Player[];

  // 最多兩位：再選第三位時，換掉比較早選的那位
  const toggle = (slug: string) => setPick((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug].slice(-2)));

  return (
    <>
      <SEOHead
        page="pro-players"
        customTitle={`世界頂尖匹克球選手 ${PLAYERS.length}+ 位完整資料庫 | Picklemaster Taiwan`}
        customDescription={`認識 ${PLAYERS.length}+ 位世界頂級匹克球選手。Ben Johns、Anna Leigh Waters、Federico Staksrud 等 PPA、MLP 頂尖選手的裝備、戰績、打法完整解析。`}
      />
      <PageHero title="世界頂尖匹克球選手" lead="挑兩位擺在一起，看誰的力量大、誰的控球穩。日本、越南、中國和台灣的代表也在名單裡。" />

      <div className="container mx-auto grid max-w-6xl items-start gap-x-12 gap-y-8 px-4 py-10 md:py-16 lg:grid-cols-[1fr_400px]">
        <section aria-label="對照" className="overflow-hidden bg-ink p-5 text-white lg:sticky lg:top-28 lg:order-2 lg:p-6">
          <StatRadar players={chosen} />
          <ul className="mt-2 divide-y divide-white/25 border-t border-white/25">
            {chosen.map((p, i) => (
              <li key={p.slug} className="flex gap-3 py-4">
                <span aria-hidden className="mt-1.5 h-5 w-5 shrink-0 rounded-full border-2 border-white" style={{ background: SIDE[i] }} />
                <div className="min-w-0">
                  <p className="font-round text-2xl leading-tight">{p.nameZh ?? p.name}</p>
                  <p className="mt-1 text-[15px] leading-relaxed">{p.signatureShot}</p>
                  <p className="text-[15px] leading-relaxed text-white/80">{p.paddle}</p>
                  <Link to={`/players/${p.slug}`} className="mt-1 inline-block py-1 font-bold underline decoration-2 underline-offset-4 hover:text-ball">
                    看完整介紹
                  </Link>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm leading-relaxed text-white/75">{chosen.length < 2 ? '再從名單點一位來比。' : '再點一位，會換掉先選的那位。'}五項分數是本站依公開戰績與打法的評估，不是官方數據。</p>
        </section>

        <section aria-label="選手名單" className="min-w-0">
          <Chips
            label="選手分類"
            value={cat}
            onChange={setCat}
            options={[
              { value: '全部', label: '全部', count: PLAYERS.length },
              ...PLAYER_CATEGORIES.map((c) => ({ value: c, label: c, count: PLAYERS.filter((p) => p.category === c).length })).filter((o) => o.count),
            ]}
          />
          <ul className="mt-5 border-t-[3px] border-ink">
            {list.map((p) => {
              const n = pick.indexOf(p.slug);
              return (
                <li key={p.slug} className="flex items-center border-b border-neutral-300">
                  <button type="button" aria-pressed={n >= 0} onClick={() => toggle(p.slug)} className="group flex min-w-0 flex-1 items-center gap-4 py-3.5 text-left">
                    <span className="w-9 shrink-0 text-right font-round text-[28px] leading-none tabular-nums">{p.rank ?? ''}</span>
                    <span aria-hidden className={`h-6 w-6 shrink-0 rounded-full border-2 transition-colors ${n >= 0 ? 'border-ink' : 'border-neutral-300 group-hover:border-ink'}`} style={{ background: n >= 0 ? SIDE[n] : undefined }} />
                    <span className="min-w-0">
                      <span className="block truncate font-round text-[22px] leading-tight md:text-[26px]">{p.nameZh ?? p.name}</span>
                      <span className="mt-0.5 block truncate text-[15px] text-neutral-600">
                        {p.countryFlag} {p.rankCategory ?? p.category}，{p.playingStyle}
                      </span>
                    </span>
                  </button>
                  <Link to={`/players/${p.slug}`} aria-label={`${p.name} 的完整介紹`} className="flex h-11 shrink-0 items-center px-3 text-[15px] font-bold text-deck underline-offset-4 hover:underline">
                    介紹
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </>
  );
};

export default ProPlayers;
