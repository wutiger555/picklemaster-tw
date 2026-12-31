import { Link } from 'react-router-dom';

/** 頁首的一排數字，可以直接點進對應的清單 */
const HeroStats = ({ items }: { items: { n: number; label: string; to?: string }[] }) => (
  <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-2 text-lg">
    {items
      .filter((x) => x.n > 0)
      .map((x) => {
        const body = (
          <>
            <strong className="mr-1.5 font-round text-3xl tabular-nums text-ball">{x.n}</strong>
            {x.label}
          </>
        );
        return (
          <li key={x.label}>
            {x.to ? (
              <Link to={x.to} className="underline decoration-2 underline-offset-4">
                {body}
              </Link>
            ) : (
              body
            )}
          </li>
        );
      })}
  </ul>
);

export default HeroStats;
