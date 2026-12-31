import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { COURT } from '../game/engine/constants';
import { ATTACK_HEIGHT, HITTER_Z, OPP_LINE_Z, trace, type ShotTrace } from '../techniques/trajectory';
import { solveByApex, solveBySpeed } from '../game/engine/shots';
import { v3 } from '../game/engine/vec';
import { PickleBall } from '../board/CourtBoard';

/**
 * 首頁的「打打看」：按住球往前拖再放開。左右決定落點、上下決定弧線多高，
 * 出手速度由遊戲的物理引擎反推，再告訴你這一球叫什麼、對手會怎麼對付它。三種球都打出來就過關。
 * （原本是往後拉的彈弓：球離螢幕左緣太近，手機拉不到底，輕拉又一定掛網。）
 */

const W = 900;
const H = 400;
const GROUND = 352;
const PX = 58;
const X0 = 30;
const sx = (z: number) => X0 + (7.35 - z) * PX;
const sy = (y: number) => GROUND - y * PX;
const FROM_Y = 0.8;
const START: [number, number] = [sx(HITTER_Z), sy(FROM_Y)];

type Goal = 'drop' | 'drive' | 'lob';
const GOALS: { id: Goal; name: string; hint: string; to: string; more: string }[] = [
  { id: 'drop', name: '下切', hint: '往前拖一點點，稍微拖高', to: '/techniques/third-shot-drop', more: '第三球下切怎麼練' },
  { id: 'drive', name: '抽球', hint: '拖到最遠，不要拖高', to: '/techniques/forehand-drive', more: '正手抽球怎麼練' },
  { id: 'lob', name: '高吊', hint: '拖遠，再拖到最高', to: '/playbook', more: '被高吊時怎麼回' },
];

interface Verdict {
  title: string;
  body: string;
  /** 還沒放開時的預告 */
  aim: string;
  goal?: Goal;
}

const judge = (t: ShotTrace, speed: number): Verdict => {
  if (!t.land || t.land.z > 0 || t.netMargin < 0) return { title: '掛網', body: '沒過網。再往前拖一點，或拖高一點。', aim: '會掛網，再往前或往上拖' };
  const depth = -t.land.z;
  if (depth > COURT.halfLength) return { title: '出界', body: `超出底線 ${(depth - COURT.halfLength).toFixed(1)} 公尺。往回收一點。`, aim: '會出界，往回收一點' };
  if (depth <= COURT.kitchen) {
    if (t.bounceApex <= ATTACK_HEIGHT) return { title: '漂亮的下切！', body: '落在廚房、彈起來比網子低，對手只能往上挑，你有時間上網。', goal: 'drop', aim: '這是下切，放開！' };
    return { title: '進廚房，但彈太高', body: `落地後彈到 ${t.bounceApex.toFixed(1)} 公尺，對手可以往下打。弧線壓低一點。`, aim: '進廚房，但彈太高，壓低一點' };
  }
  if (t.atOppLine !== null && t.atOppLine > 2.6) return { title: '高吊成功！', body: `飛過對手頭上 ${t.atOppLine.toFixed(1)} 公尺，他只能掉頭往回追。`, goal: 'lob', aim: '這是高吊，放開！' };
  if (speed >= 14 && t.atOppLine !== null && t.atOppLine < 1.5) return { title: '夠快的抽球！', body: `時速 ${Math.round(speed * 3.6)} 公里、貼著網過去，對手只有一瞬間反應。`, goal: 'drive', aim: '這是抽球，放開！' };
  if (t.atOppLine !== null && t.atOppLine > ATTACK_HEIGHT) return { title: '送給對手殺球', body: `球經過對手面前時高 ${t.atOppLine.toFixed(1)} 公尺，速度又不快，他會直接往下打。`, aim: '會過網，但對手剛好打得到' };
  return { title: '安全過網', body: '有進，但沒有給對手壓力。試試更短的下切，或更遠的抽球。', aim: '會過網，但沒有壓力' };
};

type Vel = { vy: number; vz: number; spin: number };
/** 還沒往前拖時的落點：就在自己這側網前，拖一點就過網 */
const NEAR = 1.2;
/** 至少拖這麼多像素才算擊球 */
const MIN_DRAG = 12;

