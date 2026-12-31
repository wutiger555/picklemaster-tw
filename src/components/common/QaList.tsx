/** 問答清單：收合時球停左邊，打開滾到右邊 */
const QaList = ({ items, title }: { items: { q: string; a: string }[]; title?: string }) => (
  <section>
    {title && <h2 className="mb-5 font-round text-[32px] leading-tight md:text-5xl">{title}</h2>}
    <div className="border-t-[3px] border-ink">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-neutral-300">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-bold leading-snug hover:underline hover:decoration-2 hover:underline-offset-4 md:text-xl [&::-webkit-details-marker]:hidden">
            <h3>{f.q}</h3>
            <span aria-hidden className="relative h-6 w-11 shrink-0 rounded-full bg-neutral-200 transition-colors group-open:bg-turf">
              <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full border-2 border-ink bg-ball transition-transform duration-200 group-open:translate-x-5" />
            </span>
          </summary>
          <p className="max-w-[42em] whitespace-pre-line pb-6 pr-4 text-[17px] leading-[1.85]">{f.a}</p>
        </details>
      ))}
    </div>
  </section>
);

export default QaList;
