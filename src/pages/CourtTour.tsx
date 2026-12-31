import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Vector3 } from 'three';
import Downloads from '../components/court-tour/Downloads';
import SEOHead from '../components/common/SEOHead';
import { useInView } from '../hooks/useInView';
import { hasWebGL, prefersReduced } from '../components/scene3d/ballPath';
import { TOUR } from '../components/court-tour/courts';
import type { TourNote } from '../components/court-tour/courts';
import type { RallyKind, TourState, TourView } from '../components/court-tour/TourScene';
import { ROUTES } from '../utils/constants';

/** 走進球場：APP 裡重建的台灣球場，可以走進去逛，場邊藏了製作紀錄 */
const TourScene = lazy(() => import('../components/court-tour/TourScene'));

const KEY = 'pm-court-notes';
const MOVE_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd'];
const VIEWS: { id: TourView; label: string }[] = [
  { id: 'side', label: '場邊看' },
  { id: 'walk', label: '走進去' },
  { id: 'high', label: '高處看' },
];

const readFound = (): Record<string, string[]> => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
};

const CourtTour = () => {
  const [which, setWhich] = useState(0);
  const court = TOUR[which];
  const [view, setView] = useState<TourView>('side');
  const [kind, setKind] = useState<RallyKind>('drive');
  const [moving, setMoving] = useState(() => !prefersReduced());
  const [ready, setReady] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [notes, setNotes] = useState<TourNote[]>([]);
  const [found, setFound] = useState<Record<string, string[]>>(readFound);
  const [open, setOpen] = useState<TourNote | null>(null);
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.05, once: false });
  const state = useRef<TourState>({ view: 'side', at: new Vector3(4.6, 0, 9.5), goal: null, yaw: -0.42, pitch: -0.06, orbit: 0, tilt: 0, keys: new Set(), cheerUntil: 0 }).current;
  const drag = useRef<{ x: number; y: number; a: number; b: number } | null>(null);

  useEffect(() => setWebgl(hasWebGL()), []);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(found));
    } catch {
      /* 無痕模式存不了，照樣能玩 */
    }
  }, [found]);

  const go = (v: TourView) => {
    state.view = v;
    state.orbit = 0;
    state.tilt = 0;
    setView(v);
  };
  const pick = (i: number) => {
    if (i === which) return;
    setWhich(i);
    setReady(false);
    setNotes([]);
    setOpen(null);
    state.at.set(4.6, 0, 9.5);
    state.goal = null;
    state.yaw = -0.42;
    state.pitch = -0.06;
  };
  const onReady = useCallback(() => setReady(true), []);
  const onFind = useCallback(
    (id: string) => {
      const n = notes.find((x) => x.id === id);
      if (!n) return;
      setOpen(n);
      setFound((f) => ({ ...f, [court.id]: [...new Set([...(f[court.id] ?? []), id])] }));
    },
    [notes, court.id],
  );

  const got = found[court.id] ?? [];
  const chip = 'h-10 shrink-0 rounded-full px-4 text-[15px] font-bold transition-colors';

  return (
    <>
      <SEOHead title="走進球場｜用 3D 逛台灣的匹克球場" description="把青年公園、臺中車站、鹿江光電球場、新生公園搬進瀏覽器，走進去逛、看球員對打，找找藏在場邊的製作紀錄。3D 模型可以免費下載。" />
      <section className="bg-ink text-white">
        <div
          ref={ref}
          tabIndex={0}
          role="application"
          aria-label={`${court.name}的 3D 球場。走進去之後用方向鍵移動、左右轉`}
          className="relative h-[calc(100svh-168px)] max-h-[860px] min-h-[430px] cursor-grab touch-pan-y select-none overflow-hidden outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-ball active:cursor-grabbing"
          style={{ background: court.sky }}
          onKeyDown={(e) => {
            if (e.target !== e.currentTarget) return;
            const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
            if (!MOVE_KEYS.includes(k)) return;
            e.preventDefault();
            if (state.view !== 'walk') go('walk');
            state.keys.add(k);
          }}
          onKeyUp={(e) => state.keys.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key)}
          onBlur={() => state.keys.clear()}
          onPointerDown={(e) => {
            if ((e.target as HTMLElement).closest('button,a')) return;
            const walk = state.view === 'walk';
            drag.current = { x: e.clientX, y: e.clientY, a: walk ? state.yaw : state.orbit, b: walk ? state.pitch : state.tilt };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            const dx = (e.clientX - d.x) * 0.005;
            const dy = (e.clientY - d.y) * 0.004;
            if (state.view === 'walk') {
              state.yaw = d.a - dx;
              state.pitch = Math.min(0.9, Math.max(-0.9, d.b + dy));
            } else {
              state.orbit = d.a - dx;
              state.tilt = Math.min(1, Math.max(-0.35, d.b + dy));
            }
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerLeave={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        >
          {webgl && (
            <Suspense fallback={null}>
              <div className="absolute inset-0">
                <TourScene court={court} state={state} kind={kind} moving={moving} active={inView} onNotes={setNotes} onFind={onFind} onReady={onReady} />
              </div>
            </Suspense>
          )}
          {!(ready && webgl) && (
            <p className="absolute inset-0 grid place-items-center bg-ink/70 px-8 text-center font-round text-2xl" role="status">
              {webgl ? `正在前往${court.name}` : '這個瀏覽器不支援 3D，換一個瀏覽器就能走進球場'}
            </p>
          )}
          <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 bg-gradient-to-b from-ink/75 to-transparent p-4 pb-16 sm:p-6 sm:pb-20">
            <div>
              <h1>
                <span className="block font-bold">走進台灣匹克球場</span>
                <span className="block whitespace-nowrap font-round text-[28px] leading-tight sm:text-5xl">{court.name}</span>
              </h1>
              <p className="mt-1 font-bold text-white/90">{court.place}</p>
            </div>
            <div className="shrink-0 text-right" aria-live="polite">
              <div className="flex justify-end gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span key={i} className={`h-5 w-5 rounded-full border-2 border-white ${i < got.length ? 'bg-ball' : 'bg-white/10'}`} />
                ))}
              </div>
              <p className="mt-1.5 max-w-[8.5em] text-sm font-bold sm:max-w-none">{got.length >= 3 ? '三顆都找到了' : `藏了 3 顆小黃球，找到 ${got.length} 顆`}</p>
            </div>
          </div>
          {open && (
            <div className="absolute inset-x-3 bottom-20 rounded-2xl bg-ball p-5 text-ink sm:inset-x-auto sm:bottom-24 sm:left-6 sm:w-[400px]" role="dialog" aria-label={open.title}>
              <p className="font-round text-xl leading-snug">{open.title}</p>
              <p className="mt-2 leading-relaxed">{open.text}</p>
              <button type="button" onClick={() => setOpen(null)} className="mt-3 h-10 rounded-full bg-ink px-5 font-bold text-white hover:bg-deck">
                繼續找
              </button>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-2 p-3 sm:p-5">
            <div className="flex rounded-full bg-ink/85 p-1" role="group" aria-label="視角">
              {VIEWS.map((v) => (
                <button key={v.id} type="button" aria-pressed={view === v.id} onClick={() => go(v.id)} className={`${chip} ${view === v.id ? 'bg-ball text-ink' : 'hover:bg-white/15'}`}>
                  {v.label}
                </button>
              ))}
            </div>
            <div className="hidden rounded-full bg-ink/85 p-1 sm:flex" role="group" aria-label="他們在打什麼">
              {(['drive', 'dink'] as const).map((k) => (
                <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={`${chip} ${kind === k ? 'bg-white text-ink' : 'hover:bg-white/15'}`}>
                  {k === 'drive' ? '底線抽球' : '網前軟球'}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => setMoving(!moving)} className={`${chip} bg-ink/85 hover:bg-ink`}>
              {moving ? '暫停' : '開打'}
            </button>
            {view === 'walk' && <p className="w-full text-sm font-bold [text-shadow:0_1px_4px_rgb(16_38_61/.9)] sm:w-auto">點地面走過去，拖畫面轉頭看</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4" role="group" aria-label="選球場">
          {TOUR.map((c, i) => (
            <button key={c.id} type="button" aria-pressed={i === which} onClick={() => pick(i)} className={`flex h-[52px] items-center justify-between px-4 text-left font-bold transition-colors lg:h-24 lg:px-6 ${i === which ? 'bg-ball text-ink' : 'bg-deck hover:bg-deck-dark'}`}>
              <span>
                <span className="block font-round lg:text-xl">{c.name}</span>
                <span className="hidden text-sm font-normal lg:block">{c.place}</span>
              </span>
              {(found[c.id]?.length ?? 0) >= 3 && <span className="h-4 w-4 rounded-full border-2 border-ink bg-ball" aria-label="三顆都找到了" />}
            </button>
          ))}
        </div>
      </section>
      <section className="container mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[1.2fr_1fr] md:py-20">
        <div>
          <h2 className="font-round text-3xl md:text-4xl">{court.name}長這樣</h2>
          <p className="mt-4 text-lg leading-relaxed">{court.about}</p>
          <p className="mt-4 leading-relaxed text-neutral-700">
            這些球場原本是為我們的 APP「匹克球硬邦幫」做的，照著公開照片和空拍圖重建。棚高、柱距這類沒有公開資料的尺寸是估的，實際狀況以現場為準。
          </p>
        </div>
        <ul className="grid content-start gap-3">
          {[
            { to: ROUTES.COURTS, label: '找現實中的球場', color: 'bg-turf text-white hover:bg-turf-dark' },
            { to: ROUTES.TECHNIQUES, label: '看這兩位球員示範每一招', color: 'bg-kitchen hover:bg-kitchen-dark' },
            { to: '#download', label: '下載這些 3D 模型', color: 'bg-ball hover:bg-ball-dark' },
            { to: ROUTES.PICKLE_GANG, label: '認識這款 APP', color: 'bg-neutral-100 hover:bg-ball' },
          ].map((x) => (
            <li key={x.to}>
              {x.to.startsWith('#') ? (
                <a href={x.to} className={`block rounded-2xl px-6 py-5 font-round text-xl transition-colors ${x.color}`}>
                  {x.label}
                </a>
              ) : (
                <Link to={x.to} className={`block rounded-2xl px-6 py-5 font-round text-xl transition-colors ${x.color}`}>
                  {x.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </section>
      <Downloads />
    </>
  );
};

export default CourtTour;
