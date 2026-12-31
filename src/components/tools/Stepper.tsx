interface Props {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  unit?: string;
  big?: boolean;
}

/** 加減鈕，手指點得到，不用叫出鍵盤 */
export default function Stepper({ label, value, onChange, min, max, unit, big }: Props) {
  const btn = 'grid h-12 w-12 flex-none place-items-center rounded-full bg-white font-round text-2xl text-ink hover:bg-ball disabled:opacity-40 disabled:hover:bg-white';
  return (
    <div role="group" aria-label={label}>
      <span className="block font-bold">{label}</span>
      <span className="mt-2 flex items-center gap-3">
        <button type="button" className={btn} aria-label={`${label}減 1`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <output className={`min-w-[1.6em] text-center font-round leading-none tabular-nums ${big ? 'text-[64px] md:text-[88px]' : 'text-[40px]'}`}>
          {value}
          {unit && <small className="ml-1 text-[17px]">{unit}</small>}
        </output>
        <button type="button" className={btn} aria-label={`${label}加 1`} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </span>
    </div>
  );
}
