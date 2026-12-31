import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import type { ThreeEvent } from '@react-three/fiber';
import { Fog, Mesh, NoToneMapping, PerspectiveCamera, Vector3 } from 'three';
import type { Material, Object3D } from 'three';
import { useAthlete, useGltf } from '../scene3d/athlete';
import type { Athlete, Layer } from '../scene3d/athlete';
import { ballAt } from '../scene3d/ballPath';
import type { BallKey } from '../scene3d/ballPath';
import PlayCourt, { HALF_L, KITCHEN } from '../scene3d/PlayCourt';
import type { TourCourt, TourNote } from './courts';

export type TourView = 'walk' | 'side' | 'high';
export type RallyKind = 'drive' | 'dink';

export interface TourState {
  view: TourView;
  /** 走路：站在哪、看哪 */
  at: Vector3;
  goal: Vector3 | null;
  yaw: number;
  pitch: number;
  /** 旁觀：繞著球場轉 */
  orbit: number;
  tilt: number;
  keys: Set<string>;
  cheerUntil: number;
}

const EYE = 1.62;
const LIMIT = { x: 15, z: 16 };

const RALLY = {
  drive: { clip: 'fh_drive', z: HALF_L + 0.35, half: 1.25, land: 4.9, down: 0.95 },
  dink: { clip: 'fh_dink', z: KITCHEN + 0.32, half: 1.15, land: 1.25, down: 0.85 },
} as const;

const smooth = (x: number) => {
  const k = Math.min(1, Math.max(0, x));
  return k * k * (3 - 2 * k);
};

const Players = ({ kind, moving, state }: { kind: RallyKind; moving: boolean; state: TourState }) => {
  const man = useAthlete('man');
  const woman = useAthlete('woman');
  const ball = useRef<Mesh>(null);
  const clock = useRef(0);
  const cfg = RALLY[kind];

  const plan = useMemo(() => {
    // 兩個人的擊球點都對在中線上，球就是直直地來回
    const contact = (a: Athlete) => {
      a.scene.position.set(0, 0, 0);
      a.scene.rotation.y = 0;
      a.pose([{ clip: cfg.clip, time: a.hit(cfg.clip), w: 1 }]);
      return a.sweet(new Vector3());
    };
    const cm = contact(man);
    const cw = contact(woman);
    man.scene.rotation.y = Math.PI;
    man.scene.position.set(cm.x, 0, cfg.z);
    woman.scene.position.set(-cw.x, 0, -cfg.z);
    const F = cfg.half;
    const keys: BallKey[] = [
      { t: 0, p: [0, cm.y, cfg.z - cm.z] },
      { t: cfg.down, p: [0, 0.04, -cfg.land] },
      { t: F, p: [0, cw.y, -cfg.z + cw.z] },
      { t: F + cfg.down, p: [0, 0.04, cfg.land] },
      { t: 2 * F, p: [0, cm.y, cfg.z - cm.z] },
    ];
    clock.current = F * 0.5;
    return keys;
  }, [man, woman, cfg]);

  useFrame((s, delta) => {
    const cheering = s.clock.elapsedTime < state.cheerUntil;
    if (moving && !cheering) clock.current = (clock.current + Math.min(delta, 0.05)) % (2 * cfg.half);
    const T = clock.current;
    const idle = s.clock.elapsedTime % man.duration('ready_base');
    const act = (a: Athlete, at: number) => {
      if (cheering) {
        const left = state.cheerUntil - s.clock.elapsedTime;
        const w = smooth(left / 0.3) * smooth((CHEER - left) / 0.25);
        a.pose([{ clip: 'win_fist', time: CHEER - left, w }, { clip: 'ready_base', time: idle, w: 1 - w }]);
        return;
      }
      const P = 2 * cfg.half;
      const u = ((((T - at + cfg.half) % P) + P) % P) - cfg.half;
      const time = a.hit(cfg.clip) + u;
      const end = a.duration(cfg.clip);
      const w = smooth(time / 0.22) * smooth((end - time) / 0.28);
      const layers: Layer[] = [{ clip: cfg.clip, time, w }];
      if (w < 1) layers.push({ clip: 'ready_base', time: moving ? idle : 0, w: 1 - w });
      a.pose(layers);
    };
    act(man, 0);
    act(woman, cfg.half);
    const p = ballAt(plan, T);
    if (ball.current) {
      ball.current.visible = !!p && !cheering;
      if (p) ball.current.position.set(...p);
    }
  });

  return (
    <>
      <primitive object={man.scene} />
      <primitive object={woman.scene} />
      <mesh ref={ball} castShadow>
        <sphereGeometry args={[0.045, 18, 12]} />
        <meshStandardMaterial color="#E4F03F" emissive="#a8b400" emissiveIntensity={0.6} roughness={0.6} />
      </mesh>
    </>
  );
};

