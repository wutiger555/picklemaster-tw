import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import { Mesh, NoToneMapping, PerspectiveCamera, Vector3 } from 'three';
import { useAthlete } from '../scene3d/athlete';
import type { Athlete } from '../scene3d/athlete';
import { ballAt } from '../scene3d/ballPath';
import type { BallKey, P3 } from '../scene3d/ballPath';
import PlayCourt, { HALF_L, HALF_W, KITCHEN } from '../scene3d/PlayCourt';
import type { Move } from './moves';

export interface LabClock {
  /** 現在時間（擊球＝0） */
  t: number;
  playing: boolean;
  slow: boolean;
  yaw: number;
  pitch: number;
  hold: number;
}

export interface Reading {
  knee: number;
  elbow: number;
  turn: number;
  height: number;
}

/** 球員站的位置：離球網多遠、離中線多遠（往球員右手邊為負） */
const SPOT: Record<Move['at'], [number, number]> = {
  net: [0, KITCHEN + 0.32],
  base: [0, HALF_L + 0.3],
  mid: [0, KITCHEN + 2],
  // 起跳腳在廚房線後面，落地時兩隻腳都在邊線外
  erne: [-HALF_W + 0.1, KITCHEN + 0.78],
  // 擊球點在網柱外側，球從柱子外面繞過去再落進界內
  atp: [-HALF_W + 0.5, 1.2],
};

const v = (p: Vector3): P3 => [p.x, p.y, p.z];
const bend = (a: Vector3, b: Vector3, c: Vector3) => 180 - (b.clone().sub(a).negate().angleTo(c.clone().sub(b)) * 180) / Math.PI;

const prepare = (man: Athlete, m: Move) => {
  const hit = man.hit(m.clip);
  const end = man.duration(m.clip);
  const from = Math.max(-hit, m.stages[0][1] - 0.32);
  const to = Math.min(end - hit, m.stages[m.stages.length - 1][1] + 0.35);
  const p = new Vector3();
  const at = (t: number) => {
    man.pose([{ clip: m.clip, time: hit + t, w: 1 }]);
    return man.sweet(p).clone();
  };
  const T0 = Math.max(from, -0.32);
  const T1 = Math.min(to, 0.3);
  const N = 48;
  const trail = Array.from({ length: N + 1 }, (_, i) => v(at(T0 + ((T1 - T0) * i) / N)));
  const c = v(at(0));
  const keys: BallKey[] = [];
  let hand: number | null = null;
  if (m.ball === 'bounce') keys.push({ t: -1.05, p: [m.from ?? c[0] * 0.4, 1.15, c[2] + 6.2] }, { t: -0.3, p: [c[0] * 0.95, 0.04, c[2] + 0.75] });
  if (m.ball === 'air') keys.push({ t: -0.42, p: [m.from ?? c[0] * 0.5, c[1] + 0.05, c[2] + 5.2] });
  if (m.ball === 'toss' || m.ball === 'drop') {
    hand = m.stages.find(([n]) => n.startsWith('放'))![1];
    at(hand);
    const h = v(man.bone('middle1_l', p));
    keys.push({ t: hand, p: [h[0], h[1] - 0.05, h[2]] });
    if (m.ball === 'drop') keys.push({ t: hand + Math.sqrt((2 * h[1]) / 9.81), p: [(h[0] + c[0]) / 2, 0.04, (h[2] + c[2]) / 2] });
  }
  keys.push({ t: 0, p: c }, { t: m.out[0], p: [m.aim ?? c[0] * 0.3, m.out[2], c[2] + m.out[1]] });
  return { hit, from, to, trail, T0, T1, N, keys, hand, contact: c };
};

