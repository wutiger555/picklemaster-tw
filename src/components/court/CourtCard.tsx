// 球場卡片：城市頁 (/courts/taipei) 與屬性頁 (/courts/free 等) 共用
import { Link } from 'react-router-dom';
import type { Court } from '../../types';
import { courtSlug } from '../../utils/slugify';
import { is24h } from '../../utils/courtAttributes';
import CourtStrip from './CourtStrip';
import { CourtStatusChip } from './CourtStatusNotice';
import { feeText, sizeText } from '../../utils/courtText';

const CourtCard = ({ court }: { court: Court }) => (
  <article className="flex flex-col border-t-[3px] border-ink pb-6 pt-4">
    <CourtStrip court={court} />
    <h3 className="mt-3 text-xl font-bold leading-snug">
      <Link to={`/courts/${courtSlug(court.id)}`} className="decoration-2 underline-offset-4 hover:underline">
        {court.name}
      </Link>
      {court.is_new && <span className="ml-2 inline-block rounded-full bg-ball px-2 align-middle text-sm">新</span>}
    </h3>
    {court.status && <p className="mt-1"><CourtStatusChip status={court.status} /></p>}
    <p className="mt-1.5 text-[15px] font-bold">
      {sizeText(court)}，{feeText(court)}
      {is24h(court.opening_hours) && '，24 小時'}
    </p>
    <p className="mt-0.5 line-clamp-1 text-[15px] text-neutral-600">{court.location.address}</p>
    {!!court.features?.length && <p className="mt-0.5 line-clamp-1 text-[15px] text-neutral-600">{court.features.slice(0, 2).join('、')}</p>}
    <p className="mt-auto flex gap-5 pt-2 text-[15px] font-bold text-deck">
      <Link to={`/courts/${courtSlug(court.id)}`} aria-label={`${court.name}的詳細介紹`} className="py-1.5 underline decoration-2 underline-offset-4 hover:text-ink">
        詳細介紹
      </Link>
      <a
        href={`https://www.google.com/maps/dir/?api=1&destination=${court.location.lat},${court.location.lng}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`導航到${court.name}`}
        className="py-1.5 underline decoration-2 underline-offset-4 hover:text-ink"
      >
        導航
      </a>
    </p>
  </article>
);

export default CourtCard;
