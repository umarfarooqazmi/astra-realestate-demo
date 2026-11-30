import { useFrame, useThree } from '@react-three/fiber';
import { useMemo } from 'react';
import * as THREE from 'three';
import type { SceneProgress } from './Scene3D';

export interface CameraKey {
  at: number; // 0–1 scroll progress
  pos: [number, number, number];
  look: [number, number, number];
}

/** Smootherstep: zero velocity and acceleration at each keyframe, so stages blend without visible kinks. */
const ease = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/**
 * Interpolates the camera between keyframes from scroll progress (0–1), with frame-rate-independent damping.
 * Requests new frames only until the camera has settled (the canvas renders on demand).
 */
export default function ScrollCameraRig({ progress, keys, damping = 5, onCut }: { progress: SceneProgress; keys: CameraKey[]; damping?: number; onCut?: (inside: boolean) => void }) {
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  const tmp = useMemo(
    () => ({ pos: new THREE.Vector3(), look: new THREE.Vector3(), curLook: new THREE.Vector3(...keys[0].look), a: new THREE.Vector3(), b: new THREE.Vector3(), first: true, inside: null as boolean | null }),
    [keys],
  );

  useFrame((_, dt) => {
    const p = THREE.MathUtils.clamp(progress.current, 0, 1);
    let i = 0;
    while (i < keys.length - 2 && p > keys[i + 1].at) i++;
    const k0 = keys[i];
    const k1 = keys[i + 1];
    const t = ease(THREE.MathUtils.clamp((p - k0.at) / Math.max(1e-4, k1.at - k0.at), 0, 1));
    tmp.pos.lerpVectors(tmp.a.set(...k0.pos), tmp.b.set(...k1.pos), t);
    tmp.look.lerpVectors(tmp.a.set(...k0.look), tmp.b.set(...k1.look), t);
    // Snap across the cut into the interior (or on the first frame) instead of flying through walls
    const snap = tmp.first || camera.position.distanceTo(tmp.pos) > 25;
    tmp.first = false;
    const f = snap ? 1 : 1 - Math.exp(-damping * Math.min(dt, 1 / 20));
    camera.position.lerp(tmp.pos, f);
    tmp.curLook.lerp(tmp.look, f);
    camera.lookAt(tmp.curLook);
    const inside = camera.position.distanceTo(tmp.pos) < 25 && tmp.pos.x > 40;
    if (inside !== tmp.inside) {
      tmp.inside = inside;
      onCut?.(inside);
    }
    // Keep rendering until within ~5 mm of the target, then snap and stop (no frames while idle)
    if (camera.position.distanceToSquared(tmp.pos) > 2.5e-5 || tmp.curLook.distanceToSquared(tmp.look) > 2.5e-5) invalidate();
    else if (!camera.position.equals(tmp.pos)) {
      camera.position.copy(tmp.pos);
      tmp.curLook.copy(tmp.look);
      camera.lookAt(tmp.curLook);
    }
  });
  return null;
}
