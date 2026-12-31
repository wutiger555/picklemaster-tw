import { useEffect, useMemo, useRef, useState } from 'react';
import type { Board, BoardStep, Pt, Who } from '../../data/boards';

/**
 * 俯視戰術板：依 boards.ts 的站位與球路播放。
 * layout='portrait' 我方在下；'landscape' 我方在左（整面球場順時針轉 90 度，左右手不會顛倒）。
 */
type Layout = 'portrait' | 'landscape';

const M = 4.6; // 場外留白（英尺）
const S = 10; // 1 英尺 = 10 單位

const reducedMotion = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const project = (layout: Layout) => ([x, y]: Pt): Pt =>
  layout === 'portrait' ? [(x + M) * S, (y + M) * S] : [(44 - y + M) * S, (x + M) * S];

const LABEL: Record<Who, string> = { you: '你', mate: '搭', a: '對', b: '對' };

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const mix = (a: Pt, b: Pt, k: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
const ease = (k: number) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);

/** 每一步的毫秒數：球越平越快、越高越久；只有跑位的步驟固定 1 秒 */
const stepMs = (s: BoardStep) => (s.shot ? Math.max(520, dist(s.shot.from, s.shot.to) * (17 + 34 * (s.shot.h ?? 0.3))) : 1000);
const PAUSE = 420;
const TAIL = 1700;

/** 播放到第 i 步開始前，每個人站在哪 */
const positionsBefore = (b: Board, i: number) => {
  const pos: Partial<Record<Who, Pt>> = { ...b.start };
  for (const s of b.steps.slice(0, i)) for (const m of s.moves ?? []) pos[m.who] = m.to;
  return pos;
};

export const CourtLines = ({ layout }: { layout: Layout }) => {
  const p = project(layout);
  const rect = (x0: number, y0: number, x1: number, y1: number) => {
    const [a, b] = p([x0, y0]);
    const [c, d] = p([x1, y1]);
    return { x: Math.min(a, c), y: Math.min(b, d), width: Math.abs(c - a), height: Math.abs(d - b) };
  };
  const line = (x0: number, y0: number, x1: number, y1: number) => {
    const [a, b] = p([x0, y0]);
    const [c, d] = p([x1, y1]);
    return { x1: a, y1: b, x2: c, y2: d };
  };
  return (
    <g>
      <rect {...rect(0, 0, 20, 44)} className="fill-deck" />
      <rect {...rect(0, 15, 20, 29)} className="fill-kitchen" />
      <g stroke="#fff" strokeWidth={2.4}>
        <rect {...rect(0, 0, 20, 44)} fill="none" />
        <line {...line(0, 15, 20, 15)} />
        <line {...line(0, 29, 20, 29)} />
        <line {...line(10, 0, 10, 15)} />
        <line {...line(10, 29, 10, 44)} />
      </g>
      <line {...line(-1, 22, 21, 22)} className="stroke-ink" strokeWidth={5} />
      <line {...line(-1, 22, 21, 22)} stroke="#fff" strokeWidth={1.4} strokeDasharray="3 3" />
      {[-1, 21].map((x) => {
        const [cx, cy] = p([x, 22]);
        return <circle key={x} cx={cx} cy={cy} r={4.5} className="fill-ink" />;
      })}
    </g>
  );
};

