import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ZONES, zoneLinks, type Zone, type ZoneId } from '../../config/zones';
import ZoneIcon from './ZoneIcon';

/**
 * 整面球場就是選單。比例是真的：20 × 44 英尺，廚房深 7 英尺，
 * 所以格線用 15fr / 7fr / 7fr / 15fr。選一塊場地，球就飛過去落地，那一塊翻成球黃色並打開連結。
 * 寬螢幕橫放，手機直放；首頁與手機選單共用。
 */

const PLACE: Record<ZoneId, string> = {
  learn: 'col-start-1 row-start-1',
  courts: 'col-start-2 row-start-1 lg:col-start-1 lg:row-start-2',
  tools: 'col-span-2 row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:row-span-2',
  game: 'col-span-2 row-start-3 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:row-span-2',
  watch: 'col-start-1 row-start-4 lg:col-start-4 lg:row-start-1',
  gear: 'col-start-2 row-start-4 lg:col-start-4 lg:row-start-2',
};

const isKitchen = (id: ZoneId) => id === 'tools' || id === 'game';

/** 球在每一塊場地裡的落點（佔該區寬高的比例），避開文字 */
const spotOf = (id: ZoneId, landscape: boolean): [number, number] =>
  isKitchen(id) ? (landscape ? [0.5, 0.86] : [0.91, 0.74]) : landscape ? [0.88, 0.17] : [0.8, 0.86];

const BallSvg = () => (
  <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden>
    <circle cx="12" cy="12" r="11" className="fill-ball" stroke="#10263D" strokeWidth="1.6" />
    <g className="fill-ink" opacity="0.75">
      <circle cx="12" cy="12" r="1.7" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={12 + 6.4 * Math.cos((a * Math.PI) / 180)} cy={12 + 6.4 * Math.sin((a * Math.PI) / 180)} r="1.6" />
      ))}
    </g>
  </svg>
);

interface Props {
  initial?: ZoneId;
  onNavigate?: () => void;
  className?: string;
}

