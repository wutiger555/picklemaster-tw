interface Props<T extends string> {
  label: string;
  value: T;
  options: { value: T; label: string; count?: number }[];
  onChange: (v: T) => void;
  className?: string;
}

/** 單選篩選列：全站同一種樣子，手機上可橫向捲動 */
function Chips<T extends string>({ label, value, options, onChange, className = '' }: Props<T>) {
  return (
    <div role="group" aria-label={label} className={`no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0 ${className}`}>
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={value === o.value}
          onClick={() => onChange(o.value)}
          className={`flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[15px] font-bold transition-colors ${
            value === o.value ? 'bg-ink text-white' : 'bg-neutral-100 text-ink hover:bg-ball'
          }`}
        >
          {o.label}
          {o.count !== undefined && <span className="font-normal tabular-nums opacity-70">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}

export default Chips;
