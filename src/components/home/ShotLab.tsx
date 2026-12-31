import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { COURT } from '../game/engine/constants';
import { ATTACK_HEIGHT, HITTER_Z, OPP_LINE_Z, trace, type ShotTrace } from '../techniques/trajectory';
import { solveByApex, solveBySpeed } from '../game/engine/shots';
import { v3 } from '../game/engine/vec';
import { PickleBall } from '../board/CourtBoard';

/**
 * 首頁的「打打看」：把球往後拉再放開，用遊戲的物理引擎算球路，
 * 告訴你這一球叫什麼、對手會怎麼對付它。三種球都打出來就過關。
 */

const W = 900;
const H = 400;
const GROUND = 352;
const PX = 58;
const X0 = 30;
const sx = (z: number) => X0 + (7.35 - z) * PX;
const sy = (y: number) => GROUND - y * PX;
const FROM_Y = 0.8;
const MAX_PULL = 190;
const MAX_SPEED = 21;
const START: [number, number] = [sx(HITTER_Z), sy(FROM_Y)];

type Goal = 'drop' | 'drive' | 'lob';
const GOALS: { id: Goal; name: string; hint: string; to: string; more: string }[] = [
  { id: 'drop', name: '下切', hint: '輕輕拉，往上送進對方廚房', to: '/techniques/third-shot-drop', more: '第三球下切怎麼練' },
  { id: 'drive', name: '抽球', hint: '拉到底，幾乎打平', to: '/techniques/forehand-drive', more: '正手抽球怎麼練' },
  { id: 'lob', name: '高吊', hint: '往下拉，讓球飛過對手頭頂', to: '/playbook', more: '被高吊時怎麼回' },
];

interface Verdict {
  title: string;
  body: string;
  goal?: Goal;
}

const judge = (t: ShotTrace, speed: number): Verdict => {
  if (!t.land || t.land.z > 0 || t.netMargin < 0) return { title: '掛網', body: '沒過網。角度往上一點，或多拉一點力。' };
  const depth = -t.land.z;
  if (depth > COURT.halfLength) return { title: '出界', body: `超出底線 ${(depth - COURT.halfLength).toFixed(1)} 公尺。收一點力，或打平一點。` };
  if (depth <= COURT.kitchen) {
    if (t.bounceApex <= ATTACK_HEIGHT) return { title: '漂亮的下切！', body: '落在廚房、彈起來比網子低，對手只能往上挑，你有時間上網。', goal: 'drop' };
    return { title: '進廚房，但彈太高', body: `落地後彈到 ${t.bounceApex.toFixed(1)} 公尺，對手可以往下打。弧線壓低一點。` };
  }
  if (t.atOppLine !== null && t.atOppLine > 2.6) return { title: '高吊成功！', body: `飛過對手頭上 ${t.atOppLine.toFixed(1)} 公尺，他只能掉頭往回追。`, goal: 'lob' };
  if (speed >= 14 && t.atOppLine !== null && t.atOppLine < 1.5) return { title: '夠快的抽球！', body: `時速 ${Math.round(speed * 3.6)} 公里、貼著網過去，對手只有一瞬間反應。`, goal: 'drive' };
  if (t.atOppLine !== null && t.atOppLine > ATTACK_HEIGHT) return { title: '送給對手殺球', body: `球經過對手面前時高 ${t.atOppLine.toFixed(1)} 公尺，速度又不快，他會直接往下打。` };
  return { title: '安全過網', body: '有進，但沒有給對手壓力。試試更輕的下切，或更快的抽球。' };
};

type Vel = { vy: number; vz: number };

/** 拉的向量 → 出手速度。往後拉多遠就多快，方向相反；快的球自動帶上旋 */
const fromPull = (dx: number, dy: number): Vel => {
  const len = Math.min(MAX_PULL, Math.hypot(dx, dy));
  if (len < 1) return { vy: 0, vz: 0 };
  const v = 2.5 + (len / MAX_PULL) * (MAX_SPEED - 2.5);
  const a = Math.atan2(dy, -dx);
  return { vy: Math.sin(a) * v, vz: -Math.cos(a) * v };
};
const speedOf = (v: Vel) => Math.hypot(v.vy, v.vz);
const fly = (v: Vel) => trace(FROM_Y, { x: 0, y: v.vy, z: v.vz }, { x: speedOf(v) > 13 ? -30 : 0, y: 0, z: 0 });

