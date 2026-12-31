import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import { hasWebGL, prefersReduced } from '../scene3d/ballPath';
import { MOVES } from './moves';
import type { Move } from './moves';
import type { LabClock, Reading } from './MotionScene';

/** 動作拆解：APP 的 3D 球員示範，拖畫面轉視角、拖時間軸停在任何一刻，旁邊讀關節角度 */
const MotionScene = lazy(() => import('./MotionScene'));

/** 從持拍的那一側看，球拍才不會被身體擋住（0＝正面，負的是球員右手邊） */
const sideYaw = (m: Move, k = 1) => (m.side === 'fh' ? -1 : 1) * k;
const READS: { key: keyof Reading; label: string; unit: string }[] = [
  { key: 'knee', label: '左膝彎', unit: '°' },
  { key: 'elbow', label: '右手肘彎', unit: '°' },
  { key: 'turn', label: '肩膀轉', unit: '°' },
  { key: 'height', label: '拍面離地', unit: ' cm' },
];

const stageAt = (m: Move, t: number) => {
  let i = -1;
  m.stages.forEach(([, s], k) => {
    if (t >= s - 0.012) i = k;
  });
  return i;
};

const MotionLab = ({ slug }: { slug: string }) => {
  const list = MOVES[slug];
  const [which, setWhich] = useState(0);
  const m = list[which];
  const clock = useRef<LabClock>({ t: 0, playing: !prefersReduced(), slow: true, yaw: sideYaw(list[0], 1.05), pitch: 0.12, hold: 0 }).current;
  const [playing, setPlaying] = useState(clock.playing);
  const [slow, setSlow] = useState(true);
  const [stage, setStage] = useState(-1);
  const [range, setRange] = useState<[number, number]>([-0.6, 0.5]);
  const [ready, setReady] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const { ref: near, inView: load } = useInView<HTMLDivElement>({ rootMargin: '300px', once: true });
  const { ref: box, inView: active } = useInView<HTMLDivElement>({ threshold: 0.05, once: false });
  const drag = useRef<{ x: number; y: number; yaw: number; pitch: number } | null>(null);
  const nums = useRef<Partial<Record<keyof Reading, HTMLElement | null>>>({});
  const slider = useRef<HTMLInputElement>(null);
  const lastStage = useRef(-2);

  useEffect(() => setWebgl(hasWebGL()), []);

  const play = (on: boolean) => {
    clock.playing = on;
    setPlaying(on);
  };
  const seek = (t: number) => {
    play(false);
    clock.hold = 0;
    clock.t = t;
  };
  const onRange = useCallback((a: number, b: number) => {
    setRange([a, b]);
    setReady(true);
  }, []);
  // 每一格直接改 DOM，不重繪整個元件
  const onTick = useCallback(
    (t: number, r: Reading) => {
      READS.forEach(({ key, unit }) => {
        const el = nums.current[key];
        const s = `${Math.round(r[key])}${unit}`;
        if (el && el.textContent !== s) el.textContent = s;
      });
      const i = stageAt(m, t);
      if (slider.current) {
        if (document.activeElement !== slider.current || clock.playing) slider.current.value = String(t);
        slider.current.setAttribute('aria-valuetext', `${m.stages[i]?.[0] ?? '準備'}，擊球${t < 0 ? '前' : '後'} ${Math.abs(t).toFixed(2)} 秒`);
      }
      if (i !== lastStage.current) {
        lastStage.current = i;
        setStage(i);
      }
    },
    [m, clock],
  );
  const pick = (i: number) => {
    setWhich(i);
    clock.yaw = sideYaw(list[i], 1.05);
    clock.pitch = 0.12;
  };

  return (
    <div ref={near}>
      {list.length > 1 && (
        <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="選一種打法">
          {list.map((x, i) => (
            <button key={x.clip} type="button" aria-pressed={i === which} onClick={() => pick(i)} className={`h-10 rounded-full px-4 text-[15px] font-bold transition-colors ${i === which ? 'bg-ink text-white' : 'bg-neutral-100 hover:bg-ball'}`}>
              {x.name}
            </button>
          ))}
        </div>
      )}
      <div ref={box} className="grid bg-turf text-white md:grid-cols-[1fr_190px]">
        <div
          className="relative aspect-[4/3.6] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:aspect-[4/3]"
          role="img"
          aria-label={`${m.name}的 3D 動作示範，目前在${m.stages[stage]?.[0] ?? '準備'}`}
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest('button')) return;
            drag.current = { x: e.clientX, y: e.clientY, yaw: clock.yaw, pitch: clock.pitch };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            clock.yaw = d.yaw - (e.clientX - d.x) * 0.0095;
            if (e.pointerType === 'mouse') clock.pitch = Math.min(1.35, Math.max(0.03, d.pitch + (e.clientY - d.y) * 0.006));
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        >
          {webgl && load && (
            <Suspense fallback={null}>
              <div className="absolute inset-0">
                <MotionScene active={active} move={m} clock={clock} onTick={onTick} onRange={onRange} />
              </div>
            </Suspense>
          )}
          {!(ready && webgl) && <p className="absolute inset-0 grid place-items-center px-8 text-center font-bold">{webgl ? '球員熱身中，3D 載入中' : '這個瀏覽器不支援 3D，換一個瀏覽器就看得到動作示範'}</p>}
          <p className="pointer-events-none absolute left-4 top-3 font-round text-2xl">{m.stages[stage]?.[0] ?? '準備'}</p>
          <div className="absolute right-3 top-3 flex gap-1.5">
            {[
              { label: '側面', yaw: sideYaw(m, Math.PI / 2) },
              { label: '正面', yaw: 0 },
              { label: '背後', yaw: sideYaw(m, Math.PI) },
            ].map((x) => (
              <button
                key={x.label}
                type="button"
                onClick={() => {
                  clock.yaw = x.yaw;
                  clock.pitch = 0.12;
                }}
                className="h-9 rounded-full border-2 border-white/70 bg-turf/60 px-3 text-sm font-bold hover:bg-white hover:text-ink"
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>
        <dl className="grid grid-cols-4 content-center gap-3 bg-turf-dark p-4 md:grid-cols-1 md:gap-5 md:p-6">
          {READS.map((n) => (
            <div key={n.key}>
              <dt className="text-[13px] leading-tight text-white/85 md:text-sm">{n.label}</dt>
              <dd ref={(el) => (nums.current[n.key] = el)} className="whitespace-nowrap font-round text-xl tabular-nums text-ball sm:text-2xl md:text-[32px] md:leading-tight">
                0
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-3 flex items-center gap-3">
        <button type="button" onClick={() => play(!playing)} className="h-11 w-20 shrink-0 rounded-full bg-ink font-bold text-white hover:bg-deck">
          {playing ? '暫停' : '播放'}
        </button>
        <input ref={slider} type="range" min={range[0]} max={range[1]} step={0.005} defaultValue={0} onChange={(e) => seek(Number(e.target.value))} className="ball-range min-w-0 flex-1" aria-label="時間軸" />
        <button
          type="button"
          aria-pressed={slow}
          onClick={() => {
            clock.slow = !slow;
            setSlow(!slow);
          }}
          className={`h-11 shrink-0 rounded-full px-4 font-bold ${slow ? 'bg-ball' : 'bg-neutral-100 hover:bg-ball'}`}
        >
          慢動作
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="跳到某個階段">
        {m.stages.map(([n, t], i) => (
          <button key={n} type="button" aria-pressed={stage === i} onClick={() => seek(t)} className={`h-10 rounded-full border-2 px-4 text-[15px] font-bold ${stage === i ? 'border-ink bg-ink text-white' : 'border-neutral-300 hover:border-ink'}`}>
            {n}
          </button>
        ))}
      </div>
      {m.stages.some(([, , note]) => note) && <p className="mt-4 min-h-[56px] text-lg leading-relaxed">{m.stages[Math.max(stage, 0)][2]}</p>}
      <p className="mt-4 text-sm text-neutral-600">球員和動作來自我們的 APP「匹克球硬邦幫」。數字是這個動作當下的角度，是設計動作時的參考，不是量測真人的數據。</p>
    </div>
  );
};

export default MotionLab;
