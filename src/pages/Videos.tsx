import { useMemo, useState } from 'react';
import PageHero from '../components/layout/PageHero';
import SEOHead from '../components/common/SEOHead';
import Chips from '../components/common/Chips';
import { VIDEO_TUTORIALS, VIDEO_CATEGORIES, VIDEO_LEVELS, type VideoCategory, type VideoTutorial } from '../data/videosData';

/** 有確定的影片編號就直接開，沒有就用關鍵字搜尋 */
const urlOf = (v: VideoTutorial) =>
  /^[\w-]{11}$/.test(v.youtubeId) ? `https://www.youtube.com/watch?v=${v.youtubeId}` : `https://www.youtube.com/results?search_query=${encodeURIComponent(v.searchQuery || v.titleEn)}`;

/** 照程度排成一條進度，先看哪支一目了然 */
const Videos = () => {
  const [cat, setCat] = useState<'全部' | VideoCategory>('全部');
  const list = useMemo(() => VIDEO_TUTORIALS.filter((v) => cat === '全部' || v.category === cat), [cat]);

  return (
    <>
      <SEOHead page="videos" />
      <PageHero title="匹克球教學影片" lead={`${VIDEO_TUTORIALS.length} 支國外名師的教學，照程度排好，每支都附中文重點。`} />
      <div className="container mx-auto max-w-6xl px-4 py-10 md:py-14">
        <Chips
          label="影片主題"
          value={cat}
          onChange={setCat}
          options={[{ value: '全部', label: '全部', count: VIDEO_TUTORIALS.length }, ...VIDEO_CATEGORIES.map((c) => ({ value: c, label: c, count: VIDEO_TUTORIALS.filter((v) => v.category === c).length })).filter((o) => o.count)]}
        />
        {VIDEO_LEVELS.map((level) => {
          const items = list.filter((v) => v.level === level);
          if (!items.length) return null;
          return (
            <section key={level} className="mt-12 grid gap-x-12 gap-y-3 md:grid-cols-[180px_1fr]">
              <h2 className="font-round text-[40px] leading-none md:sticky md:top-28 md:self-start md:text-[56px]">{level}</h2>
              <ul className="border-t-[3px] border-ink">
                {items.map((v) => (
                  <li key={v.slug} className="border-b border-neutral-300">
                    <a href={urlOf(v)} target="_blank" rel="noopener noreferrer" className="group grid grid-cols-[72px_1fr] gap-4 py-5 md:grid-cols-[96px_1fr] md:gap-6">
                      {/* 播放鍵是一顆球 */}
                      <span aria-hidden className="relative grid h-[72px] w-[72px] place-items-center rounded-full border-[3px] border-ink bg-white transition-colors group-hover:bg-ball md:h-24 md:w-24">
                        <svg viewBox="0 0 24 24" className="h-8 w-8 translate-x-0.5 md:h-10 md:w-10" fill="currentColor">
                          <path d="M7 4.5v15l12.5-7.5z" />
                        </svg>
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xl font-bold leading-snug group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4 md:text-2xl">{v.title}</span>
                        <span className="mt-1 block text-[15px] text-neutral-600">
                          <strong className="tabular-nums text-ink">{v.duration}</strong>　{v.channel}　{v.language}
                        </span>
                        <span className="mt-2 block max-w-[40em] text-[17px] leading-relaxed">{v.whyWatch}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <p className="mt-10 max-w-[42em] text-[15px] leading-relaxed text-neutral-600">影片會在 YouTube 開啟，版權屬於原頻道。少數影片會先帶你到搜尋結果，再從裡面挑。</p>
      </div>
    </>
  );
};

export default Videos;