const DEMO: Record<Goal, () => Vel> = {
  drop: () => {
    const s = solveByApex(v3(0, FROM_Y, HITTER_Z), v3(0, 0, -1.3), 2.1, 0);
    return { vy: s.vel.y, vz: s.vel.z };
  },
  drive: () => {
    const s = solveBySpeed(v3(0, FROM_Y, HITTER_Z), v3(0, 0, -5.4), 17, 30);
    return { vy: s.vel.y, vz: s.vel.z };
  },
  lob: () => {
    const s = solveByApex(v3(0, FROM_Y, HITTER_Z), v3(0, 0, -5.8), 5.2, 0);
    return { vy: s.vel.y, vz: s.vel.z };
  },
};

const path = (t: ShotTrace, frac = 1) =>
  t.pts
    .slice(0, Math.max(2, Math.ceil(t.pts.length * frac)))
    .map((p, i) => `${i ? 'L' : 'M'}${sx(p.z).toFixed(1)},${sy(p.y).toFixed(1)}`)
    .join('');

const Figure = ({ z, color, ready }: { z: number; color: string; ready?: boolean }) => {
  const x = sx(z);
  const d = ready ? -1 : 1; // 拍子朝網子那側
  return (
    <g stroke={color} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <circle cx={x} cy={sy(1.56)} r={9.5} fill={color} />
      <path d={`M${x},${sy(1.32)}L${x - d * 3},${sy(0.82)}`} strokeWidth={17} />
      <path d={`M${x - d * 3},${sy(0.78)}l${-d * 9},${0.42 * PX}l${-d * 2},${0.32 * PX}M${x - d * 1},${sy(0.78)}l${d * 11},${0.38 * PX}l${-d * 3},${0.36 * PX}`} strokeWidth={9} />
      <path d={`M${x},${sy(1.22)}l${d * 19},${ready ? 5 : 20}`} strokeWidth={7} />
      <rect x={x + d * 19 - (d < 0 ? 13 : 0)} y={sy(1.22) + (ready ? -16 : 8)} width={13} height={22} rx={5} fill="#10263D" stroke="none" />
    </g>
  );
};

