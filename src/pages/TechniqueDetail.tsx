import { useParams, Link, Navigate } from 'react-router-dom';
import { getTechniqueBySlug, TECHNIQUES } from '../data/techniquesData';
import SEOHead from '../components/common/SEOHead';
import PageHero from '../components/layout/PageHero';
import CourtBoard from '../components/board/CourtBoard';
import LevelBalls from '../components/common/LevelBalls';
import { TECHNIQUE_BOARDS } from '../data/boards';
import TechniqueVisuals from '../components/techniques/TechniqueVisuals';
import { useEffect } from 'react';

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-12">
    <h2 className="mb-4 font-round text-[28px]">{title}</h2>
    {children}
  </section>
);

const Mark = ({ ok }: { ok: boolean }) => (
  <svg viewBox="0 0 24 24" className={`mt-0.5 h-6 w-6 shrink-0 ${ok ? 'text-turf' : 'text-rally'}`} fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={ok ? 'M5 12.5l5 5L19.5 7' : 'M6 6l12 12M18 6L6 18'} />
  </svg>
);

const TechniqueDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const technique = slug ? getTechniqueBySlug(slug) : undefined;

  // 注入 HowTo structured data
  useEffect(() => {
    if (!technique) return;
    const howToSchema = {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: `如何學會${technique.name} (${technique.nameEn})`,
      description: technique.tagline,
      totalTime: `PT${technique.timeToLearn.replace(/[^0-9]/g, '') || '2'}W`,
      step: technique.steps.map((s, i) => ({
        '@type': 'HowToStep',
        position: i + 1,
        name: s.title,
        text: s.description,
      })),
    };
    const base = 'https://picklemastertw.com';
    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: '首頁', item: base + '/' },
        { '@type': 'ListItem', position: 2, name: '技巧百科', item: base + '/techniques/' },
        { '@type': 'ListItem', position: 3, name: `${technique.name}（${technique.nameEn}）`, item: `${base}/techniques/${technique.slug}/` },
      ],
    };
    const inject = (obj: object, key: string) => {
      const old = document.querySelector(`script[data-structured="${key}"]`);
      if (old) old.remove();
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-structured', key);
      script.textContent = JSON.stringify(obj);
      document.head.appendChild(script);
      return script;
    };
    const s1 = inject(howToSchema, 'technique-howto');
    const s2 = inject(breadcrumbSchema, 'technique-breadcrumb');
    return () => { s1.remove(); s2.remove(); };
  }, [technique]);

  if (!technique) return <Navigate to="/techniques" replace />;

  const board = TECHNIQUE_BOARDS[technique.slug];
  const related = technique.relatedTechniques
    .map(s => TECHNIQUES.find(t => t.slug === s))
    .filter(Boolean);

  return (
    <>
      <SEOHead
        customTitle={`${technique.name} (${technique.nameEn}) 完整教學 | 匹克球技巧百科`}
        customDescription={`${technique.tagline} — 深度步驟分解、常見錯誤、練習菜單與職業選手心法，讓你快速掌握這個${technique.level}級技巧。`}
      />
      <div className="bg-white">
        <PageHero
          title={technique.name}
          lead={technique.tagline}
          aside={board && <CourtBoard board={board} layout="landscape" label={`${technique.name}示範`} dark />}
          wideAside
        >
          <dl className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-white/80">難度</dt>
              <dd className="mt-1 flex items-center gap-2 font-bold">
                <span className="rounded-full bg-white px-2 py-1 leading-none">
                  <LevelBalls value={technique.difficulty} className="align-middle" />
                </span>
                {technique.level}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-white/80">學習時間</dt>
              <dd className="mt-1 font-bold">{technique.timeToLearn}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm text-white/80">什麼時候用</dt>
              <dd className="mt-1 font-bold">{technique.whenToUse}</dd>
            </div>
          </dl>
        </PageHero>

        <div className="container mx-auto max-w-4xl px-4 pb-20 pt-10">
          <TechniqueVisuals slug={technique.slug} />

          <Section title="關鍵要點">
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {technique.keyPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-[17px] leading-relaxed">
                  <span aria-hidden className="mt-1.5 h-4 w-4 shrink-0 rounded-full border-2 border-ink bg-ball" />
                  {p}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="步驟分解">
            <ol className="border-l-4 border-turf">
              {technique.steps.map((s) => (
                <li key={s.title} className="relative pb-6 pl-7 last:pb-0">
                  <span aria-hidden className="absolute -left-[14px] top-0.5 h-6 w-6 rounded-full border-[3px] border-ink bg-ball" />
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 leading-relaxed text-neutral-700">{s.description}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section title="常見錯誤與修正">
            <ul className="divide-y divide-neutral-200 border-y-2 border-ink">
              {technique.commonMistakes.map((m) => (
                <li key={m.mistake} className="grid gap-x-8 gap-y-2 py-4 sm:grid-cols-2">
                  <p className="flex gap-3 leading-relaxed">
                    <Mark ok={false} />
                    <span>
                      <span className="sr-only">錯誤：</span>
                      {m.mistake}
                    </span>
                  </p>
                  <p className="flex gap-3 font-bold leading-relaxed">
                    <Mark ok />
                    <span>
                      <span className="sr-only">修正：</span>
                      {m.fix}
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="練習菜單">
            <ul className="grid gap-5 sm:grid-cols-2">
              {technique.drills.map((d) => (
                <li key={d.name} className="flex flex-col bg-kitchen-light p-5">
                  <h3 className="text-lg font-bold">{d.name}</h3>
                  <p className="mt-1 flex-1 leading-relaxed">{d.description}</p>
                  <p className="mt-3 font-round text-xl">{d.reps}</p>
                </li>
              ))}
            </ul>
          </Section>

          <section className="mb-12 bg-turf p-6 text-white md:p-8">
            <h2 className="font-round text-[28px]">職業選手心法</h2>
            <p className="mt-2 text-lg leading-relaxed">{technique.proTip}</p>
          </section>

          <Section title="看影片">
            <ul className="flex flex-wrap gap-3">
              {technique.videoKeywords.slice(0, 2).map((k) => (
                <li key={k}>
                  <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(k)}`} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center rounded-full border-2 border-ink px-5 py-1.5 font-bold hover:bg-ball">
                    在 YouTube 搜尋「{k}」
                  </a>
                </li>
              ))}
            </ul>
          </Section>

          {/* Related */}
          {related.length > 0 && (
            <Section title="相關技巧">
              <ul className="grid gap-6 sm:grid-cols-3">
                {related.map(
                  (r) =>
                    r && (
                      <li key={r.slug}>
                        <Link to={`/techniques/${r.slug}`} className="group block">
                          {TECHNIQUE_BOARDS[r.slug] && <CourtBoard board={TECHNIQUE_BOARDS[r.slug]} layout="landscape" still label={`${r.name}的站位與球路`} />}
                          <span className="mt-2 block font-bold underline-offset-4 group-hover:underline">{r.name}</span>
                        </Link>
                      </li>
                    ),
                )}
              </ul>
            </Section>
          )}
        </div>
      </div>
    </>
  );
};

export default TechniqueDetail;
