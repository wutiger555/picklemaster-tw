import { useLayoutEffect, useRef, useState } from 'react';
import { TW_COUNTIES, TW_MAP } from '../../data/taiwanMap';

/** 頁首用的小台灣：這個縣市標成球黃色，外面再圈起來（台北、嘉義市很小，不圈看不到） */
const TaiwanMini = ({ city, className = '' }: { city: string; className?: string }) => {
  const here = useRef<SVGPathElement>(null);
  const [ring, setRing] = useState<{ x: number; y: number; r: number } | null>(null);
  useLayoutEffect(() => {
    const b = here.current?.getBBox();
    setRing(b && b.width ? { x: b.x + b.width / 2, y: b.y + b.height / 2, r: Math.max(b.width, b.height) / 2 + 16 } : null);
  }, [city]);
  // 選到的縣市畫在最上面，邊線才不會被鄰居蓋住
  const sorted = [...TW_COUNTIES].sort((a, b) => +(a.city === city) - +(b.city === city));
  return (
    <svg viewBox={`-20 -20 ${TW_MAP.width + 40} ${TW_MAP.height + 40}`} className={className} role="img" aria-label={`${city}在台灣的位置`}>
      {sorted.map((c) => (
        <path key={c.city} ref={c.city === city ? here : undefined} d={c.d} className={c.city === city ? 'fill-ball' : 'fill-turf-light'} stroke="#fff" strokeWidth={2.5} strokeLinejoin="round" />
      ))}
      {ring && <circle cx={ring.x} cy={ring.y} r={ring.r} fill="none" stroke="#E4F03F" strokeWidth={7} />}
    </svg>
  );
};

export default TaiwanMini;
