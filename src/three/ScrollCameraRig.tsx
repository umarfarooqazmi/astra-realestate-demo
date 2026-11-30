import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, type MutableRefObject } from 'react';
import * as THREE from 'three';

export interface CameraKey {
  at: number; // 0–1 scroll progress
  pos: [number, number, number];
  look: [number, number, number];
}

const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * Interpolates the camera between keyframes from a scroll progress ref (0–1).
 * Damped, so it glides even when scroll input is coarse. Never captures the scroll itself.
 */
export default function ScrollCameraRig({ progress, keys, damping = 4 }: { progress: MutableRefObject<number>; keys: CameraKey[]; damping?: number }) {
  const camera = useThree((s) => s.camera);
  const tmp = useMemo(() => ({ pos: new THREE.Vector3(), look: new THREE.Vector3(), curLook: new THREE.Vector3(...keys[0].look), a: new THREE.Vector3(), b: new THREE.Vector3() }), [keys]);

  useFrame((_, dt) => {
    const p = THREE.MathUtils.clamp(progress.current, 0, 1);
    let i = 0;
    while (i < keys.length - 2 && p > keys[i + 1].at) i++;
    const k0 = keys[i];
    const k1 = keys[i + 1];
    const t = ease(THREE.MathUtils.clamp((p - k0.at) / Math.max(1e-4, k1.at - k0.at), 0, 1));
    tmp.pos.lerpVectors(tmp.a.set(...k0.pos), tmp.b.set(...k1.pos), t);
    tmp.look.lerpVectors(tmp.a.set(...k0.look), tmp.b.set(...k1.look), t);
    // Snap across large jumps (e.g. the cut into the interior) instead of flying through walls
    const snap = camera.position.distanceTo(tmp.pos) > 25;
    const f = snap ? 1 : 1 - Math.exp(-damping * Math.min(dt, 0.1));
    camera.position.lerp(tmp.pos, f);
    tmp.curLook.lerp(tmp.look, f);
    camera.lookAt(tmp.curLook);
  });
  return null;
}
