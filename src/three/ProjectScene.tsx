import { useRef, useState, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import Scene3D from './Scene3D';
import { GLBModel, ProceduralSite } from './SiteModel';
import Hotspot from './Hotspot';
import type { Hotspot as HotspotT, Project } from '../types';
import { isMobile } from '../lib/utils';

/** Rotates the site with scroll and reveals hotspots at their scroll points. */
function RotatingSite({ project, progress, onSelect }: { project: Project; progress: MutableRefObject<number>; onSelect: (s: HotspotT) => void }) {
  const group = useRef<THREE.Group>(null);
  const [shown, setShown] = useState(0);
  const mobile = isMobile();

  useFrame((_, dt) => {
    const p = progress.current;
    const target = -0.6 + p * Math.PI * 1.35;
    if (group.current) group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, target, 4, dt);
    const count = project.hotspots.filter((h) => p >= h.scrollPoint - 0.02).length;
    if (count !== shown) setShown(count);
  });

  const tall = project.procedural.style === 'tower' ? project.procedural.floors * 0.34 : 4;
  return (
    <group ref={group} position={[0, project.procedural.style === 'tower' ? -tall * 0.12 : 0, 0]}>
      {project.model3D ? <GLBModel url={project.model3D} /> : <ProceduralSite model={project.procedural} lite={mobile} />}
      {project.hotspots.map((h, i) => (
        <Hotspot key={h.id} spot={h} active={i < shown} onSelect={onSelect} />
      ))}
    </group>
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
  progress: MutableRefObject<number>;
  onReady: () => void;
  onSelect: (s: HotspotT) => void;
  label: string;
}) {
  const mobile = isMobile();
  const floors = project.procedural.style === 'tower' ? project.procedural.floors : 10;
  const base = project.procedural.style === 'villa' ? 24 : Math.max(36, floors * 0.95);
  const dist = base * (mobile ? 1.35 : 1);
  return (
    <Scene3D
      className="absolute inset-0"
      onReady={onReady}
      label={label}
      camera={{ position: [dist * 0.72, dist * 0.55, dist * 0.72], fov: mobile ? 40 : 30 }}
    >
      <CameraLook y={project.procedural.style === 'tower' ? floors * 0.34 * 0.28 : 1.5} />
      <RotatingSite project={project} progress={progress} onSelect={onSelect} />
    </Scene3D>
  );
}

function CameraLook({ y }: { y: number }) {
  useFrame(({ camera }) => camera.lookAt(0, y, 0));
  return null;
}
