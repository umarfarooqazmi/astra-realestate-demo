import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr } from '@react-three/drei';
import * as THREE from 'three';
import { site } from '../config/site.config';
import { isMobile } from '../lib/utils';

/**
 * Canvas wrapper: caps DPR, renders only while on screen, warm daylight rig,
 * light scene on mobile (no shadows), and reports when the first frame is ready.
 */
export default function Scene3D({
  children,
  onReady,
  camera = { position: [22, 26, 30] as [number, number, number], fov: 32 },
  className = '',
  label,
}: {
  children: ReactNode;
  onReady?: () => void;
  camera?: { position: [number, number, number]; fov: number };
  className?: string;
  label: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const mobile = isMobile();

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className={className} role="img" aria-label={label}>
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, mobile ? 1.5 : 1.75]}
        shadows={!mobile}
        camera={{ position: camera.position, fov: camera.fov, near: 0.5, far: 400 }}
        gl={{ antialias: !mobile, powerPreference: 'high-performance', alpha: false }}
        onCreated={({ gl, scene }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.05;
          scene.background = new THREE.Color(site.theme.colors.stone);
          scene.fog = new THREE.Fog(site.theme.colors.stone, 45, 120);
        }}
      >
        <AdaptiveDpr pixelated={false} />
        <hemisphereLight args={['#FFF4E2', '#B9AE9C', 1.1]} />
        <directionalLight
          position={[18, 30, 14]}
          intensity={2.1}
          color="#FFE9CC"
          castShadow={!mobile}
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-16}
          shadow-camera-right={16}
          shadow-camera-top={16}
          shadow-camera-bottom={-16}
          shadow-bias={-0.0004}
        />
        <directionalLight position={[-20, 12, -10]} intensity={0.35} color="#CFE0DD" />
        <Suspense fallback={null}>
          {children}
          <ReadySignal onReady={onReady} />
        </Suspense>
      </Canvas>
    </div>
  );
}

function ReadySignal({ onReady }: { onReady?: () => void }) {
  useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => onReady?.()));
    return () => cancelAnimationFrame(id);
  }, [onReady]);
  return null;
}
