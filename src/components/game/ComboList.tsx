import { COMBOS } from './engine/combos';

/** 招式表：四套真實匹克球戰術連段，照順序打出來，收尾那一拍會騙到對手 */
export const ComboList = ({ touch }: { touch: boolean }) => (
  <div>
    <div className="flex items-baseline justify-between">
      <span className="text-sm font-black text-white">🔗 組合技</span>
      <span className="text-[11px] text-white/45">照順序打，收尾那拍會騙到對手</span>
    </div>
    <div className="mt-2 grid gap-1.5">
      {COMBOS.map((c) => (
        <div key={c.id} className="rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-sm font-black text-fuchsia-200">{c.name}</span>
            <span className="flex flex-wrap items-center gap-1">
              {c.keys.map((k, i) => (
                <span key={i} className="flex items-center gap-1">
                  {i > 0 && <span className="text-[10px] text-white/35">›</span>}
                  <span className="rounded-md bg-slate-950/80 px-1.5 py-0.5 text-[11px] font-bold text-white ring-1 ring-white/15">
                    {touch ? k : k.replace(/^軟/, '軟 J').replace(/^抽/, '抽 K').replace(/^挑/, '挑 L')}
                  </span>
                </span>
              ))}
            </span>
          </div>
          <p className="mt-1 text-[11px] leading-snug text-white/60">{c.desc}</p>
        </div>
      ))}
    </div>
    <p className="mt-2 text-[11px] leading-snug text-white/40">雙打時隊友打的也算：兩個人接力完成就是「合體」，能量加更多。</p>
  </div>
);
