import { useMemo } from 'react';
import { CanvasTexture, DoubleSide, RepeatWrapping } from 'three';

/** 一面標準匹克球場：地坪、場線、球網。球網在 z=0，長邊沿 z 軸 */
export const HALF_W = 3.048;
export const HALF_L = 6.7056;
export const KITCHEN = 2.1336;
const LINE = 0.0508;

export interface CourtLook {
  /** 外圈、場內、廚房、線、廚房線 */
  apron?: { color: string; w: number; l: number };
  court: string;
  kitchen: string;
  line: string;
  kitchenLine?: string;
}

const Flat = ({ w, l, x = 0, z = 0, y, color }: { w: number; l: number; x?: number; z?: number; y: number; color: string }) => (
  <mesh rotation-x={-Math.PI / 2} position={[x, y, z]} receiveShadow>
    <planeGeometry args={[w, l]} />
    <meshStandardMaterial color={color} roughness={0.9} />
  </mesh>
);

const PlayCourt = ({ look }: { look: CourtLook }) => {
  const mesh = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = c.height = 32;
    const g = c.getContext('2d')!;
    g.strokeStyle = '#0c1620';
    g.lineWidth = 5;
    g.strokeRect(0, 0, 32, 32);
    const t = new CanvasTexture(c);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.repeat.set(150, 20);
    t.anisotropy = 8;
    return t;
  }, []);
  const k = look.kitchenLine ?? look.line;
  return (
    <group>
      {look.apron && <Flat w={look.apron.w * 2} l={look.apron.l * 2} y={0.012} color={look.apron.color} />}
      <Flat w={HALF_W * 2} l={HALF_L * 2} y={0.018} color={look.court} />
      <Flat w={HALF_W * 2} l={KITCHEN * 2} y={0.023} color={look.kitchen} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Flat w={LINE} l={HALF_L * 2} x={s * (HALF_W - LINE / 2)} y={0.029} color={look.line} />
          <Flat w={HALF_W * 2} l={LINE} z={s * (HALF_L - LINE / 2)} y={0.029} color={look.line} />
          <Flat w={HALF_W * 2} l={LINE} z={s * (KITCHEN - LINE / 2)} y={0.03} color={k} />
          <Flat w={LINE} l={HALF_L - KITCHEN} z={(s * (HALF_L + KITCHEN)) / 2} y={0.029} color={look.line} />
          <mesh position={[s * 3.35, 0.46, 0]} castShadow>
            <cylinderGeometry args={[0.03, 0.03, 0.92, 12]} />
            <meshStandardMaterial color="#1b2733" roughness={0.5} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.45, 0]}>
        <planeGeometry args={[6.7, 0.82]} />
        <meshBasicMaterial map={mesh} transparent side={DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.87, 0]} castShadow>
        <boxGeometry args={[6.7, 0.055, 0.02]} />
        <meshStandardMaterial color="#fff" roughness={0.8} />
      </mesh>
    </group>
  );
};

export default PlayCourt;
