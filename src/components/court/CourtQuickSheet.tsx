import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { Court } from '../../types';
import type { CourtWeather } from '../../hooks/useCourtsWeather';
import { courtSlug } from '../../utils/slugify';
import WeatherBadge from './WeatherBadge';
import OpenNowBadge from './OpenNowBadge';
import { CourtStatusChip } from './CourtStatusNotice';
import CourtStrip from './CourtStrip';
import { TYPE_NAME } from './courtTypes';
import { formatCourts } from '../../utils/courtsCount';

interface Props {
  court: Court | null;
  weather?: CourtWeather;
  /** 使用者已定位時傳入，例如「2.3 km」 */
  distanceLabel?: string;
  onClose: () => void;
}

// 行動版底部快覽面板：點列表 / 地圖標記即時顯示球場摘要
export default function CourtQuickSheet({ court, weather, distanceLabel, onClose }: Props) {
  const maps = court ? `https://www.google.com/maps/dir/?api=1&destination=${court.location.lat},${court.location.lng}` : '';
  const line = court?.contact_details?.line;
  const book = court?.booking_url || (line ? (line.startsWith('http') ? line : `https://line.me/R/ti/p/${encodeURIComponent(line)}`) : null);

  return (
    <AnimatePresence>
      {court && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[70] bg-ink/50"
            aria-hidden
          />
          {/* Sheet — 支援下滑手勢關閉，z 高於全螢幕地圖(z-60) */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 320 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.5 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 90 || info.velocity.y > 500) onClose();
            }}
            className="fixed inset-x-0 bottom-0 z-[75] bg-white border-t-[6px] border-deck max-h-[75vh] overflow-y-auto overscroll-contain pb-[env(safe-area-inset-bottom)]"
            role="dialog"
            aria-label={`${court.name} 快覽`}
          >
            <div className="sticky top-0 flex items-start justify-between gap-3 bg-white px-5 pb-2 pt-4">
              <h3 className="font-round text-[26px] leading-tight">
                {court.name}
                {court.is_new && <span className="ml-2 inline-block rounded-full bg-ball px-2 align-middle font-sans text-sm font-bold">新</span>}
              </h3>
              <button type="button" onClick={onClose} aria-label="關閉" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-neutral-100 hover:bg-ball">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden>
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="px-5 pb-6">
              <div className="flex items-center gap-3">
                <CourtStrip court={court} />
                <p className="shrink-0 font-bold">
                  {TYPE_NAME[court.type] ?? '戶外'} {formatCourts(court.courts_count)}
                </p>
              </div>
              <p className="mt-2 flex flex-wrap items-center gap-x-4">
                {distanceLabel && <strong>離你 {distanceLabel}</strong>}
                {court.status ? <CourtStatusChip status={court.status} /> : <OpenNowBadge openingHours={court.opening_hours} size="md" />}
                {court.type !== 'indoor' && <WeatherBadge lat={court.location.lat} lng={court.location.lng} weather={weather} />}
              </p>
              <dl className="mt-3 grid grid-cols-[4em_1fr] gap-y-1.5 border-t border-neutral-300 pt-3 leading-relaxed">
                <dt className="text-neutral-600">地址</dt>
                <dd>{court.location.address}</dd>
                <dt className="text-neutral-600">開放</dt>
                <dd>{court.opening_hours || '看現場公告'}</dd>
                <dt className="text-neutral-600">費用</dt>
                <dd>{court.price || (court.fee === 'free' ? '免費' : '付費')}</dd>
                {court.contact && (
                  <>
                    <dt className="text-neutral-600">聯絡</dt>
                    <dd>
                      {/^[0-9()+\-\s]{7,}$/.test(court.contact) ? (
                        <a href={`tel:${court.contact.replace(/\s/g, '')}`} className="font-bold text-deck underline underline-offset-4">
                          {court.contact}
                        </a>
                      ) : (
                        court.contact
                      )}
                    </dd>
                  </>
                )}
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                <a href={maps} target="_blank" rel="noopener noreferrer" className="flex h-12 flex-1 items-center justify-center rounded-full bg-ball px-4 text-[17px] font-bold">
                  導航
                </a>
                <Link to={`/courts/${courtSlug(court.id)}`} className="flex h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full bg-ink px-4 text-[17px] font-bold text-white">
                  詳細介紹
                </Link>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                <a href={`${maps}&travelmode=transit`} target="_blank" rel="noopener noreferrer" className="flex h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full border-2 border-ink px-4 text-[17px] font-bold">
                  搭車過去
                </a>
                {book && (
                  <a href={book} target="_blank" rel="noopener noreferrer" className="flex h-12 flex-1 items-center justify-center whitespace-nowrap rounded-full border-2 border-ink px-4 text-[17px] font-bold">
                    {court.booking_url ? '線上預約' : '用 LINE 預約'}
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
