import { useMemo } from 'react';
import { AnimationMixer, Mesh, Vector3 } from 'three';
import type { AnimationAction, Object3D } from 'three';
import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';

/**
 * APP「匹克球硬邦幫」的球員模型。面向 +Z，右手持拍（右手在 -X 那一側），腳底在 y=0。
 * 檔案由 scripts/3d-assets/ 產生。
 */
export type Who = 'man' | 'woman';

export interface Layer {
  clip: string;
  time: number;
  w: number;
}

export interface Athlete {
  scene: Object3D;
  /** 擺到指定的姿勢（可以混合好幾個動作） */
  pose: (layers: Layer[]) => void;
  bone: (name: string, out: Vector3) => Vector3;
  /** 拍面中心 */
  sweet: (out: Vector3) => Vector3;
  duration: (clip: string) => number;
  /** 動作檔裡擊球的那一刻（秒） */
  hit: (clip: string) => number;
}

export const useGltf = (url: string) =>
  useLoader(GLTFLoader, url, (l) => {
    (l as GLTFLoader).setMeshoptDecoder(MeshoptDecoder);
  });

export const useAthlete = (who: Who): Athlete => {
  const gltf = useGltf(`/3d/${who}.glb`);
  return useMemo(() => {
    const scene = clone(gltf.scene);
    scene.traverse((o) => {
      if (!(o as Mesh).isMesh) return;
      o.castShadow = true;
      o.receiveShadow = true;
      o.frustumCulled = false;
    });
    const mixer = new AnimationMixer(scene);
    const actions = new Map<string, AnimationAction>();
    const hits = new Map<string, number>();
    const json = gltf.parser.json as { animations?: { name: string; extras?: { hit?: number } }[] };
    json.animations?.forEach((a) => hits.set(a.name, a.extras?.hit ?? 0));
    gltf.animations.forEach((c) => {
      const a = mixer.clipAction(c);
      a.play();
      a.setEffectiveWeight(0);
      actions.set(c.name, a);
    });
    const find = new Map<string, Object3D>();
    scene.traverse((o) => find.set(o.name, o));
    const paddle = find.get('paddle');
    return {
      scene,
      pose: (layers) => {
        actions.forEach((a) => a.setEffectiveWeight(0));
        layers.forEach((l) => {
          const a = actions.get(l.clip);
          if (!a) return;
          a.time = Math.min(Math.max(l.time, 0), a.getClip().duration);
          a.setEffectiveWeight(l.w);
        });
        mixer.update(0);
        scene.updateMatrixWorld(true);
      },
      bone: (name, out) => find.get(name)?.getWorldPosition(out) ?? out,
      sweet: (out) => (paddle ? paddle.localToWorld(out.set(0, 0.25, 0)) : out),
      duration: (c) => actions.get(c)?.getClip().duration ?? 0,
      hit: (c) => hits.get(c) ?? 0,
    };
  }, [gltf]);
};