const CHEER = 2.4;

const Venue = ({ court, state, onNotes, onFind, onReady }: { court: TourCourt; state: TourState; onReady: () => void; onNotes: (n: TourNote[]) => void; onFind: (id: string) => void }) => {
  const gltf = useGltf(`/3d/venue/${court.id}.glb`);
  const elapsed = useThree((s) => s.clock);
  const { scene, notes } = useMemo(() => {
    const scene = gltf.scene;
    const notes: Object3D[] = [];
    scene.traverse((o) => {
      if (o.name.startsWith('note_')) notes.push(o);
      const m = o as Mesh;
      if (!m.isMesh) return;
      m.receiveShadow = !o.name.startsWith('note_');
      m.raycast = () => null;
      // 樹葉和遠景的貼圖有鏤空：改成硬邊，遠近順序才不會亂
      (Array.isArray(m.material) ? m.material : [m.material]).forEach((x: Material) => {
        if (/^(Foliage|Treeline)/.test(x.name)) {
          x.transparent = false;
          x.alphaTest = 0.42;
          x.depthWrite = true;
        }
      });
    });
    return { scene, notes };
  }, [gltf]);

  useEffect(onReady, [onReady]);
  useEffect(() => {
    onNotes(notes.map((n) => ({ id: n.name, title: String(n.userData.title), text: String(n.userData.text) })));
  }, [notes, onNotes]);

  useFrame((s) => {
    notes.forEach((n, i) => n.scale.setScalar(1 + 0.12 * Math.sin(s.clock.elapsedTime * 2.4 + i * 2)));
  });

  return (
    <>
      <primitive object={scene} />
      {notes.map((n) => (
        <mesh
          key={court.id + n.name}
          position={n.position}
          onClick={(e: ThreeEvent<MouseEvent>) => {
            if (e.delta > 8) return;
            e.stopPropagation();
            state.cheerUntil = elapsed.elapsedTime + CHEER;
            onFind(n.name);
          }}
          onPointerOver={() => (document.body.style.cursor = 'pointer')}
          onPointerOut={() => (document.body.style.cursor = '')}
        >
          <sphereGeometry args={[0.42, 10, 8]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
    </>
  );
};

const Rig = ({ court, state }: { court: TourCourt; state: TourState }) => {
  const cam = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  const pos = useRef(new Vector3(0, 3, 14));
  const aim = useRef(new Vector3(0, 1, 0));
  const first = useRef(true);
  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const want = new Vector3();
    const look = new Vector3();
    const tall = size.width / size.height < 0.9;
    if (state.view === 'walk') {
      const f = new Vector3(Math.sin(state.yaw), 0, -Math.cos(state.yaw));
      const r = new Vector3(-f.z, 0, f.x);
      const k = state.keys;
      const go = new Vector3()
        .addScaledVector(f, (k.has('ArrowUp') || k.has('w') ? 1 : 0) - (k.has('ArrowDown') || k.has('s') ? 1 : 0))
        .addScaledVector(r, (k.has('d') ? 1 : 0) - (k.has('a') ? 1 : 0));
      state.yaw += ((k.has('ArrowRight') ? 1 : 0) - (k.has('ArrowLeft') ? 1 : 0)) * dt * 1.6;
      if (go.lengthSq() > 0) {
        state.goal = null;
        state.at.addScaledVector(go.normalize(), dt * 4);
      } else if (state.goal) {
        const d = state.goal.clone().sub(state.at);
        const step = Math.min(d.length(), dt * 5);
        if (d.length() < 0.05) state.goal = null;
        else state.at.addScaledVector(d.normalize(), step);
      }
      state.at.set(Math.min(LIMIT.x, Math.max(-LIMIT.x, state.at.x)), 0, Math.min(LIMIT.z, Math.max(-LIMIT.z, state.at.z)));
      want.set(state.at.x, EYE, state.at.z);
      const c = Math.cos(state.pitch);
      look.set(want.x + Math.sin(state.yaw) * c * 4, want.y + Math.sin(state.pitch) * 4, want.z - Math.cos(state.yaw) * c * 4);
    } else if (state.view === 'high') {
      const [x, y, z] = court.high;
      const a = Math.atan2(x, z) + state.orbit;
      const R = Math.hypot(x, z);
      want.set(Math.sin(a) * R, y + state.tilt * 3, Math.cos(a) * R);
      look.set(0, 0.1, 0.8);
    } else {
      const a = court.side + state.orbit;
      const R = tall ? 15.5 : 13;
      want.set(Math.sin(a) * R, 2.3 + state.tilt * 3, Math.cos(a) * R);
      look.set(0, 0.8, 1.8 * Math.cos(state.orbit));
    }
    const fov = state.view === 'walk' ? (tall ? 74 : 60) : tall ? 62 : 46;
    if (Math.abs(cam.fov - fov) > 0.1) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    const k = first.current ? 1 : 1 - Math.exp(-dt * (state.view === 'walk' ? 14 : 7));
    first.current = false;
    pos.current.lerp(want, k);
    aim.current.lerp(look, k);
    cam.position.copy(pos.current);
    cam.lookAt(aim.current);
  });
  return null;
};

/** 點地面就走過去 */
const Ground = ({ state }: { state: TourState }) => (
  <mesh
    rotation-x={-Math.PI / 2}
    position-y={0.01}
    onClick={(e) => {
      if (e.delta > 8 || state.view !== 'walk') return;
      state.goal = new Vector3(e.point.x, 0, e.point.z);
    }}
  >
    <planeGeometry args={[60, 60]} />
    <meshBasicMaterial transparent opacity={0} depthWrite={false} />
  </mesh>
);

const Sky = ({ color }: { color: string }) => {
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    scene.fog = new Fog(color, 70, 320);
    return () => {
      scene.fog = null;
    };
  }, [scene, color]);
  return <color attach="background" args={[color]} />;
};

const TourScene = ({ court, state, kind, moving, active, onNotes, onFind, onReady }: { court: TourCourt; state: TourState; kind: RallyKind; moving: boolean; active: boolean; onNotes: (n: TourNote[]) => void; onFind: (id: string) => void; onReady: () => void }) => (
  <Canvas shadows dpr={[1, 1.75]} frameloop={active ? 'always' : 'never'} camera={{ fov: 46, near: 0.25, far: 900 }} gl={{ antialias: true, toneMapping: NoToneMapping, logarithmicDepthBuffer: true }}>
    <Sky color={court.sky} />
    <hemisphereLight args={['#eef7ff', '#a9ac93', 1.9]} />
    <directionalLight position={court.sun} intensity={2.2} color="#fff1da" castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0005} shadow-normalBias={0.02} shadow-camera-left={-9} shadow-camera-right={9} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-camera-far={40} />
    <Rig court={court} state={state} />
    <Suspense fallback={null}>
      <Venue key={court.id} court={court} state={state} onNotes={onNotes} onFind={onFind} onReady={onReady} />
      <PlayCourt look={court.look} />
      <Ground state={state} />
      <Players key={kind} kind={kind} moving={moving} state={state} />
    </Suspense>
  </Canvas>
);

export default TourScene;
