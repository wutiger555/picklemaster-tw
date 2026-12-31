import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { NoToneMapping, Vector3 } from 'three';
import type { OrbitControls as Controls } from 'three-stdlib';
import { useAthlete, type Who } from '../scene3d/athlete';
import PlayCourt from '../scene3d/PlayCourt';

export interface RuleView {
  /** 鏡頭位置與看的點（公尺；球網在 z=0，我方在 z>0） */
  from: [number, number, number];
  look: [number, number, number];
  players: { who: Who; clip: string; at: [number, number]; loop?: boolean }[];
  /** 標亮的地面：中心 x、z，寬、長 */
  zones?: [number, number, number, number][];
  labels: { at: [number, number, number]; text: string; hot?: boolean }[];
  /** 量尺：從哪到哪 */
  rulers?: [[number, number], [number, number]][];
}

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Player = ({ who, clip, at, loop }: RuleView['players'][number]) => {
  const man = useAthlete(who);
  const t = useRef(0);
  useEffect(() => { man.pose([{ clip, time: loop ? man.hit(clip) : 0, w: 1 }]); }, [man, clip, loop]);
  useFrame((_, dt) => {
    if (still()) return;
    const d = man.duration(clip);
    t.current += Math.min(dt, 0.05) * (loop ? 0.6 : 1);
    // 示範動作打完停一下再來
    man.pose([{ clip, time: loop ? Math.min(d, t.current % (d + 0.7)) : t.current % d, w: 1 }]);
  });
  return <primitive object={man.scene} position={[at[0], 0, at[1]]} rotation-y={at[1] > 0 ? Math.PI : 0} />;
};

const Rig = ({ view }: { view: RuleView }) => {
  const controls = useRef<Controls>(null);
  const { camera, size } = useThree();
  const go = useRef(0);
  const goal = useMemo(() => {
    const look = new Vector3(...view.look);
    // 畫面越窄，鏡頭退越遠
    const k = Math.max(1, 1.5 / (size.width / size.height));
    return { look, pos: new Vector3(...view.from).sub(look).multiplyScalar(k).add(look) };
  }, [view, size.width, size.height]);
  useEffect(() => { go.current = 1; }, [goal]);
  useFrame((_, dt) => {
    const c = controls.current;
    if (!c || go.current <= 0) return;
    const k = still() ? 1 : 1 - Math.exp(-Math.min(dt, 0.05) * 5);
    camera.position.lerp(goal.pos, k);
    c.target.lerp(goal.look, k);
    c.update();
    if (camera.position.distanceTo(goal.pos) < 0.02) go.current = 0;
  });
  return <OrbitControls ref={controls} enablePan={false} enableZoom={false} maxPolarAngle={1.45} minPolarAngle={0.2} onStart={() => { go.current = 0; }} />;
};

const Ruler = ({ a, b }: { a: [number, number]; b: [number, number] }) => {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return (
    <group position={[(a[0] + b[0]) / 2, 0.05, (a[1] + b[1]) / 2]} rotation-y={Math.atan2(b[0] - a[0], b[1] - a[1])}>
      {[[0.07, len, 0], [0.4, 0.07, len / 2], [0.4, 0.07, -len / 2]].map(([w, l, z], i) => (
        <mesh key={i} position={[0, 0, z]} rotation-x={-Math.PI / 2}><planeGeometry args={[w, l]} /><meshBasicMaterial color="#E4F03F" /></mesh>
      ))}
    </group>
  );
};

const RuleScene = ({ view }: { view: RuleView }) => (
  <Canvas shadows dpr={[1, 2]} camera={{ fov: 30, near: 0.1, far: 120, position: view.from }} gl={{ antialias: true, toneMapping: NoToneMapping }} style={{ touchAction: 'pan-y' }}>
    <color attach="background" args={['#2C7A57']} />
    <hemisphereLight args={['#f4faff', '#b9c9b4', 2.1]} />
    <directionalLight position={[-6, 10, 6]} intensity={2.1} color="#fff4e2" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0004} shadow-normalBias={0.02} shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={9} shadow-camera-bottom={-9} shadow-camera-far={30} />
    <mesh rotation-x={-Math.PI / 2} receiveShadow><planeGeometry args={[120, 120]} /><meshStandardMaterial color="#2C7A57" roughness={1} /></mesh>
    <PlayCourt look={{ court: '#1F5FAE', kitchen: '#7CC0E6', line: '#ffffff' }} />
    {view.zones?.map(([x, z, w, l]) => (
      <mesh key={`${x},${z}`} rotation-x={-Math.PI / 2} position={[x, 0.026, z]} receiveShadow><planeGeometry args={[w, l]} /><meshStandardMaterial color="#E4F03F" roughness={0.9} /></mesh>
    ))}
    {view.rulers?.map(([a, b], i) => <Ruler key={i} a={a} b={b} />)}
    {view.labels.map((l) => (
      <Html key={l.text} position={l.at} center zIndexRange={[5, 0]}>
        <span className={`pointer-events-none block whitespace-nowrap rounded-full border-2 border-ink px-3 py-1 text-[15px] font-bold text-ink ${l.hot ? 'bg-ball' : 'bg-white'}`}>{l.text}</span>
      </Html>
    ))}
    <Suspense fallback={null}>
      {view.players.map((p, i) => <Player key={`${i}${p.who}${p.clip}`} {...p} />)}
    </Suspense>
    <Rig view={view} />
  </Canvas>
);

export default RuleScene;
