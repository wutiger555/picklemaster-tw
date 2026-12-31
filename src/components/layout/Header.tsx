import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '../../utils/constants';
import { ZONES, locateZone, type ZoneId } from '../../config/zones';
import SearchBar from '../search/SearchBar';
import CourtNav from './CourtNav';
import ZoneIcon from './ZoneIcon';

/** 遊戲是單獨的按鈕，其他五區是下拉選單 */
const MENU = ['learn', 'courts', 'watch', 'gear', 'tools'].map((id) => ZONES.find((z) => z.id === id)!);

const Header = () => {
  const { pathname } = useLocation();
  const here = locateZone(pathname)?.zone.id;
  const [open, setOpen] = useState<ZoneId | null>(null);
  const [mobile, setMobile] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const timer = useRef<number>();

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(null);
      setMobile(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
      window.clearTimeout(timer.current);
    };
  }, []);

  // 手機選單打開時鎖住背景捲動
  useEffect(() => {
    if (!mobile) return;
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = '';
    };
  }, [mobile]);

  // 滑鼠移進移出都延遲一下，斜著移到面板才不會閃掉
  const hover = (id: ZoneId | null, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(id), ms);
  };
  const mouse = (fn: () => void) => (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') fn();
  };

  const zone = MENU.find((z) => z.id === open);

  return (
    <header ref={bar} className="sticky top-0 z-50 border-b border-neutral-200 bg-white text-ink" onPointerLeave={mouse(() => hover(null, 220))}>
      <div className="container mx-auto flex h-16 max-w-6xl items-center gap-2 px-4">
        <Link to={ROUTES.HOME} className="mr-auto flex shrink-0 items-center gap-2" aria-label="匹克大師台灣首頁">
          <img src="/logo.webp?v=2" alt="" width={44} height={44} className="h-11 w-11 object-contain" />
          <span className="font-round text-xl leading-none">匹克大師</span>
        </Link>

        <nav aria-label="主選單" className="hidden items-center lg:flex">
          {MENU.map((z) => (
            <button
              key={z.id}
              type="button"
              aria-expanded={open === z.id}
              aria-controls="zone-panel"
              onPointerEnter={mouse(() => hover(z.id, open ? 60 : 130))}
              onClick={() => {
                window.clearTimeout(timer.current);
                setOpen(open === z.id ? null : z.id);
              }}
              className={`relative flex h-16 items-center gap-1.5 whitespace-nowrap px-3 text-base font-bold transition-colors ${open === z.id ? 'text-turf' : 'hover:text-turf'}`}
            >
              {z.name}
              {/* 目前所在的功能區：底線上停一顆球 */}
              {here === z.id && (
                <span aria-hidden className="absolute inset-x-3 bottom-0 h-1 bg-turf">
                  <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-ball" />
                </span>
              )}
            </button>
          ))}
        </nav>

        <div className="ml-2 hidden sm:block">
          <SearchBar variant="header" />
        </div>
        <Link
          to={ROUTES.GAME}
          className="ml-1 inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 text-[15px] font-bold text-ball transition-colors hover:bg-deck-dark"
        >
          <ZoneIcon id="game" className="h-5 w-5" />
          打遊戲
        </Link>
        <button
          type="button"
          onClick={() => setMobile(!mobile)}
          aria-expanded={mobile}
          aria-controls="mobile-court"
          className="-mr-2 grid h-11 w-11 place-items-center lg:hidden"
          aria-label={mobile ? '關閉選單' : '打開選單'}
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden>
            {/* 沒打開時是一面小球場 */}
            {mobile ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M5 2.5h14v19H5zM5 9h14M5 15h14M12 2.5V9M12 15v6.5" />}
          </svg>
        </button>
      </div>

      {zone && (
        <div id="zone-panel" onPointerEnter={mouse(() => window.clearTimeout(timer.current))} className="absolute inset-x-0 top-full hidden animate-slide-down border-b-4 border-ball bg-deck text-white shadow-xl shadow-ink/20 lg:block">
          <div className="container mx-auto grid max-w-6xl grid-cols-[220px_1fr] gap-10 px-4 py-8">
            <div>
              <ZoneIcon id={zone.id} className="h-10 w-10 text-ball" />
              <p className="mt-3 font-round text-3xl">{zone.name}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/85">{zone.blurb}</p>
            </div>
            <div className="grid grid-cols-3 gap-8">
              {zone.groups.map((g) => (
                <div key={g.title}>
                  <p className="border-b-2 border-white/80 pb-2 text-[15px] font-bold">{g.title}</p>
                  <ul className="mt-2">
                    {g.links.map((l) => (
                      <li key={l.path}>
                        <Link to={l.path} onClick={() => setOpen(null)} className="group -mx-2 block rounded-lg px-2 py-2 hover:bg-white/15">
                          <span className="block text-[17px] font-bold group-hover:text-ball">{l.label}</span>
                          <span className="block text-sm leading-snug text-white/80">{l.desc}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mobile && (
        <div id="mobile-court" data-lenis-prevent className="absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-turf p-4 pb-10 lg:hidden">
          <div className="mx-auto max-w-md md:max-w-3xl">
            <div className="mb-4 sm:hidden">
              <SearchBar variant="header" onClose={() => setMobile(false)} />
            </div>
            <CourtNav initial={here ?? 'learn'} onNavigate={() => setMobile(false)} />
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