/** 拖的距離（螢幕像素）→ 出手速度。畫面大小不同，一公尺要拖幾像素也跟著調，手機一隻拇指就拖得完 */
const fromDrag = (dx: number, up: number, width: number): Vel => {
  const perMeter = Math.min(28, Math.max(17, width * 0.025));
  const perHeight = Math.min(45, Math.max(26, width * 0.036));
  const land = Math.max(-7.6, NEAR - Math.max(0, dx) / perMeter);
  const apex = Math.min(5.8, Math.max(0.95, 1.1 + up / perHeight));
  // 低而快的球自動帶一點上旋
  const s = solveByApex(v3(0, FROM_Y, HITTER_Z), v3(0, 0, land), apex, apex < 1.6 ? 14 : 0);
  return { vy: s.vel.y, vz: s.vel.z, spin: s.spin.x };
};
const speedOf = (v: Vel) => Math.hypot(v.vy, v.vz);
const fly = (v: Vel) => trace(FROM_Y, { x: 0, y: v.vy, z: v.vz }, { x: v.spin, y: 0, z: 0 });

const DEMO: Record<Goal, () => Vel> = {
  drop: () => {
    const s = solveByApex(v3(0, FROM_Y, HITTER_Z), v3(0, 0, -1.3), 2.1, 0);
    return { vy: s.vel.y, vz: s.vel.z, spin: s.spin.x };
  },
  drive: () => {
    const s = solveBySpeed(v3(0, FROM_Y, HITTER_Z), v3(0, 0, -5.4), 17, 30);
    return { vy: s.vel.y, vz: s.vel.z, spin: s.spin.x };
  },
  lob: () => {
    const s = solveByApex(v3(0, FROM_Y, HITTER_Z), v3(0, 0, -5.8), 5.2, 0);
    return { vy: s.vel.y, vz: s.vel.z, spin: s.spin.x };
  },
};

const path = (t: ShotTrace, frac = 1) =>
  t.pts
    .slice(0, Math.max(2, Math.ceil(t.pts.length * frac)))
    .map((p, i) => `${i ? 'L' : 'M'}${sx(p.z).toFixed(1)},${sy(p.y).toFixed(1)}`)
    .join('');

/** 去背球員（scripts/scenes/ 算的側面圖）：整張圖是 3.24 公尺見方，腳底在上緣往下 77.8% */
const IMG = 3.24 * PX;
const Player = ({ src, z, show }: { src: string; z: number; show: boolean }) => (
  <image href={`/scene/${src}.webp`} x={sx(z) - IMG / 2} y={GROUND - IMG * 0.775} width={IMG} height={IMG} visibility={show ? 'visible' : 'hidden'} />
);

