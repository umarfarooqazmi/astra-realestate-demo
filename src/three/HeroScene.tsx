import { useRef } from 'react';
import type * as THREE from 'three';
import Scene3D, { type SceneProgress } from './Scene3D';
import ScrollCameraRig, { type CameraKey } from './ScrollCameraRig';
import { INTERIOR_ORIGIN, InteriorSet, ProceduralSite } from './SiteModel';
import { isMobile } from '../lib/utils';

const I = INTERIOR_ORIGIN;
const off = (x: number, y: number, z: number): [number, number, number] => [I.x + x, I.y + y, I.z + z];

/** Camera path: aerial → orbit facade → approach a floor → (cut) → interior dolly toward the view. */
export const HERO_CUT = 0.73;
const desktopKeys: CameraKey[] = [
  { at: 0, pos: [24, 30, 34], look: [-6, 5, 3] },
  { at: 0.24, pos: [17, 13, 21], look: [-4.5, 6.5, 0] },
  { at: 0.46, pos: [-18, 9, 12], look: [-1, 6, -1] },
  { at: 0.64, pos: [-6, 6.2, 4.6], look: [-3.4, 5.9, -1.5] },
  { at: 0.72, pos: [-3.7, 5.9, 1.4], look: [-3.4, 5.8, -3] },
  { at: 0.745, pos: off(4.3, 2.35, 4.6), look: off(-0.6, 0.5, -1.8) },
  { at: 1, pos: off(-0.8, 1.8, 1.4), look: off(1.6, 0.8, -5.5) },
];
// Mobile: further back so the tall tower fits a portrait frame
const mobileKeys: CameraKey[] = desktopKeys.map((k, i) => (i < 4 ? { ...k, look: i < 2 ? [0, -5, 4] : i < 4 ? [k.look[0], k.look[1] - 3, k.look[2]] : k.look, pos: [k.pos[0] * 1.35, k.pos[1] * 1.15 + 2, k.pos[2] * 1.35] } : k));
// Portrait phones: tilt the interior shots down so the furniture sits in the upper half, above the text
mobileKeys[5] = { at: 0.745, pos: off(4.4, 2.7, 4.9), look: off(0.4, -0.6, -1.6) };
mobileKeys[6] = { at: 1, pos: off(-0.4, 2.3, 2.4), look: off(1.8, -0.4, -3.6) };

/**
 * Only one of the two sets is drawn at a time: the exterior site until the camera cuts inside,
 * then the furnished interior. Halves draw calls on phones.
 */
export default function HeroScene({ progress, onReady, label }: { progress: SceneProgress; onReady: () => void; label: string }) {
  const mobile = isMobile();
  const exterior = useRef<THREE.Group>(null);
  const interior = useRef<THREE.Group>(null);
  const onCut = (inside: boolean) => {
    if (exterior.current) exterior.current.visible = !inside;
    if (interior.current) interior.current.visible = inside;
  };
  return (
    <Scene3D className="absolute inset-0" onReady={onReady} progress={progress} label={label} camera={{ position: [24, 30, 34], fov: mobile ? 42 : 32 }}>
      <group ref={exterior}>
        <ProceduralSite model={{ towers: 2, floors: 28, style: 'tower', clubhouse: true, pool: true }} lite={mobile} />
      </group>
      <group ref={interior}>
        <InteriorSet />
      </group>
      {/* Interior lights live outside the toggled group so the light count never changes (no shader recompiles at the cut) */}
      <pointLight position={off(0, 2.6, 0.5)} intensity={6} distance={9} color="#F3D3A1" />
      <pointLight position={off(2.8, 2.2, -2.6)} intensity={3} distance={5} color="#F6D9A8" />
      <ScrollCameraRig progress={progress} keys={mobile ? mobileKeys : desktopKeys} onCut={onCut} />
    </Scene3D>
  );
}
