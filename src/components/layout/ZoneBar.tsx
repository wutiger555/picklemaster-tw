import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { locateZone, zoneLinks } from '../../config/zones';
import { LOOKS } from '../../config/scenes';

/** 選單下方的同區分頁列：在一區裡換頁不用再回選單 */
const ZoneBar = () => {
  const { pathname } = useLocation();
  const here = locateZone(pathname);
  const list = useRef<HTMLDivElement>(null);

  // 目前頁的分頁捲進可視範圍（只捲這一列，不動整頁）
  useEffect(() => {
    const box = list.current;
    const el = box?.querySelector<HTMLElement>('[aria-current="page"]');
    if (box && el) box.scrollLeft = el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2;
  }, [pathname]);

  if (!here || here.zone.id === 'game') return null;
  const look = LOOKS[here.zone.id];
  return (
    <nav aria-label={`${here.zone.name}的頁面`} style={{ background: look.bg, color: look.fg }}>
      <div className="container mx-auto flex max-w-6xl items-center gap-3 px-4">
        <div ref={list} className="no-scrollbar relative -mx-3 flex gap-0.5 overflow-x-auto pb-1.5 max-md:px-3">
          {zoneLinks(here.zone).map((l) => {
            const on = here.link?.path === l.path;
            return (
              <Link
                key={l.path}
                to={l.path}
                aria-current={on ? 'page' : undefined}
                className={`flex h-9 shrink-0 items-center whitespace-nowrap rounded-full px-3 text-[15px] ${on ? 'font-bold' : 'opacity-90 hover:underline hover:opacity-100'}`}
                style={on ? { background: look.pop, color: look.onPop } : undefined}
              >
                {l.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default ZoneBar;
