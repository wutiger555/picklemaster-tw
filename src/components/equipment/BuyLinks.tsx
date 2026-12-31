import { getAffiliateOffers, getPurchaseChannels, type Paddle } from '../../data/paddleDatabase';

const WHERE = { 'tw-official': '台灣官方', 'tw-store': '台灣店家', global: '國外官網' } as const;

/** 哪裡買：先台灣通路，再蝦皮（分潤與水貨一定標清楚） */
const BuyLinks = ({ paddle }: { paddle: Paddle }) => {
  const channels = getPurchaseChannels(paddle.brand);
  const offers = getAffiliateOffers(paddle);
  if (!channels.length && !offers.length) return null;
  const cls = 'inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-ink px-4 py-1 font-bold leading-tight hover:bg-ball';
  return (
    <div>
      <ul className="flex flex-wrap gap-2">
        {channels.map((c) => (
          <li key={c.url}>
            <a href={c.url} target="_blank" rel="noopener noreferrer nofollow" title={c.note ?? c.label} className={cls}>
              {c.label}
              <span className="text-sm font-normal">{WHERE[c.type]}</span>
            </a>
          </li>
        ))}
        {offers.map((o) => (
          <li key={o.url}>
            <a href={o.url} target="_blank" rel="noopener noreferrer sponsored" title={o.variant} className={cls}>
              {o.shop}
              <span className="text-sm font-normal">{o.parallelImport ? '水貨，無原廠保固' : '蝦皮現貨'}</span>
            </a>
          </li>
        ))}
      </ul>
      {!!offers.length && <p className="mt-2 text-sm text-neutral-600">蝦皮連結含分潤，你付的價錢不變。</p>}
    </div>
  );
};

export default BuyLinks;
