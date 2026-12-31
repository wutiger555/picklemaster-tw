import { Link } from 'react-router-dom';
import { ZONES, type ZoneId } from '../../config/zones';
import ZoneIcon from './ZoneIcon';

/** 頁首右側的小球場：球停在目前這一區，點其他區就換過去 */
const AREA: Record<ZoneId, string> = {
  learn: 'col-start-1 row-start-1',
  courts: 'col-start-1 row-start-2',
  tools: 'col-start-2 row-start-1 row-span-2',
  game: 'col-start-3 row-start-1 row-span-2',
  watch: 'col-start-4 row-start-1',
  gear: 'col-start-4 row-start-2',
};

const MiniCourt = ({ current, className = '' }: { current?: ZoneId; className?: string }) => (
  <nav aria-label="切換功能區" className={className}>
    <div className="relative grid aspect-[44/20] grid-cols-[15fr_7fr_7fr_15fr] grid-rows-2 gap-[3px] bg-white p-[3px]">
      {ZONES.map((z) => {
        const on = z.id === current;
        const kitchen = z.id === 'tools' || z.id === 'game';
        return (
          <Link
            key={z.id}
            to={z.hub}
            aria-current={on ? 'true' : undefined}
            className={`flex flex-col items-center justify-center gap-1 text-center text-[13px] font-bold leading-tight transition-colors ${AREA[z.id]} ${
              on ? 'bg-ball text-ink' : kitchen ? 'bg-kitchen text-ink hover:bg-kitchen-light' : 'bg-deck text-white hover:bg-deck-light'
            }`}
          >
            <ZoneIcon id={z.id} className="h-5 w-5" />
            <span>{kitchen ? <>{z.name.slice(0, -2)}<br />{z.name.slice(-2)}</> : z.name}</span>
          </Link>
        );
      })}
      <div aria-hidden className="pointer-events-none absolute bottom-[-7px] left-1/2 top-[-7px] w-[4px] -translate-x-1/2 rounded-full bg-ink" />
    </div>
  </nav>
);

export default MiniCourt;