const CourtNav = ({ initial = 'learn', onNavigate, className = '' }: Props) => {
  const [active, setActive] = useState<ZoneId>(initial);
  const court = useRef<HTMLDivElement>(null);
  const zones = useRef<Partial<Record<ZoneId, HTMLDivElement | null>>>({});
  const ball = useRef<HTMLDivElement>(null);
  const shadow = useRef<HTMLDivElement>(null);
  const at = useRef<[number, number] | null>(null);
  const hover = useRef<number>();

  const spot = useCallback((id: ZoneId): [number, number] | null => {
    const box = court.current?.getBoundingClientRect();
    const z = zones.current[id]?.getBoundingClientRect();
    if (!box || !z || !z.width) return null;
    const [fx, fy] = spotOf(id, window.matchMedia('(min-width: 1024px)').matches);
    return [z.left - box.left + z.width * fx, z.top - box.top + z.height * fy];
  }, []);

  // 球飛到選中的場地：拋物線用放大與上移表示高度，影子留在地上
  useLayoutEffect(() => {
    const b = ball.current;
    const s = shadow.current;
    const to = spot(active);
    if (!b || !s || !to) return;
    const box = court.current!.getBoundingClientRect();
    const from = at.current ?? [box.width * 0.5, box.height + 60];
    at.current = to;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const d = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const N = 18;
    const frames: Keyframe[] = [];
    const shade: Keyframe[] = [];
    for (let i = 0; i <= N; i++) {
      const k = i / N;
      // 前 78% 是主弧線，後面是落地後的小彈跳
      const flight = Math.min(1, k / 0.78);
      const hop = k > 0.78 ? Math.sin((Math.PI * (k - 0.78)) / 0.22) * 0.22 : 0;
      const h = Math.sin(Math.PI * flight) + hop;
      const x = from[0] + (to[0] - from[0]) * flight;
      const y = from[1] + (to[1] - from[1]) * flight;
      frames.push({ transform: `translate(${x}px, ${y - h * Math.min(70, 18 + d * 0.12)}px) scale(${1 + h * 0.55}) rotate(${k * 300}deg)` });
      shade.push({ transform: `translate(${x + h * 10}px, ${y + 10}px) scale(${1 - h * 0.35})`, opacity: 0.32 - h * 0.18 });
    }
    const opt: KeyframeAnimationOptions = { duration: still ? 1 : Math.min(760, 360 + d * 0.55), fill: 'forwards', easing: 'linear' };
    const a1 = b.animate(frames, opt);
    const a2 = s.animate(shade, opt);
    return () => {
      // 中途改選就從目前畫面上的位置繼續飛
      const m = new DOMMatrix(getComputedStyle(b).transform);
      if (a1.playState === 'running') at.current = [m.e, m.f];
      a1.cancel();
      a2.cancel();
    };
  }, [active, spot]);

  // 版面改變（轉向、縮放）時把球放回正確位置
  useEffect(() => {
    const el = court.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const to = spot(active);
      if (!to || !ball.current || !shadow.current) return;
      if (ball.current.getAnimations().some((a) => a.playState === 'running')) return;
      at.current = to;
      ball.current.animate([{ transform: `translate(${to[0]}px, ${to[1]}px)` }], { duration: 1, fill: 'forwards' });
      shadow.current.animate([{ transform: `translate(${to[0]}px, ${to[1] + 10}px)`, opacity: 0.32 }], { duration: 1, fill: 'forwards' });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [active, spot]);

  useEffect(() => () => window.clearTimeout(hover.current), []);

  const renderZone = (z: Zone) => {
    const on = active === z.id;
    const kitchen = isKitchen(z.id);
    const links = zoneLinks(z).filter((l) => l.key);
    const id = `zone-${z.id}`;
    return (
      <div
        key={z.id}
        ref={(el) => {
          zones.current[z.id] = el;
        }}
        onPointerEnter={(e) => {
          if (e.pointerType !== 'mouse') return;
          window.clearTimeout(hover.current);
          hover.current = window.setTimeout(() => setActive(z.id), 110);
        }}
        onPointerLeave={() => window.clearTimeout(hover.current)}
        onFocus={(e) => {
          if (e.target instanceof HTMLAnchorElement) setActive(z.id);
        }}
        className={`relative flex flex-col transition-colors duration-300 ${PLACE[z.id]} ${
          on ? 'bg-ball text-ink' : kitchen ? 'bg-kitchen text-ink' : 'bg-deck text-white'
        } ${kitchen ? 'p-3.5 lg:p-4' : 'p-3.5 sm:p-5'}`}
      >
        {/* 手機上沒選中時整塊場地都是按鈕；寬螢幕放得下，連結一直都在 */}
        {!on && (
          <button type="button" onClick={() => setActive(z.id)} aria-expanded={false} aria-controls={id} className="absolute inset-0 z-10 cursor-pointer lg:hidden">
            <span className="sr-only">
              打開{z.name}：{z.blurb}
            </span>
          </button>
        )}
        <div className={`flex items-center gap-2 ${kitchen ? 'lg:flex-col lg:items-start' : ''}`}>
          <ZoneIcon id={z.id} className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" />
          <Link to={z.hub} onClick={onNavigate} className="font-round text-[22px] leading-tight underline-offset-4 hover:underline sm:text-[26px]">
            {z.name}
          </Link>
        </div>
        <p aria-hidden className={`${on ? 'hidden lg:block' : ''} mt-1.5 text-sm leading-snug sm:text-[15px] ${kitchen ? 'pr-12 text-ink/80 lg:pr-0' : on ? 'text-ink/80' : 'text-white/85'}`}>
          {z.blurb}
        </p>
        {/* 沒選中的場地畫上大圖示，空著的地方也看得出這裡是什麼 */}
        {!on && (
          <ZoneIcon
            id={z.id}
            className={`pointer-events-none absolute opacity-25 ${kitchen ? 'bottom-2 right-3 h-14 w-14 lg:bottom-7 lg:left-1/2 lg:right-auto lg:h-24 lg:w-24 lg:-translate-x-1/2' : 'bottom-3 right-3 h-20 w-20 lg:hidden'}`}
          />
        )}
        <ul id={id} className={`mt-1.5 ${on ? '' : 'max-lg:!hidden'} ${kitchen ? 'flex flex-wrap gap-x-4 pr-12 lg:block lg:pr-0' : 'lg:grid lg:grid-cols-2 lg:gap-x-4'}`}>
          {links.map((l) => (
            <li key={l.path}>
              <Link to={l.path} onClick={onNavigate} className="flex min-h-[34px] items-center text-[15px] font-bold underline-offset-4 hover:underline sm:text-base">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <nav aria-label="球場選單" className={`relative ${className}`}>
      <div
        ref={court}
        className="relative grid grid-cols-2 grid-rows-[minmax(218px,15fr)_minmax(102px,7fr)_minmax(102px,7fr)_minmax(218px,15fr)] gap-1 bg-white p-1 lg:aspect-[44/21] lg:grid-cols-[15fr_7fr_7fr_15fr] lg:grid-rows-2 xl:aspect-[44/19]"
      >
        {ZONES.map(renderZone)}
        {/* 球網：比球場寬一點，兩端有網柱 */}
        <div aria-hidden className="pointer-events-none absolute left-[-14px] right-[-14px] top-1/2 z-20 h-[7px] -translate-y-1/2 rounded-full bg-ink lg:bottom-[-14px] lg:left-1/2 lg:right-auto lg:top-[-14px] lg:h-auto lg:w-[7px] lg:-translate-x-1/2 lg:translate-y-0">
          <div className="absolute inset-x-1 top-1/2 h-[2px] -translate-y-1/2 bg-white lg:inset-y-1 lg:left-1/2 lg:right-auto lg:top-1 lg:h-auto lg:w-[2px] lg:-translate-x-1/2 lg:translate-y-0" />
        </div>
        <div ref={shadow} aria-hidden className="pointer-events-none absolute left-0 top-0 z-20 -ml-3 -mt-1.5 h-3 w-6 rounded-full bg-ink opacity-0" />
        <div ref={ball} aria-hidden className="pointer-events-none absolute left-0 top-0 z-30 -ml-[17px] -mt-[17px] h-[34px] w-[34px]">
          <BallSvg />
        </div>
      </div>
    </nav>
  );
};

export default CourtNav;
