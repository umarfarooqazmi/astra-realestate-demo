import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { site } from '../config/site.config';
import { isMobile } from '../lib/utils';

/**
 * Scroll progress shared between the DOM (ScrollTrigger) and the canvas. The canvas renders on demand,
 * so whoever changes `current` calls `invalidate()` to request a frame.
 */
export interface SceneProgress {
  current: number;
  invalidate?: () => void;
}

/**
 * Canvas wrapper tuned for smooth, flicker-free scroll scenes on phones and desktops:
 * - renders on demand only (no frames while nothing moves) and never while off-screen
 * - fixed device-pixel-ratio cap (no adaptive resolution popping), antialiasing on every device
 * - shadows are rendered once (the scenes are static; cameras move around them), soft-biased to avoid acne
 * - lighter settings on mobile (lower DPR, no shadows)
 */
export default function Scene3D({
  children,
  onReady,
  progress,
  camera = { position: [22, 26, 30] as [number, number, number], fov: 32 },
  className = '',
  label,
}: {
  children: ReactNode;
  onReady?: () => void;
  progress: SceneProgress;
  camera?: { position: [number, number, number]; fov: number };
  className?: string;
  label: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [mobile] = useState(isMobile);
  const dpr = Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, mobile ? 1.5 : 1.75);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '150px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className} role="img" aria-label={label}>
      <Canvas
        frameloop={visible ? 'demand' : 'never'}
        dpr={dpr}
        shadows={!mobile}
        camera={{ position: camera.position, fov: camera.fov, near: 0.8, far: 300 }}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: false, stencil: false }}
        onCreated={({ gl, scene }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          gl.shadowMap.autoUpdate = false;
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
          scene.background = new THREE.Color(site.theme.colors.stone);
          scene.fog = new THREE.Fog(site.theme.colors.stone, 45, 120);
        }}
      >
        <hemisphereLight args={['#FFF4E2', '#B9AE9C', 1.1]} />
        <directionalLight
          position={[18, 30, 14]}
          intensity={2.1}
          color="#FFE9CC"
          castShadow={!mobile}
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-16}
          shadow-camera-right={16}
          shadow-camera-top={16}
          shadow-camera-bottom={-16}
          shadow-bias={-0.0002}
          shadow-normalBias={0.04}
        />
        <directionalLight position={[-20, 12, -10]} intensity={0.35} color="#CFE0DD" />
        <Suspense fallback={null}>
          {children}
          <Ready onReady={onReady} progress={progress} />
        </Suspense>
      </Canvas>
    </div>
  );
}

/** Wires `progress.invalidate`, bakes shadows once the scene has mounted, then signals readiness.
 *  onReady is read through a ref so a new callback identity never re-bakes shadows. */
function Ready({ onReady, progress }: { onReady?: () => void; progress: SceneProgress }) {
  const { gl, invalidate, scene, camera } = useThree();
  const ready = useRef(onReady);
  ready.current = onReady;
  useEffect(() => {
    progress.invalidate = invalidate;
    // Compile every material up front (everything is still visible here) so later stages never stutter
    gl.compile(scene, camera);
    gl.shadowMap.needsUpdate = true;
    invalidate();
    let id = requestAnimationFrame(() => {
      gl.shadowMap.needsUpdate = true;
      invalidate();
      id = requestAnimationFrame(() => ready.current?.());
    });
    return () => {
      cancelAnimationFrame(id);
      progress.invalidate = undefined;
    };
  }, [gl, invalidate, progress, scene, camera]);
  return null;
}