/** 洞洞球 */
export const PickleBall = ({ x, y, r }: { x: number; y: number; r: number }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 10})`}>
    <circle r={10} className="fill-ball" stroke="#10263D" strokeWidth={1.6} />
    <g className="fill-ink" opacity={0.72}>
      <circle r={1.7} />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle key={a} cx={6 * Math.cos((a * Math.PI) / 180)} cy={6 * Math.sin((a * Math.PI) / 180)} r={1.5} />
      ))}
    </g>
  </g>
);

const Player = ({ who, at, lefty, say }: { who: Who; at: Pt; lefty?: boolean; say?: string }) => {
  const us = who === 'you' || who === 'mate';
  const [x, y] = at;
  // 話泡一律往場內側開，靠右邊的人才不會被裁掉
  const w = (say?.length ?? 0) * 15 + 22;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={14.5} fill={who === 'you' ? '#fff' : us ? '#DCE9F8' : '#F26444'} stroke="#10263D" strokeWidth={2.4} />
      <text textAnchor="middle" dy="0.36em" fontSize={15} fontWeight={800} fill={us ? '#10263D' : '#fff'}>
        {LABEL[who]}
      </text>
      {lefty && (
        <text textAnchor="middle" y={30} fontSize={12} fontWeight={700} fill="#fff">
          左手
        </text>
      )}
      {say && (
        <g transform={`translate(${-w / 2} -52)`}>
          <rect width={w} height={28} rx={14} fill="#fff" stroke="#10263D" strokeWidth={2} />
          <text x={w / 2} y={19} textAnchor="middle" fontSize={15} fontWeight={800} fill="#10263D">
            {say}
          </text>
        </g>
      )}
    </g>
  );
};

const SHOT_COLOR = { us: '#E4F03F', them: '#FFB9A6', miss: '#FF8B70' } as const;

interface Props {
  board: Board;
  layout?: Layout;
  /** still＝縮圖：不播放，直接畫出全部球路 */
  still?: boolean;
  caption?: boolean;
  className?: string;
  /** 放在深色底上時，步驟文字用白色 */
  dark?: boolean;
  label: string;
  /** 由外面決定播哪一步（播完停住）；不給就自動輪播 */
  pin?: number;
}

const CourtBoard = ({ board, layout = 'portrait', still = false, caption = true, className = '', dark = false, label, pin }: Props) => {
  const p = useMemo(() => project(layout), [layout]);
  const [state, setState] = useState<{ step: number; k: number }>({ step: 0, k: 0 });
  // 手動選了某一步就停在那一步的結尾；null = 自動播放
  const [pinned, setPinned] = useState<number | null>(pin ?? null);
  const root = useRef<HTMLDivElement>(null);
  const visible = useRef(true);
  const n = board.steps.length;

  useEffect(() => setPinned(pin ?? null), [board, pin]);

  useEffect(() => {
    if (still) return;
    if (pinned === null && reducedMotion()) {
      setState({ step: n - 1, k: 1 });
      return;
    }
    if (pinned !== null && reducedMotion()) {
      setState({ step: pinned, k: 1 });
      return;
    }
    let raf = 0;
    let last = performance.now();
    let t = 0;
    const seq = pinned === null ? board.steps.map((_, i) => i) : [pinned];
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting));
    if (root.current) io.observe(root.current);
    const tick = (now: number) => {
      const dt = Math.min(60, now - last);
      last = now;
      if (visible.current) {
        t += dt;
        let acc = 0;
        let done = true;
        for (const i of seq) {
          const ms = stepMs(board.steps[i]);
          if (t < acc + ms + PAUSE) {
            setState({ step: i, k: Math.min(1, Math.max(0, (t - acc) / ms)) });
            done = false;
            break;
          }
          acc += ms + PAUSE;
        }
        if (done) {
          if (pinned !== null) {
            setState({ step: pinned, k: 1 });
            return;
          }
          if (t > acc + TAIL) t = 0;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [board, pinned, still, n]);

  const step = still ? n - 1 : Math.min(state.step, n - 1);
  const k = still ? 1 : state.k;
  const cur = board.steps[step];
  const pos = positionsBefore(board, step);
  for (const m of cur.moves ?? []) {
    const from = pos[m.who];
    if (from) pos[m.who] = mix(from, m.to, ease(k));
  }

  const W = (layout === 'portrait' ? 20 : 44) * S + 2 * M * S;
  const H = (layout === 'portrait' ? 44 : 20) * S + 2 * M * S;

  // 沒有球的步驟，球停在上一球的落點
  const lastShot = [...board.steps.slice(0, step + 1)].reverse().find((s) => s.shot)?.shot;
  const flying = cur.shot;
  const ballAt = flying ? mix(flying.from, flying.to, k) : lastShot?.to ?? board.steps.find((s) => s.shot)?.shot?.from;
  const lift = flying ? Math.sin(Math.PI * k) * (0.25 + (flying.h ?? 0.3)) : 0;

  return (
    <div ref={root} className={className}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={label}>
        <rect width={W} height={H} className="fill-turf" />
        <CourtLines layout={layout} />

        {board.steps.slice(0, step + 1).map((s, i) => {
          if (!s.shot) return null;
          const a = p(s.shot.from);
          const b = p(i === step ? mix(s.shot.from, s.shot.to, k) : s.shot.to);
          const end = p(s.shot.to);
          const old = i < step && !still;
          return (
            <g key={i} opacity={old ? 0.4 : 1}>
              <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={SHOT_COLOR[s.shot.by]} strokeWidth={still ? 7 : 4.5} strokeLinecap="round" strokeDasharray={s.shot.by === 'us' ? undefined : '3 9'} />
              {(i < step || k > 0.97) && (
                <circle cx={end[0]} cy={end[1]} r={still ? 14 : 11} fill="none" stroke={SHOT_COLOR[s.shot.by]} strokeWidth={still ? 5 : 3} />
              )}
              {s.shot.by === 'miss' && i <= step && (i < step || k > 0.97) && (
                <path d={`M${end[0] - 7},${end[1] - 7}l14,14m0,-14l-14,14`} stroke="#F26444" strokeWidth={5} strokeLinecap="round" />
              )}
            </g>
          );
        })}

        {!still &&
          (cur.moves ?? []).map((m, i) => {
            const from = positionsBefore(board, step)[m.who];
            if (!from) return null;
            const a = p(from);
            const b = p(m.to);
            return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#fff" strokeWidth={3} strokeDasharray="1 7" strokeLinecap="round" />;
          })}

        {(Object.keys(pos) as Who[]).map((w) => (
          <Player key={w} who={w} at={p(pos[w]!)} lefty={board.lefty === w} say={!still && cur.say?.who === w ? cur.say.text : undefined} />
        ))}

        {ballAt && !still && (
          <g>
            <ellipse cx={p(ballAt)[0] + lift * 12} cy={p(ballAt)[1] + lift * 16} rx={7} ry={5} fill="#10263D" opacity={0.28} />
            <PickleBall x={p(ballAt)[0]} y={p(ballAt)[1] - lift * 16} r={7.5 + lift * 7} />
          </g>
        )}
      </svg>

      {caption && !still && (
        <ol className="mt-3 space-y-1.5">
          {board.steps.map((s, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => setPinned(pinned === i ? null : i)}
                aria-pressed={pinned === i}
                className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-[17px] leading-snug transition-colors ${
                  i === step ? 'bg-ball text-ink font-bold' : dark ? 'text-white/90 hover:bg-white/15' : 'text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                <span aria-hidden className={`h-2.5 w-2.5 shrink-0 rounded-full border-2 border-ink ${s.shot ? (s.shot.by === 'us' ? 'bg-ball-dark' : 'bg-rally') : 'bg-white'}`} />
                {s.note}
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
};

export default CourtBoard;
