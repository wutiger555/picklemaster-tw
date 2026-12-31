import { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { locateZone, zoneLinks } from '../../config/zones';
import ZoneIcon from './ZoneIcon';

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
  return (
    <nav aria-label={`${here.zone.name}的頁面`} className="border-b border-neutral-200 bg-white">
      <div className="container mx-auto flex max-w-6xl items-center gap-3 px-4">
        <span className="hidden shrink-0 items-center gap-1.5 font-round text-[15px] text-turf sm:flex">
          <ZoneIcon id={here.zone.id} className="h-5 w-5" />
          {here.zone.name}
        </span>
        <div ref={list} className="no-scrollbar relative flex gap-1 overflow-x-auto py-1.5">
          {zoneLinks(here.zone).map((l) => {
            const on = here.link?.path === l.path;
            return (
              <Link
                key={l.path}
                to={l.path}
                aria-current={on ? 'page' : undefined}
                className={`flex h-9 shrink-0 items-center whitespace-nowrap rounded-full px-3.5 text-[15px] transition-colors ${
                  on ? 'bg-ball font-bold text-ink' : 'text-neutral-600 hover:bg-neutral-100 hover:text-ink'
                }`}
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