const ShotLab = () => {
  const svg = useRef<SVGSVGElement>(null);
  const [pull, setPull] = useState<[number, number] | null>(null);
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

  const toSvg = (e: React.PointerEvent): [number, number] => {
    const r = svg.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H];
  };
  const origin = useRef<[number, number]>([0, 0]);
  const down = (e: React.PointerEvent<SVGCircleElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    origin.current = toSvg(e);
    setBall(START);
    setShot(null);
    setVerdict(null);
    setPull([0, 0]);
  };
  const move = (e: React.PointerEvent) => {
    if (!pull) return;
    const [x, y] = toSvg(e);
    let dx = x - origin.current[0];
    let dy = y - origin.current[1];
    const len = Math.hypot(dx, dy);
    if (len > MAX_PULL) {
      dx *= MAX_PULL / len;
      dy *= MAX_PULL / len;
    }
    setPull([dx, dy]);
  };
  const up = () => {
    if (!pull) return;
    const far = Math.hypot(pull[0], pull[1]) > 14;
    if (far) hit(fromPull(pull[0], pull[1]));
    setPull(null);
  };

  const aim = pull && Math.hypot(pull[0], pull[1]) > 14 ? fromPull(pull[0], pull[1]) : null;
  const aimTrace = useMemo(() => (aim ? fly(aim) : null), [aim?.vy, aim?.vz]); // eslint-disable-line react-hooks/exhaustive-deps
  const left = GOALS.filter((g) => !done[g.id]);
  const got = verdict?.goal ? GOALS.find((g) => g.id === verdict.goal) : undefined;
  const idle = !pull && !shot;

  return (
    <section className="relative z-10 [overflow-x:clip] bg-kitchen-light" aria-labelledby="shot-lab">
      <div className="container mx-auto max-w-6xl px-4 relative z-10 pt-14 md:pt-20">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="shot-lab" className="font-round text-[32px] leading-tight md:text-5xl">
              打一球看看
            </h2>
            <p className="mt-2 text-lg text-ink/80">按住球往後拉，放開就擊出。球路是用真實物理算的。</p>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label="三種球">
            {GOALS.map((g) => (
              <li key={g.id}>
                <button
                  type="button"
                  onClick={() => hit(DEMO[g.id]())}
                  className={`flex h-11 items-center gap-2 rounded-full border-2 border-ink px-4 font-bold transition-colors ${done[g.id] ? 'bg-ball' : 'bg-white hover:bg-ball/40'}`}
                >
                  {done[g.id] && (
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M3 8.5l3.3 3.3L13 4.7" />
                    </svg>
                  )}
                  示範{g.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 min-h-[92px] md:min-h-[64px]" aria-live="polite">
          {verdict ? (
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
        <svg ref={svg} viewBox={`0 0 ${W} ${H}`} className="pointer-events-none block w-full select-none overflow-visible" onPointerMove={move} onPointerUp={up} onPointerCancel={() => setPull(null)} role="img" aria-label="球場側面圖，左邊是你，右邊是對手">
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

          <Figure z={HITTER_Z + 0.55} color="#2C7A57" />
          <Figure z={OPP_LINE_Z - 0.3} color="#F26444" ready />

          <rect x={sx(0) - 5} y={sy(COURT.netCenterHeight)} width={10} height={COURT.netCenterHeight * PX} fill="url(#lab-net)" />
          <rect x={sx(0) - 7} y={sy(COURT.netCenterHeight) - 4} width={14} height={6} rx={2} fill="#fff" stroke="#10263D" strokeWidth={1.5} />

          {shot && <path d={path(shot.t)} fill="none" stroke="#10263D" strokeWidth={2.5} strokeDasharray="1 8" strokeLinecap="round" opacity={0.55} />}
          {aimTrace && <path d={path(aimTrace, 0.4)} fill="none" stroke="#10263D" strokeWidth={4} strokeDasharray="1 11" strokeLinecap="round" />}
          {verdict && shot?.t.land && <ellipse cx={sx(shot.t.land.z)} cy={GROUND + 1} rx={17} ry={6} fill="none" stroke="#10263D" strokeWidth={3} />}

          {pull && (
            <line x1={START[0]} y1={START[1]} x2={START[0] + pull[0]} y2={START[1] + pull[1]} stroke="#F26444" strokeWidth={5} strokeLinecap="round" />
          )}
          {idle && (
            <g className="motion-safe:animate-pulse">
              <path d={`M${START[0] + 26},${START[1] - 34}q42,-34 84,-18`} fill="none" stroke="#10263D" strokeWidth={3} strokeLinecap="round" />
              <path d={`M${START[0] + 26},${START[1] - 34}l15,-2m-15,2l3,-15`} fill="none" stroke="#10263D" strokeWidth={3} strokeLinecap="round" />
              <text x={START[0] + 118} y={START[1] - 46} fontSize={20} fontWeight={800} fill="#10263D" className="max-sm:[font-size:30px]">
                往左下拉，再放開
              </text>
            </g>
          )}
          <PickleBall x={pull ? START[0] + pull[0] : ball[0]} y={pull ? START[1] + pull[1] : ball[1]} r={11.5} />
          {/* 抓取範圍做大一點，手指比較好按 */}
          <circle cx={START[0]} cy={START[1]} r={52} fill="transparent" style={{ pointerEvents: 'all', touchAction: 'none', cursor: pull ? 'grabbing' : 'grab' }} onPointerDown={down} />
        </svg>
      </div>
    </section>
  );
};

export default ShotLab;