const Stage = ({ move, clock, onTick, onRange }: { move: Move; clock: LabClock; onTick: (t: number, r: Reading) => void; onRange: (from: number, to: number) => void }) => {
  const man = useAthlete(move.who);
  const prep = useMemo(() => prepare(man, move), [man, move]);
  const ball = useRef<Mesh>(null);
  const line = useRef<{ geometry: { instanceCount: number }; visible: boolean }>(null);
  const cam = useThree((s) => s.camera) as PerspectiveCamera;
  const look = useRef(new Vector3(0, 0.88, 0.1));
  const view = useRef({ yaw: clock.yaw, pitch: clock.pitch });
  const size = useThree((s) => s.size);
  const [sx, sz] = SPOT[move.at];

  useEffect(() => {
    onRange(prep.from, prep.to);
    clock.t = clock.playing ? prep.from : 0;
  }, [prep, onRange, clock]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (clock.playing) {
      if (clock.hold > 0) clock.hold -= dt;
      else {
        const next = clock.t + dt * (clock.slow ? 0.3 : 1);
        if (clock.slow && clock.t < 0 && next >= 0) {
          clock.t = 0;
          clock.hold = 0.7;
        } else if (next > prep.to) {
          clock.t = prep.from;
          clock.hold = 0.25;
        } else clock.t = next;
      }
    }
    const t = clock.t;
    man.pose([{ clip: move.clip, time: prep.hit + t, w: 1 }]);
    const [a, b, c, d] = [new Vector3(), new Vector3(), new Vector3(), new Vector3()];
    const knee = bend(man.bone('thigh_l', a), man.bone('calf_l', b), man.bone('foot_s_l', c));
    const elbow = bend(man.bone('upperarm_r', a), man.bone('lowerarm_r', b), man.bone('hand_r', c));
    man.bone('upperarm_r', a);
    man.bone('upperarm_l', b);
    const turn = Math.abs((Math.atan2(a.z - b.z, b.x - a.x) * 180) / Math.PI);
    onTick(t, { knee, elbow, turn, height: man.sweet(d).y * 100 });

    if (ball.current) {
      const p = ballAt(prep.keys, t);
      ball.current.visible = !!p || (prep.hand !== null && t < prep.hand);
      if (p) ball.current.position.set(...p);
      else if (ball.current.visible) {
        man.bone('middle1_l', a);
        ball.current.position.set(a.x, a.y - 0.05, a.z);
      }
    }
    if (line.current) {
      const n = Math.round(((t - prep.T0) / (prep.T1 - prep.T0)) * prep.N);
      line.current.visible = n > 0;
      line.current.geometry.instanceCount = Math.min(Math.max(n, 0), prep.N);
    }

    const k = 1 - Math.exp(-dt * 9);
    man.bone('pelvis', a);
    look.current.lerp(c.set(a.x * 0.85, 0.87 + Math.max(0, a.y - 0.86) * 0.9, a.z * 0.7 + 0.12), Math.min(1, k));
    view.current.yaw += (clock.yaw - view.current.yaw) * k;
    view.current.pitch += (clock.pitch - view.current.pitch) * k;
    const R = size.width / size.height < 1.15 ? 5.4 : 4.7;
    const { yaw, pitch } = view.current;
    cam.position.set(look.current.x + Math.sin(yaw) * Math.cos(pitch) * R, look.current.y + Math.sin(pitch) * R, look.current.z + Math.cos(yaw) * Math.cos(pitch) * R);
    cam.lookAt(look.current);
  });

  return (
    <>
      <primitive object={man.scene} />
      {/* 球員固定在原點，換成球場去對位置 */}
      <group position={[-sx, 0, sz]} rotation-y={Math.PI}>
        <PlayCourt look={{ court: '#1F5FAE', kitchen: '#7CC0E6', line: '#ffffff' }} />
      </group>
      <Line ref={line as never} points={prep.trail} color="#E4F03F" lineWidth={6} transparent opacity={0.9} />
      <mesh ref={ball} castShadow>
        <sphereGeometry args={[0.042, 20, 14]} />
        <meshStandardMaterial color="#E4F03F" emissive="#a8b400" emissiveIntensity={0.5} roughness={0.6} />
      </mesh>
    </>
  );
};

const MotionScene = ({ active, ...p }: { active: boolean; move: Move; clock: LabClock; onTick: (t: number, r: Reading) => void; onRange: (from: number, to: number) => void }) => (
  <Canvas shadows dpr={[1, 2]} frameloop={active ? 'always' : 'never'} camera={{ fov: 28, near: 0.1, far: 80 }} gl={{ antialias: true, toneMapping: NoToneMapping }} style={{ touchAction: 'pan-y' }}>
    <color attach="background" args={['#2C7A57']} />
    <hemisphereLight args={['#f4faff', '#b9c9b4', 2.1]} />
    <directionalLight position={[-2.5, 5, 3.5]} intensity={2.1} color="#fff4e2" castShadow shadow-mapSize={[1024, 1024]} shadow-bias={-0.0004} shadow-normalBias={0.012} shadow-camera-left={-2.4} shadow-camera-right={2.4} shadow-camera-top={2.6} shadow-camera-bottom={-2.2} shadow-camera-far={14} />
    <directionalLight position={[3, 2.5, -3]} intensity={0.7} color="#cfe6ff" />
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[60, 60]} />
      <meshStandardMaterial color="#2C7A57" roughness={1} />
    </mesh>
    <Suspense fallback={null}>
      <Stage key={p.move.clip + p.move.who} {...p} />
    </Suspense>
  </Canvas>
);

export default MotionScene;
