import { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import PaddleVisual from '../components/equipment/PaddleVisual';
import StatRadar from '../components/players/StatRadar';
import { PADDLE_DATABASE } from '../data/paddleDatabase';
import { getPlayerBySlug, PLAYERS } from '../data/playersData';
import { ROUTES } from '../utils/constants';
import { plainText } from '../utils/plainText';

const H2 = 'font-round text-[32px] leading-tight md:text-[44px]';
/** 球拍名稱對得上資料庫才給連結；對不上就只寫名字 */
const words = (s: string) => s.toLowerCase().replace(/\(.*?\)/g, '').split(/[\s/]+/).filter(Boolean);
const findPaddle = (name: string) => {
  const w = words(name);
  return PADDLE_DATABASE.find((p) => {
    const full = words(`${p.brand} ${p.model}`);
    return w.length > 1 && w.every((x) => full.includes(x));
  });
};

/** 「男雙 #1, 男單 Top 5」這種寫法自己就帶名次，其他的才接上世界第幾 */
const rankText = (category = '', rank: number) =>
  /#|Top/.test(category) ? `世界排名 ${category.replace(/\s*#\s*(\d+)/g, '第 $1').replace(/\s*Top\s*(\d+)/g, '前 $1').replace(/,\s*/g, '、')}` : `${category}世界第 ${rank}`;

const PlayerDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const player = slug ? getPlayerBySlug(slug) : undefined;

  useEffect(() => {
    if (!player) return;
    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: player.name,
      alternateName: player.nameZh,
      nationality: player.country,
      birthDate: player.birthYear ? `${player.birthYear}-01-01` : undefined,
      height: player.height,
      jobTitle: 'Professional Pickleball Player',
      knowsAbout: ['Pickleball', 'Professional Sports'],
      description: player.bio,
      sponsor: player.sponsors?.map(s => ({ '@type': 'Organization', name: s })),
      award: player.achievements.map(a => `${a.year} ${a.event}`),
      url: `https://picklemastertw.com/players/${player.slug}`,
    };
    const base = 'https://picklemastertw.com';
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首頁', item: base + '/' },
        { '@type': 'ListItem', position: 2, name: '職業選手', item: base + '/pro-players/' },
        { '@type': 'ListItem', position: 3, name: player.name, item: `${base}/players/${player.slug}/` },
      ],
    };
    const inject = (obj: object, key: string) => {
      const old = document.querySelector(`script[data-structured="${key}"]`);
      if (old) old.remove();
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-structured', key);
      s.textContent = JSON.stringify(obj);
      document.head.appendChild(s);
      return s;
    };
    const s1 = inject(schema, 'player');
    const s2 = inject(breadcrumbSchema, 'player-breadcrumb');
    return () => { s1.remove(); s2.remove(); };
  }, [player]);

  if (!player) return <Navigate to="/pro-players" replace />;

  const related = (player.relatedPlayers ? player.relatedPlayers.map((s) => PLAYERS.find((p) => p.slug === s)) : PLAYERS.filter((p) => p.category === player.category && p.slug !== player.slug)).filter((p) => !!p).slice(0, 3);
  const paddle = findPaddle(player.paddle);
  const facts = [
    ['國籍', player.country],
    ['出生', player.birthYear && `${player.birthYear} 年`],
    ['身高', player.height],
    ['慣用手', player.hand],
    ['DUPR', player.duprRating],
    ['打法', player.playingStyle],
  ].filter((f) => f[1]);

  return (
    <div className="bg-white">
      <SEOHead
        customTitle={`${player.name} ${player.nameZh ? `(${player.nameZh}) ` : ''}完整資料 | 球拍、戰績、打法 | 匹克球選手`}
        customDescription={`${player.name} - ${player.country} 匹克球職業選手。${player.bio} 使用球拍：${player.paddle}。DUPR 評分 ${player.duprRating}。`}
      />

      <section className="border-t-[5px] border-white/90 bg-ink text-white">
        <div className="container mx-auto grid max-w-6xl items-center gap-x-10 gap-y-4 px-4 py-10 md:grid-cols-[1.35fr_1fr] md:py-14">
          <div>
            {player.rank && (
              <p className="inline-block rounded-full bg-ball px-4 py-1.5 text-[17px] font-bold text-ink">
                {rankText(player.rankCategory, player.rank)}
              </p>
            )}
            <h1 className="mt-4 font-round text-[clamp(44px,12vw,104px)] leading-[0.98] tracking-[-0.025em]">{player.name}</h1>
            {player.nameZh && player.nameZh !== player.name && <p className="mt-3 text-2xl">{player.nameZh}</p>}
            <p className="mt-5 max-w-[32em] text-[19px] leading-[1.75]">{plainText(player.bio)}</p>
          </div>
          <div className="mx-auto w-full max-w-[420px]">
            <StatRadar players={[player]} />
          </div>
        </div>
        <dl className="container mx-auto grid max-w-6xl grid-cols-2 gap-x-6 px-4 pb-10 sm:grid-cols-3 lg:grid-cols-6">
          {facts.map(([k, v]) => (
            <div key={k} className="border-t-2 border-white/40 py-3">
              <dt>{k}</dt>
              <dd className="font-round text-2xl leading-tight">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container mx-auto grid max-w-6xl gap-x-16 gap-y-14 px-4 py-14 md:grid-cols-2 md:py-20">
        <div>
          <h2 className={H2}>招牌球</h2>
          <p className="mt-4 text-[21px] leading-[1.6]">{plainText(player.signatureShot)}</p>
          {player.quote && <blockquote className="mt-8 border-l-[6px] border-ball pl-5 font-round text-[26px] leading-snug">「{player.quote.replace(/^["「]|["」]$/g, '')}」</blockquote>}

          <h2 className={`${H2} mt-12`}>用的球拍</h2>
          <div className="mt-4 flex items-center gap-6">
            {paddle && (
              <span className="flex h-[170px] w-[130px] shrink-0 items-center justify-center bg-ball">
                <PaddleVisual paddle={paddle} className="h-[150px] w-[100px] object-contain mix-blend-multiply" />
              </span>
            )}
            <div>
              <p className="font-round text-[26px] leading-tight">{player.paddle}</p>
              {paddle && (
                <Link to={`/paddles/${paddle.slug}`} className="mt-1 inline-flex min-h-[44px] items-center font-bold text-deck underline decoration-2 underline-offset-4">
                  看這支球拍
                </Link>
              )}
              {!!player.sponsors?.length && <p className="mt-1">贊助商：{player.sponsors.join('、')}</p>}
            </div>
          </div>
        </div>
        <div>
          <h2 className={`${H2} mb-4`}>拿過什麼</h2>
          <ol className="border-t-[3px] border-ink">
            {player.achievements.map((a, i) => (
              <li key={i} className="grid grid-cols-[84px_1fr] gap-4 border-b border-neutral-300 py-3.5 text-[17px] leading-relaxed">
                <span className="font-round text-xl tabular-nums">{a.year}</span>
                {plainText(a.event)}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-kitchen-light">
          <div className="container mx-auto max-w-6xl px-4 py-12 md:py-16">
            <h2 className={`${H2} mb-6`}>也看看這幾位</h2>
            <ul className="grid gap-1 md:grid-cols-3">
              {related.map((p) => (
                <li key={p!.slug}>
                  <Link to={`/players/${p!.slug}`} className="flex h-full min-h-[130px] flex-col justify-end bg-ink p-5 text-white hover:bg-ball hover:text-ink">
                    <span className="font-round text-[28px] leading-tight">{p!.name}</span>
                    <span className="mt-1">
                      {p!.country}，{p!.playingStyle}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={ROUTES.PRO_PLAYERS} className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 text-[17px] font-bold text-white hover:bg-deck">
              回選手列表
            </Link>
          </div>
        </section>
      )}
    </div>
  );
};

export default PlayerDetail;
