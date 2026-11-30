import { useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import Scene3D, { type SceneProgress } from './Scene3D';
import { GLBModel, ProceduralSite } from './SiteModel';
import Hotspot from './Hotspot';
import type { Hotspot as HotspotT, Project } from '../types';
import { isMobile } from '../lib/utils';

/**
 * Orbits the camera around the (static) site as you scroll — the model never moves, so its baked shadows stay
 * valid and nothing shimmers. Hotspots appear at their scroll points. Frames are requested only while moving.
 */
function OrbitRig({ progress, radius, height, lookY }: { progress: SceneProgress; radius: number; height: number; lookY: number }) {
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  const angle = useRef<number | null>(null);
  useFrame((_, dt) => {
    // Same visual sweep as the previous model rotation: 0.6 rad back, then ~1.35π across the section
    const target = Math.PI / 4 + 0.6 - progress.current * Math.PI * 1.35;
    angle.current = angle.current === null ? target : THREE.MathUtils.damp(angle.current, target, 4.5, Math.min(dt, 1 / 20));
    camera.position.set(Math.sin(angle.current) * radius, height, Math.cos(angle.current) * radius);
    camera.lookAt(0, lookY, 0);
    if (Math.abs(angle.current - target) > 5e-4) invalidate();
    else angle.current = target;
  });
  return null;
}

function Hotspots({ project, progress, onSelect }: { project: Project; progress: SceneProgress; onSelect: (s: HotspotT) => void }) {
  const [shown, setShown] = useState(0);
  useFrame(() => {
    const count = project.hotspots.filter((h) => progress.current >= h.scrollPoint - 0.02).length;
    if (count !== shown) setShown(count);
  });
  return (
    <>
      {project.hotspots.map((h, i) => (
        <Hotspot key={h.id} spot={h} active={i < shown} onSelect={onSelect} />
      ))}
    </>
  );
}

export default function ProjectScene({
  project,
  progress,
  onReady,
  onSelect,
  label,
}: {
  project: Project;
  progress: SceneProgress;
  onReady: () => void;
  onSelect: (s: HotspotT) => void;
  label: string;
}) {
  const mobile = isMobile();
  const tower = project.procedural.style === 'tower';
  const floors = tower ? project.procedural.floors : 10;
  const base = project.procedural.style === 'villa' ? 24 : Math.max(36, floors * 0.95);
  const dist = base * (mobile ? 1.35 : 1);
  const lift = tower ? -floors * 0.34 * 0.12 : 0;
  const view = useMemo(() => ({ radius: dist * 0.72 * Math.SQRT2, height: dist * 0.55, lookY: tower ? floors * 0.34 * 0.28 : 1.5 }), [dist, tower, floors]);
  return (
    <Scene3D
      className="absolute inset-0"
      onReady={onReady}
      progress={progress}
      label={label}
      camera={{ position: [dist * 0.72, dist * 0.55, dist * 0.72], fov: mobile ? 40 : 30 }}
    >
      <OrbitRig progress={progress} radius={view.radius} height={view.height} lookY={view.lookY} />
      <group position={[0, lift, 0]}>
        {project.model3D ? <GLBModel url={project.model3D} /> : <ProceduralSite model={project.procedural} lite={mobile} />}
        <Hotspots project={project} progress={progress} onSelect={onSelect} />
      </group>
    </Scene3D>
  );
}
