import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { COURT } from '../engine/constants';
import { AIM } from '../engine/aim';
import type { GameEngine } from '../engine/game';
import { SPECIALS } from '../engine/paddles';
import { teamSide } from '../engine/rules';

const additive = (color: string, opacity: number) =>
  new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    toneMapped: false,
    side: THREE.DoubleSide,
  });

const MAX_ZONES = 3;
const W = COURT.halfWidth;

/**
 * 必殺瞄準的地面標示（只在子彈時間出現）：
 * 這招打得到的深度帶、會晃的準心、對手站位算出的好落點（腳邊／反手／中路）。
 */
export const AimFx = ({ engine }: { engine: GameEngine }) => {
  const root = useRef<THREE.Group>(null);
  const band = useRef<THREE.Mesh>(null);
  const reticle = useRef<THREE.Group>(null);
  const zones = useRef<(THREE.Group | null)[]>([]);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const mats = useMemo(
    () => ({
      band: additive('#ffffff', 0.16),
      ring: additive('#ffffff', 0.95),
      dot: additive('#ffffff', 1),
      zones: Array.from({ length: MAX_ZONES }, () => additive('#fbbf24', 0.5)),
      zoneFill: Array.from({ length: MAX_ZONES }, () => additive('#fbbf24', 0.12)),
    }),
    [],
  );
  const clock = useRef(0);

  useFrame((_, rdt) => {
    clock.current += rdt;
    const t = clock.current;
    const a = engine.aim;
    if (!root.current) return;
    root.current.visible = !!a;
    if (!a) return;
    const s = teamSide(engine.human.team);
    const color = SPECIALS[a.id].color;
    const p = engine.aimPoint()!;
    // 深度帶：這招必殺落得到的範圍
    if (band.current) {
      const d0 = a.band[0];
      const d1 = a.band[1];
      band.current.position.set(0, 0.008, -s * (d0 + d1) / 2);
      band.current.scale.set(W * 2, d1 - d0, 1);
      mats.band.color.set(color);
    }
    let inZone = -1;
    a.zones.forEach((z, i) => {
      if (Math.hypot(z.x - p.x, z.z - p.z) <= AIM.zoneR) inZone = i;
    });
    for (let i = 0; i < MAX_ZONES; i++) {
      const g = zones.current[i];
      const z = a.zones[i];
      const el = labels.current[i];
      if (!g) continue;
      g.visible = !!z;
      if (el) el.style.display = z ? '' : 'none';
      if (!z) continue;
      g.position.set(z.x, 0.012, z.z);
      const hot = i === inZone;
      g.scale.setScalar(hot ? 1.08 + Math.sin(t * 16) * 0.06 : 1);
      mats.zones[i].opacity = hot ? 1 : 0.55;
      mats.zoneFill[i].opacity = hot ? 0.3 : 0.1;
      if (el) {
        el.textContent = z.label;
        el.dataset.hot = hot ? '1' : '0';
      }
    }
    if (reticle.current) {
      reticle.current.position.set(p.x, 0.016, p.z);
      reticle.current.rotation.y = t * 1.5;
      mats.ring.color.set(inZone >= 0 ? '#fde047' : color);
    }
  });

  return (
    <group ref={root} visible={false}>
      <mesh ref={band} rotation-x={-Math.PI / 2} material={mats.band}>
        <planeGeometry args={[1, 1]} />
      </mesh>
      {Array.from({ length: MAX_ZONES }, (_, i) => (
        <group
          key={i}
          ref={(g) => {
            zones.current[i] = g;
          }}
        >
          <mesh rotation-x={-Math.PI / 2} material={mats.zones[i]}>
            <ringGeometry args={[AIM.zoneR - 0.07, AIM.zoneR, 48]} />
          </mesh>
          <mesh rotation-x={-Math.PI / 2} material={mats.zoneFill[i]}>
            <circleGeometry args={[AIM.zoneR - 0.07, 48]} />
          </mesh>
          <Html position={[0, 0.35, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
            <div
              ref={(el) => {
                labels.current[i] = el;
              }}
              className="whitespace-nowrap rounded-full bg-black/60 px-2 py-0.5 text-xs font-black text-amber-300 ring-1 ring-amber-300/60 data-[hot=1]:bg-amber-400 data-[hot=1]:text-black"
            />
          </Html>
        </group>
      ))}
      <group ref={reticle}>
        <mesh rotation-x={-Math.PI / 2} material={mats.ring}>
          <ringGeometry args={[0.34, 0.44, 40, 1, 0, Math.PI * 1.6]} />
        </mesh>
        <mesh rotation-x={-Math.PI / 2} material={mats.dot}>
          <circleGeometry args={[0.09, 20]} />
        </mesh>
      </group>
    </group>
  );
};
