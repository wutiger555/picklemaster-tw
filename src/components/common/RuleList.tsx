export type Rule = { ok?: boolean; text: string };

/** 可以（勾）、不行（叉）、說明（球）三種規則列 */
export default function RuleList({ rules, className = '' }: { rules: Rule[]; className?: string }) {
  return (
    <ul className={`space-y-3.5 ${className}`}>
      {rules.map((r) => (
        <li key={r.text} className="flex gap-3 text-[17px] leading-relaxed">
          {r.ok === undefined ? (
            <span aria-hidden className="mx-1 mt-1.5 h-4 w-4 shrink-0 rounded-full border-2 border-ink bg-ball" />
          ) : (
            <svg viewBox="0 0 24 24" className={`mt-0.5 h-6 w-6 shrink-0 ${r.ok ? 'text-turf' : 'text-rally'}`} fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={r.ok ? '可以' : '不行'}>
              <path d={r.ok ? 'M5 12.5l5 5L19.5 7' : 'M6 6l12 12M18 6L6 18'} />
            </svg>
          )}
          <span>{r.text}</span>
        </li>
      ))}
    </ul>
  );
}