const ShotLab = () => {
  const svg = useRef<SVGSVGElement>(null);
  const [drag, setDrag] = useState<{ dx: number; up: number; width: number } | null>(null);
  const [shot, setShot] = useState<{ t: ShotTrace; v: Vel; n: number } | null>(null);
  const [ball, setBall] = useState<[number, number]>(START);
  const [verdict, setVerdict] = useState<Verdict | null>(null);
  const [done, setDone] = useState<Record<Goal, boolean>>({ drop: false, drive: false, lob: false });
  const count = useRef(0);

  const hit = useCallback((v: Vel) => {
    setVerdict(null);
    setShot({ t: fly(v), v, n: ++count.current });
  }, []);

  // 球照真實時間飛，落地後才公布結果
  useEffect(() => {
    if (!shot) return;
    const { pts, land } = shot.t;
    const end = pts[pts.length - 1].t;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let told = false;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = still ? end : Math.min(end, (now - t0) / 1000);
      let i = 1;
      while (i < pts.length - 1 && pts[i].t < t) i++;
      const a = pts[i - 1];
      const b = pts[i];
      const k = b.t > a.t ? Math.min(1, (t - a.t) / (b.t - a.t)) : 1;
      setBall([sx(a.z + (b.z - a.z) * k), sy(a.y + (b.y - a.y) * k)]);
      if (!told && t >= Math.min(end, land?.t ?? end)) {
        told = true;
        const v = judge(shot.t, speedOf(shot.v));
        setVerdict(v);
        if (v.goal) setDone((d) => ({ ...d, [v.goal!]: true }));
      }
      if (t < end) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const back = window.setTimeout(() => setBall(START), end * 1000 + 1500);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(back);
    };
  }, [shot]);

  const origin = useRef<[number, number]>([0, 0]);
  const down = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    origin.current = [e.clientX, e.clientY];
    setBall(START);
    setShot(null);
    setVerdict(null);
    setDrag({ dx: 0, up: 0, width: svg.current!.getBoundingClientRect().width });
  };
  const move = (e: React.PointerEvent) => {
    if (drag) setDrag({ ...drag, dx: e.clientX - origin.current[0], up: origin.current[1] - e.clientY });
  };
  const aim = useMemo(() => {
    if (!drag || Math.hypot(drag.dx, drag.up) < MIN_DRAG) return null;
    const v = fromDrag(drag.dx, drag.up, drag.width);
    const t = fly(v);
    return { v, t, verdict: judge(t, speedOf(v)) };
  }, [drag]);
  const up = () => {
    if (aim) hit(aim.v);
    setDrag(null);
  };
  const aimBad = !!aim && /^會(掛網|出界)/.test(aim.verdict.aim);

  const left = GOALS.filter((g) => !done[g.id]);
  const got = verdict?.goal ? GOALS.find((g) => g.id === verdict.goal) : undefined;
  const idle = !drag && !shot;

  return (
    <section className="relative z-10 [overflow-x:clip] bg-kitchen-light" aria-labelledby="shot-lab">
      <div className="container mx-auto max-w-6xl px-4 relative z-10 pt-14 md:pt-20">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="shot-lab" className="font-round text-[40px] leading-[1.08] tracking-[-0.02em] md:text-6xl">
              打一球看看
            </h2>
            <p className="mt-3 text-lg">按住球往前拖，放開就擊出。拖多遠就打多遠，拖多高就飛多高。</p>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label="三種球">
            {GOALS.map((g) => (
              <li key={g.id}>
                <button
                  type="button"
                  onClick={() => hit(DEMO[g.id]())}
                  aria-label={`示範${g.name}${done[g.id] ? '，已經打出來過' : ''}`}
                  className={`flex h-11 items-center gap-1 rounded-full border-2 border-ink px-4 font-bold transition-colors ${done[g.id] ? 'bg-ball' : 'bg-white hover:bg-ball/40'}`}
                >
                  {done[g.id] && (
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M3 8.5l3.3 3.3L13 4.7" />
                    </svg>
                  )}
                  {/* 打出來後「示範」換成勾勾，按鈕不變寬，手機才不會擠到下一行 */}
                  {!done[g.id] && '示範'}
                  {g.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 min-h-[92px] md:min-h-[64px]" aria-live="polite">
          {aim ? (
            <p className={`font-round text-2xl ${aim.verdict.goal ? 'text-turf' : aimBad ? 'text-rally-dark' : ''}`}>{aim.verdict.aim}</p>
          ) : verdict ? (
            <p className="text-lg leading-relaxed">
              <strong className="font-round text-2xl">{verdict.title}</strong>
              <span className="ml-3">{verdict.body}</span>
              {got && (
                <Link to={got.to} className="ml-2 whitespace-nowrap font-bold underline decoration-2 underline-offset-4">
                  {got.more}
                </Link>
              )}
            </p>
          ) : (
            <p className="text-lg text-ink/75">
              {left.length ? `還沒打出來的：${left.map((g) => `${g.name}（${g.hint}）`).join('、')}` : '三種球都打出來了。去球場上試試看吧。'}
            </p>
          )}
        </div>
      </div>

      <div className="pointer-events-none relative mx-auto -mt-6 max-w-[1240px] md:-mt-28">
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="pointer-events-none block w-full select-none overflow-visible" role="img" aria-label="球場側面圖，左邊是你，右邊是對手">
          <defs>
            <pattern id="lab-net" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M0,0H5M0,0V5" stroke="#10263D" strokeWidth="1.2" />
            </pattern>
          </defs>
          {/* 地面：外圍綠、場內藍、廚房淺藍 */}
          <rect x={-400} y={GROUND} width={W + 800} height={H - GROUND} className="fill-turf" />
          <rect x={sx(COURT.halfLength)} y={GROUND} width={COURT.halfLength * 2 * PX} height={15} className="fill-deck" />
          <rect x={sx(COURT.kitchen)} y={GROUND} width={COURT.kitchen * 2 * PX} height={15} className="fill-kitchen" />
          {[COURT.halfLength, COURT.kitchen, -COURT.kitchen, -COURT.halfLength].map((z) => (
            <rect key={z} x={sx(z) - 2} y={GROUND} width={4} height={15} fill="#fff" />
          ))}
          <text x={sx(-COURT.kitchen / 2)} y={GROUND + 37} textAnchor="middle" fontSize={17} fontWeight={700} fill="#fff" className="max-sm:[font-size:26px]">
            對方廚房
          </text>
          <text x={sx(-4.6)} y={GROUND + 37} textAnchor="middle" fontSize={17} fontWeight={700} fill="#fff" className="max-sm:[font-size:26px]">
            後場
          </text>

          {/* 三個姿勢都先放著只切換顯示，換動作時才不會閃 */}
          <Player src="you-ready" z={HITTER_Z + 0.5} show={idle} />
          <Player src="you-back" z={HITTER_Z + 0.75} show={!!drag} />
          <Player src="you-hit" z={HITTER_Z + 0.75} show={!!shot && !drag} />
          <Player src="opp-ready" z={OPP_LINE_Z - 0.3} show={verdict?.title !== '送給對手殺球'} />
          <Player src="opp-hit" z={OPP_LINE_Z - 0.3} show={verdict?.title === '送給對手殺球'} />

          <rect x={sx(0) - 5} y={sy(COURT.netCenterHeight)} width={10} height={COURT.netCenterHeight * PX} fill="url(#lab-net)" />
          <rect x={sx(0) - 7} y={sy(COURT.netCenterHeight) - 4} width={14} height={6} rx={2} fill="#fff" stroke="#10263D" strokeWidth={1.5} />

          {shot && <path d={path(shot.t)} fill="none" stroke="#10263D" strokeWidth={2.5} strokeDasharray="1 8" strokeLinecap="round" opacity={0.55} />}
          {aim && (
            <g stroke={aimBad ? '#D9502F' : '#10263D'} fill="none" strokeLinecap="round">
              <path d={path(aim.t)} strokeWidth={5} strokeDasharray="1 12" />
              {aim.t.land && <ellipse cx={sx(aim.t.land.z)} cy={GROUND + 1} rx={20} ry={7} strokeWidth={4} fill={aim.verdict.goal ? '#E4F03F' : 'none'} />}
            </g>
          )}
          {verdict && shot?.t.land && <ellipse cx={sx(shot.t.land.z)} cy={GROUND + 1} rx={17} ry={6} fill="none" stroke="#10263D" strokeWidth={3} />}

          {idle && (
            <g className="motion-safe:animate-pulse">
              <path d={`M${START[0] + 26},${START[1] - 34}q42,-34 84,-18`} fill="none" stroke="#10263D" strokeWidth={3} strokeLinecap="round" />
              <path d={`M${START[0] + 26},${START[1] - 34}l15,-2m-15,2l3,-15`} fill="none" stroke="#10263D" strokeWidth={3} strokeLinecap="round" />
              <text x={START[0] + 118} y={START[1] - 46} fontSize={20} fontWeight={800} fill="#10263D" className="max-sm:[font-size:30px]">
                往前拖，再放開
              </text>
            </g>
          )}
          <PickleBall x={drag ? START[0] : ball[0]} y={drag ? START[1] : ball[1]} r={11.5} />
        </svg>
        {/* 抓球的範圍要用 HTML 元素：瀏覽器不理會 SVG 圖形上的 touch-action，手機往上拖會變成捲動頁面 */}
        <div
          data-grab
          className={`pointer-events-auto absolute aspect-square w-[18%] min-w-[84px] -translate-x-1/2 -translate-y-1/2 touch-none select-none rounded-full ${drag ? 'cursor-grabbing' : 'cursor-grab'}`}
          style={{ left: `${(START[0] / W) * 100}%`, top: `${(START[1] / H) * 100}%` }}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={() => setDrag(null)}
        />
      </div>
    </section>
  );
};

export default ShotLab;
