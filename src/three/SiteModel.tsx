import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import type { ProceduralModel } from '../types';
import { site } from '../config/site.config';

/**
 * Procedural low-poly architecture in the brand palette (no people, no figures).
 * Layout is deterministic so hotspot positions in src/data/projects.ts line up:
 *  - towers at x = ±3.4 (2 towers) or 0 (1 tower), z = -1.5, footprint 4 × 4
 *  - clubhouse at (-5.5, 0, 5), pool at (3.2, 0, 5.2), entry at (0, 0, 9.5), podium behind at z ≈ -5
 */

const C = site.theme.colors;
export const FLOOR_H = 0.34;

export function useMaterials() {
  return useMemo(
    () => ({
      ground: new THREE.MeshStandardMaterial({ color: '#E3DCCF', roughness: 1 }),
      plate: new THREE.MeshStandardMaterial({ color: '#EAE4DA', roughness: 0.95 }),
      stone: new THREE.MeshStandardMaterial({ color: '#D8CFC0', roughness: 0.85 }),
      concrete: new THREE.MeshStandardMaterial({ color: '#C9C1B4', roughness: 0.9 }),
      slab: new THREE.MeshStandardMaterial({ color: '#F1ECE4', roughness: 0.7 }),
      glass: new THREE.MeshStandardMaterial({ color: '#6F8A86', roughness: 0.12, metalness: 0.55, envMapIntensity: 1 }),
      glassLit: new THREE.MeshStandardMaterial({ color: '#8C9B92', roughness: 0.2, metalness: 0.35, emissive: new THREE.Color('#F0C98A'), emissiveIntensity: 0.06 }),
      teal: new THREE.MeshStandardMaterial({ color: C.teal, roughness: 0.6 }),
      brass: new THREE.MeshStandardMaterial({ color: C.brass, roughness: 0.35, metalness: 0.7 }),
      terra: new THREE.MeshStandardMaterial({ color: C.terra, roughness: 0.8 }),
      lawn: new THREE.MeshStandardMaterial({ color: '#97A483', roughness: 1 }),
      lawnDark: new THREE.MeshStandardMaterial({ color: '#86957A', roughness: 1 }),
      foliage: new THREE.MeshStandardMaterial({ color: '#6E8366', roughness: 0.95, flatShading: true }),
      trunk: new THREE.MeshStandardMaterial({ color: '#7A6A58', roughness: 1 }),
      water: new THREE.MeshStandardMaterial({ color: '#7FB0AA', roughness: 0.08, metalness: 0.3 }),
      road: new THREE.MeshStandardMaterial({ color: '#B9B1A4', roughness: 1 }),
      wood: new THREE.MeshStandardMaterial({ color: '#A88462', roughness: 0.7 }),
    }),
    [],
  );
}
type Mats = ReturnType<typeof useMaterials>;

/** Instanced boxes from a list of [x,y,z,sx,sy,sz] */
function Boxes({ items, material, castShadow = true }: { items: number[][]; material: THREE.Material; castShadow?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    items.forEach(([x, y, z, sx, sy, sz], i) => {
      m.compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(), new THREE.Vector3(sx, sy, sz));
      ref.current!.setMatrixAt(i, m);
    });
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [items]);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, items.length]} material={material} castShadow={castShadow} receiveShadow>
      <boxGeometry />
    </instancedMesh>
  );
}

function Tower({ x, z, floors, w = 4, d = 4, mats, lite }: { x: number; z: number; floors: number; w?: number; d?: number; mats: Mats; lite?: boolean }) {
  const H = floors * FLOOR_H;
  const base = 1.0; // podium height
  const { slabs, fins, balconies } = useMemo(() => {
    const slabs: number[][] = [];
    const balconies: number[][] = [];
    const fins: number[][] = [];
    for (let f = 0; f <= floors; f++) {
      const y = base + f * FLOOR_H;
      slabs.push([x, y, z, w + 0.12, 0.05, d + 0.12]);
      if (f > 0 && f % 1 === 0) balconies.push([x + (f % 2 ? 0.35 : -0.35), y, z + d / 2 + 0.35, w * 0.55, 0.05, 0.7]);
    }
    const step = lite ? 1.0 : 0.5;
    for (let i = -w / 2; i <= w / 2 + 0.001; i += step) {
      fins.push([x + i, base + H / 2, z + d / 2 + 0.06, 0.08, H, 0.14]);
      fins.push([x + i, base + H / 2, z - d / 2 - 0.06, 0.08, H, 0.14]);
    }
    for (let i = -d / 2 + step; i < d / 2; i += step) {
      fins.push([x + w / 2 + 0.06, base + H / 2, z + i, 0.14, H, 0.08]);
      fins.push([x - w / 2 - 0.06, base + H / 2, z + i, 0.14, H, 0.08]);
    }
    return { slabs, fins, balconies };
  }, [x, z, floors, w, d, H, lite]);

  return (
    <group>
      <mesh position={[x, base + H / 2, z]} material={mats.glass} castShadow receiveShadow>
        <boxGeometry args={[w - 0.1, H, d - 0.1]} />
      </mesh>
      {/* stone core spine */}
      <mesh position={[x - w / 2 + 0.45, base + H / 2 + 0.25, z]} material={mats.stone} castShadow>
        <boxGeometry args={[0.9, H + 0.5, d + 0.2]} />
      </mesh>
      <Boxes items={slabs} material={mats.slab} />
      <Boxes items={balconies} material={mats.slab} />
      <Boxes items={fins} material={mats.stone} castShadow={!lite} />
      {/* crown */}
      <mesh position={[x + 0.4, base + H + 0.55, z]} material={mats.teal} castShadow>
        <boxGeometry args={[w * 0.6, 0.9, d * 0.7]} />
      </mesh>
      <mesh position={[x + 0.4, base + H + 1.02, z]} material={mats.brass}>
        <boxGeometry args={[w * 0.62, 0.04, d * 0.72]} />
      </mesh>
    </group>
  );
}

function Trees({ points, mats }: { points: [number, number, number][]; mats: Mats }) {
  const trunk = useRef<THREE.InstancedMesh>(null);
  const crown = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    points.forEach(([x, z, s], i) => {
      m.compose(new THREE.Vector3(x, 0.35 * s, z), new THREE.Quaternion(), new THREE.Vector3(s, s, s));
      trunk.current!.setMatrixAt(i, m);
      m.compose(new THREE.Vector3(x, 1.0 * s, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, i, 0)), new THREE.Vector3(s, s * 1.05, s));
      crown.current!.setMatrixAt(i, m);
    });
    trunk.current!.instanceMatrix.needsUpdate = true;
    crown.current!.instanceMatrix.needsUpdate = true;
  }, [points]);
  return (
    <group>
      <instancedMesh ref={trunk} args={[undefined, undefined, points.length]} material={mats.trunk} castShadow>
        <cylinderGeometry args={[0.05, 0.07, 0.7, 5]} />
      </instancedMesh>
      <instancedMesh ref={crown} args={[undefined, undefined, points.length]} material={mats.foliage} castShadow>
        <icosahedronGeometry args={[0.5, 0]} />
      </instancedMesh>
    </group>
  );
}

function Clubhouse({ mats }: { mats: Mats }) {
  return (
    <group position={[-5.5, 0, 5]}>
      <mesh position={[0, 0.65, 0]} material={mats.glassLit} castShadow receiveShadow>
        <boxGeometry args={[3.4, 1.3, 2.2]} />
      </mesh>
      <mesh position={[0.2, 1.36, 0.1]} material={mats.slab} castShadow>
        <boxGeometry args={[4.2, 0.12, 2.9]} />
      </mesh>
      <mesh position={[-1.5, 0.7, 0]} material={mats.stone} castShadow>
        <boxGeometry args={[0.5, 1.4, 2.3]} />
      </mesh>
    </group>
  );
}

function Pool({ mats }: { mats: Mats }) {
  return (
    <group position={[3.2, 0, 5.2]}>
      <mesh position={[0, 0.06, 0]} material={mats.wood} receiveShadow>
        <boxGeometry args={[6, 0.12, 3.2]} />
      </mesh>
      <mesh position={[0, 0.125, 0]} material={mats.water}>
        <boxGeometry args={[4.6, 0.02, 1.8]} />
      </mesh>
    </group>
  );
}

function Gate({ mats }: { mats: Mats }) {
  return (
    <group position={[0, 0, 9.5]}>
      <mesh position={[-1.6, 0.6, 0]} material={mats.stone} castShadow><boxGeometry args={[0.5, 1.2, 0.5]} /></mesh>
      <mesh position={[1.6, 0.6, 0]} material={mats.stone} castShadow><boxGeometry args={[0.5, 1.2, 0.5]} /></mesh>
      <mesh position={[0, 1.25, 0]} material={mats.teal} castShadow><boxGeometry args={[3.8, 0.14, 0.7]} /></mesh>
      <mesh position={[0, 1.33, 0.36]} material={mats.brass}><boxGeometry args={[1.6, 0.04, 0.02]} /></mesh>
      <mesh position={[0, 0.01, 2]} material={mats.road} receiveShadow><boxGeometry args={[2.8, 0.02, 4]} /></mesh>
    </group>
  );
}

/**
 * Courtyard villas. Each plot (≈3.7 × 3.4 units, facing +z) has: a two-storey house with stone feature wall,
 * cantilevered balcony with glass rail, front door + porch canopy, side windows, rooftop solar panels and
 * water tank, a plunge pool with timber deck, pergola and loungers, a driveway with a parked car, garden lawn,
 * low boundary walls, hedges, garden lamps and small trees. Repeated parts are instanced per material.
 */
type Box = [number, number, number, number, number, number];
const VILLA_SPOTS: [number, number, boolean][] = [-6, -2, 2, 6].flatMap((x, i) => [
  [x, -4.5, i % 2 === 0] as [number, number, boolean],
  [x, -0.6, i % 2 === 1] as [number, number, boolean],
]);

function villaParts(ox: number, oz: number, mirror: boolean) {
  const m = mirror ? -1 : 1;
  const at = ([x, y, z, sx, sy, sz]: Box): Box => [ox + x * m, y, oz + z, sx, sy, sz];
  const parts = {
    slab: [
      [0, 0.5, -0.2, 2.6, 1, 2.0], // ground floor
      [0.3, 1.35, -0.4, 2.0, 0.7, 1.6], // upper floor
      [0.3, 1.02, 0.6, 2.0, 0.06, 0.5], // cantilevered balcony
      [0.95, 0.98, 1.05, 0.7, 0.05, 0.5], // porch canopy
      [-0.45, 0.07, 1.6, 0.16, 0.06, 0.42], // loungers
      [-0.22, 0.07, 1.6, 0.16, 0.06, 0.42],
    ] as Box[],
    stone: [
      [-1.15, 0.78, -0.2, 0.3, 1.56, 2.1], // feature wall
      [0, 0.15, -1.7, 3.7, 0.3, 0.08], // boundary walls
      [-1.85, 0.15, 0, 0.08, 0.3, 3.4],
      [1.85, 0.15, 0, 0.08, 0.3, 3.4],
      [-0.75, 0.15, 1.7, 2.2, 0.3, 0.08],
    ] as Box[],
    glass: [
      [-0.1, 0.45, 0.81, 1.6, 0.75, 0.02], // living room glazing
      [0.3, 1.35, 0.41, 1.4, 0.45, 0.02], // bedroom glazing
      [1.31, 0.5, -0.4, 0.02, 0.5, 0.8], // side window
      [1.31, 1.35, -0.6, 0.02, 0.35, 0.6],
      [1.2, 0.26, 1.3, 0.38, 0.12, 0.42], // car cabin
    ] as Box[],
    rail: [[0.3, 1.18, 0.84, 2.0, 0.26, 0.02]] as Box[],
    teal: [
      [0.3, 1.73, -0.4, 2.1, 0.06, 1.7], // roof cap
      [0.95, 0.42, 0.81, 0.36, 0.8, 0.03], // front door
    ] as Box[],
    wood: [
      [-0.9, 0.02, 1.3, 1.5, 0.03, 0.9], // pool deck
      [-1.4, 0.45, 1.68, 0.05, 0.9, 0.05], // pergola posts
      [-0.45, 0.45, 1.68, 0.05, 0.9, 0.05],
      ...Array.from({ length: 6 }, (_, i) => [-1.4 + i * 0.19, 0.92, 1.35, 0.05, 0.05, 0.75] as Box), // pergola slats
    ] as Box[],
    water: [[-1.0, 0.045, 1.15, 0.85, 0.03, 0.45]] as Box[],
    lawn: [[0, 0.006, 0, 3.7, 0.01, 3.4]] as Box[],
    road: [[1.2, 0.015, 1.35, 0.8, 0.02, 0.9]] as Box[],
    car: [[1.2, 0.13, 1.35, 0.46, 0.16, 0.82]] as Box[],
    solar: [
      [0.0, 1.8, -0.7, 0.75, 0.03, 0.55],
      [0.8, 1.8, -0.7, 0.75, 0.03, 0.55],
    ] as Box[],
    concrete: [[0.95, 1.88, -0.05, 0.3, 0.22, 0.3]] as Box[], // water tank
    brass: [
      [-1.75, 0.18, 1.55, 0.04, 0.36, 0.04], // garden lamps
      [1.7, 0.18, 0.9, 0.04, 0.36, 0.04],
      [-1.7, 0.18, -1.55, 0.04, 0.36, 0.04],
    ] as Box[],
    hedge: Array.from({ length: 7 }, (_, i) => [-1.7 + i * 0.3, 0.16, 1.55, 0.26, 0.26, 0.2] as Box),
  };
  const out = {} as Record<keyof typeof parts, Box[]>;
  (Object.keys(parts) as (keyof typeof parts)[]).forEach((k) => (out[k] = parts[k].map(at)));
  const trees: [number, number, number][] = [
    [ox + 1.5 * m, oz - 1.35, 0.5],
    [ox - 1.5 * m, oz - 1.3, 0.42],
    [ox + 1.6 * m, oz + 0.3, 0.38],
  ];
  return { parts: out, trees };
}

function Villas({ mats }: { mats: Mats }) {
  const extra = useMemo(
    () => ({
      rail: new THREE.MeshStandardMaterial({ color: '#D6E2DE', transparent: true, opacity: 0.35, roughness: 0.05 }),
      solar: new THREE.MeshStandardMaterial({ color: '#27323A', roughness: 0.3, metalness: 0.6 }),
      car: new THREE.MeshStandardMaterial({ color: '#8E9A97', roughness: 0.35, metalness: 0.5 }),
    }),
    [],
  );
  const { parts, trees } = useMemo(() => {
    const all = VILLA_SPOTS.map(([x, z, mirror]) => villaParts(x, z, mirror));
    const merged = {} as Record<string, Box[]>;
    all.forEach(({ parts }) => Object.entries(parts).forEach(([k, v]) => (merged[k] = [...(merged[k] ?? []), ...v])));
    return { parts: merged, trees: all.flatMap((a) => a.trees) };
  }, []);
  const mat: Record<string, THREE.Material> = {
    slab: mats.slab, stone: mats.stone, glass: mats.glass, rail: extra.rail, teal: mats.teal, wood: mats.wood,
    water: mats.water, lawn: mats.lawn, road: mats.road, car: extra.car, solar: extra.solar, concrete: mats.concrete,
    brass: mats.brass, hedge: mats.foliage,
  };
  const noShadow = new Set(['lawn', 'road', 'water', 'rail', 'glass', 'solar', 'brass']);
  return (
    <group>
      {/* internal road between the two rows of villas */}
      <mesh position={[0, 0.012, -2.55]} material={mats.road} receiveShadow><boxGeometry args={[18, 0.02, 0.5]} /></mesh>
      {Object.entries(parts).map(([k, items]) => (
        <Boxes key={k} items={items} material={mat[k]} castShadow={!noShadow.has(k)} />
      ))}
      <Trees points={trees} mats={mats} />
    </group>
  );
}

function Office({ mats, floors, lite }: { mats: Mats; floors: number; lite?: boolean }) {
  const H = floors * FLOOR_H * 1.15;
  const bands = useMemo(() => Array.from({ length: floors + 1 }, (_, f) => [0, 1.4 + f * FLOOR_H * 1.15, -1.5, 7.3, 0.08, 4.3]), [floors]);
  const fins = useMemo(() => (lite ? [] : Array.from({ length: 15 }, (_, i) => [-3.5 + i * 0.5, 1.4 + H / 2, 0.72, 0.06, H, 0.22])), [H, lite]);
  return (
    <group>
      <mesh position={[0, 0.7, 0]} material={mats.glassLit} castShadow receiveShadow><boxGeometry args={[9, 1.4, 6.4]} /></mesh>
      <mesh position={[0, 1.42, 0.3]} material={mats.slab}><boxGeometry args={[9.6, 0.1, 7]} /></mesh>
      <mesh position={[0, 1.4 + H / 2, -1.5]} material={mats.glass} castShadow><boxGeometry args={[7, H, 4]} /></mesh>
      <Boxes items={bands} material={mats.slab} />
      <Boxes items={fins} material={mats.brass} castShadow={false} />
      <mesh position={[0, 1.4 + H + 0.3, -1.5]} material={mats.teal}><boxGeometry args={[5, 0.6, 3]} /></mesh>
    </group>
  );
}

function Plots({ mats }: { mats: Mats }) {
  const plots: number[][] = [];
  const posts: number[][] = [];
  for (let gx = -8; gx <= 8; gx += 2.2) {
    for (const gz of [-6.5, -4.2, 3.6]) {
      if (Math.abs(gx) < 2 && gz > 0) continue;
      plots.push([gx, 0.03, gz, 2, 0.06, 2.1]);
      posts.push([gx - 0.95, 0.15, gz - 1, 0.06, 0.3, 0.06]);
    }
  }
  const odd = plots.filter((_, i) => i % 2);
  const even = plots.filter((_, i) => !(i % 2));
  return (
    <group>
      <Boxes items={even} material={mats.lawn} castShadow={false} />
      <Boxes items={odd} material={mats.lawnDark} castShadow={false} />
      <Boxes items={posts} material={mats.brass} castShadow={false} />
      <mesh position={[0, 0.015, -1.5]} material={mats.road} receiveShadow><boxGeometry args={[20, 0.03, 1.4]} /></mesh>
      <mesh position={[0, 0.015, 3]} material={mats.road} receiveShadow><boxGeometry args={[1.4, 0.03, 12]} /></mesh>
      <mesh position={[0, 0.05, 0.6]} material={mats.lawn}><cylinderGeometry args={[1.6, 1.6, 0.1, 24]} /></mesh>
    </group>
  );
}

export function ProceduralSite({ model, lite = false }: { model: ProceduralModel; lite?: boolean }) {
  const mats = useMaterials();
  const treePts = useMemo(() => {
    const pts: [number, number, number][] = [];
    const rand = mulberry(7);
    for (let i = 0; i < (lite ? 26 : 48); i++) {
      const a = rand() * Math.PI * 2;
      const r = 9 + rand() * 2.2;
      pts.push([Math.cos(a) * r, Math.sin(a) * r, 0.8 + rand() * 0.6]);
    }
    [[-8, 2], [-7.6, 7.5], [7.8, 1.8], [7.6, 7.8], [-2.6, 7.4], [2.6, 7.6]].forEach(([x, z]) => pts.push([x, z, 1]));
    return pts;
  }, [lite]);

  const { style, towers, floors } = model;
  const towerXs = towers === 1 ? [0] : towers === 2 ? [-3.4, 3.4] : [-5.2, 0, 5.2];

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} material={mats.ground} receiveShadow>
        <circleGeometry args={[60, 48]} />
      </mesh>
      <mesh position={[0, -0.01, 0]} material={mats.plate} receiveShadow>
        <boxGeometry args={[22, 0.02, 22]} />
      </mesh>
      <mesh position={[0, 0.005, 3.2]} material={mats.lawn} receiveShadow>
        <boxGeometry args={[18, 0.01, 4]} />
      </mesh>

      {(style === 'tower' || style === 'slab') && (
        <group>
          {/* podium / parking */}
          <mesh position={[0, 0.5, -3.2]} material={mats.concrete} castShadow receiveShadow>
            <boxGeometry args={[style === 'slab' ? 18 : 13, 1, 7.4]} />
          </mesh>
          <mesh position={[0, 1.02, -3.2]} material={mats.lawnDark} receiveShadow>
            <boxGeometry args={[style === 'slab' ? 17.6 : 12.6, 0.04, 7]} />
          </mesh>
          {towerXs.map((x) => (
            <Tower key={x} x={x} z={-1.5} floors={floors} w={style === 'slab' ? 3.4 : 4} d={style === 'slab' ? 2.8 : 4} mats={mats} lite={lite} />
          ))}
        </group>
      )}
      {style === 'villa' && <Villas mats={mats} />}
      {style === 'office' && <Office mats={mats} floors={floors} lite={lite} />}
      {style === 'plots' && <Plots mats={mats} />}

      {model.clubhouse && <Clubhouse mats={mats} />}
      {model.pool && <Pool mats={mats} />}
      <Gate mats={mats} />
      <Trees points={treePts} mats={mats} />
    </group>
  );
}

/** Loads a client-supplied .glb (Draco/Meshopt compressed) in place of the procedural model. */
export function GLBModel({ url }: { url: string }) {
  const { scene } = useGLTF(url, true, true);
  const cloned = useMemo(() => {
    const s = scene.clone(true);
    s.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    return s;
  }, [scene]);
  return <primitive object={cloned} />;
}

/** Hero interior set — a furnished living room (no figures, no art), placed away from the site. */
export const INTERIOR_ORIGIN = new THREE.Vector3(80, 0, 0);
export function InteriorSet() {
  const mats = useMaterials();
  const skyline = useMemo(() => {
    const r = mulberry(3);
    return Array.from({ length: 40 }, (_, i) => [-60 + i * 3.1 + r() * 2, 0, -45 - r() * 40, 2 + r() * 2, 8 + r() * 10, 2 + r() * 2]);
  }, []);
  return (
    <group position={INTERIOR_ORIGIN.toArray()}>
      {/* floor, ceiling, walls */}
      <mesh position={[0, -0.05, 0]} receiveShadow><boxGeometry args={[10, 0.1, 10]} /><meshStandardMaterial color="#CDB595" roughness={0.6} /></mesh>
      <mesh position={[0, 3.05, 0]} material={mats.slab}><boxGeometry args={[10, 0.1, 10]} /></mesh>
      <mesh position={[-5, 1.5, 0]} material={mats.slab} receiveShadow><boxGeometry args={[0.1, 3, 10]} /></mesh>
      <mesh position={[5, 1.5, 0]} material={mats.stone} receiveShadow><boxGeometry args={[0.1, 3, 10]} /></mesh>
      <mesh position={[0, 1.5, 5]} material={mats.slab}><boxGeometry args={[10, 3, 0.1]} /></mesh>
      {/* window wall frame (open glazing) */}
      {[-4.95, -1.65, 1.65, 4.95].map((x) => (
        <mesh key={x} position={[x, 1.5, -5]} material={mats.teal}><boxGeometry args={[0.08, 3, 0.12]} /></mesh>
      ))}
      <mesh position={[0, 0.05, -5]} material={mats.teal}><boxGeometry args={[10, 0.1, 0.14]} /></mesh>
      {/* balcony */}
      <mesh position={[0, -0.05, -6.4]} material={mats.slab} receiveShadow><boxGeometry args={[10, 0.1, 2.8]} /></mesh>
      <mesh position={[0, 0.55, -7.75]}><boxGeometry args={[10, 1.1, 0.04]} /><meshStandardMaterial color="#D6E2DE" transparent opacity={0.28} roughness={0.05} /></mesh>
      <mesh position={[0, 1.1, -7.75]} material={mats.brass}><boxGeometry args={[10, 0.05, 0.08]} /></mesh>
      <RoomFurniture mats={mats} />
      {/* distant skyline */}
      <mesh position={[0, -24, -60]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[400, 200]} /><meshStandardMaterial color="#D9D2C5" roughness={1} /></mesh>
      <Boxes items={skyline.map(([x, , z, w, h, d]) => [x, h / 2 - 24, z, w, h, d])} material={mats.stone} castShadow={false} />
      {/* ceiling cove */}
      <mesh position={[0, 2.95, 4.2]} material={mats.brass}><boxGeometry args={[8, 0.04, 0.1]} /></mesh>
      <pointLight position={[0, 2.6, 0.5]} intensity={6} distance={9} color="#F3D3A1" />
      <pointLight position={[2.8, 2.2, -2.6]} intensity={3} distance={5} color="#F6D9A8" />
    </group>
  );
}

/**
 * Furnishing for the hero living room: lounge (sofa, cushions, armchairs, coffee table with books, side tables,
 * lamps, rug), media wall with timber slats and shelving, dining table with six chairs and pendants, kitchen
 * island with stools and tall cabinetry, sheer curtains, downlights, potted plants and a furnished balcony.
 * Deliberately no artwork, figures or decorative statues.
 */
function RoomFurniture({ mats }: { mats: Mats }) {
  const m = useMemo(
    () => ({
      fabric: new THREE.MeshStandardMaterial({ color: '#E2D9CB', roughness: 0.95 }),
      fabricDark: new THREE.MeshStandardMaterial({ color: '#5E6662', roughness: 0.9 }),
      rug: new THREE.MeshStandardMaterial({ color: '#B9AD98', roughness: 1 }),
      sheer: new THREE.MeshStandardMaterial({ color: '#F4EFE6', transparent: true, opacity: 0.55, roughness: 1, side: THREE.DoubleSide }),
      light: new THREE.MeshStandardMaterial({ color: '#FFF4DC', emissive: new THREE.Color('#FFE3B0'), emissiveIntensity: 1.2 }),
      pot: new THREE.MeshStandardMaterial({ color: '#D9CFC0', roughness: 0.8 }),
      ceramic: new THREE.MeshStandardMaterial({ color: '#EFE9DF', roughness: 0.4 }),
      marble: new THREE.MeshStandardMaterial({ color: '#EEEAE3', roughness: 0.25 }),
    }),
    [],
  );

  // Repeated parts, instanced per material
  const parts = useMemo(() => {
    const B = (x: number, y: number, z: number, sx: number, sy: number, sz: number): Box => [x, y, z, sx, sy, sz];
    const diningChairs: Box[] = [];
    const chairBacks: Box[] = [];
    [-0.65, 0, 0.65].forEach((dx) => {
      [-0.75, 0.75].forEach((dz) => {
        diningChairs.push(B(2.8 + dx, 0.45, -2.6 + dz, 0.42, 0.06, 0.42));
        chairBacks.push(B(2.8 + dx, 0.72, -2.6 + dz * 1.27, 0.42, 0.5, 0.05));
      });
    });
    const slats: Box[] = Array.from({ length: 22 }, (_, i) => B(-4.9, 1.5, -3.15 + i * 0.15, 0.05, 2.9, 0.08));
    const stools: Box[] = [3.0, 3.6, 4.2].map((z) => B(2.55, 0.62, z - 0.3, 0.36, 0.06, 0.36));
    const stoolLegs: Box[] = [3.0, 3.6, 4.2].map((z) => B(2.55, 0.3, z - 0.3, 0.05, 0.6, 0.05));
    const downlights: Box[] = [];
    for (let x = -3; x <= 3; x += 2) for (let z = -3; z <= 3; z += 2) downlights.push(B(x, 2.99, z, 0.22, 0.02, 0.22));
    const books: Box[] = [B(-0.15, 0.43, 0.05, 0.32, 0.05, 0.24), B(-0.12, 0.48, 0.07, 0.28, 0.04, 0.2), B(-4.72, 0.66, 0.4, 0.22, 0.24, 0.5), B(-4.72, 1.36, 1.6, 0.22, 0.26, 0.6)];
    const cushions: Box[] = [B(-1.1, 0.62, 2.1, 0.45, 0.35, 0.14), B(1.1, 0.62, 2.1, 0.45, 0.35, 0.14), B(-0.4, 0.6, 2.12, 0.4, 0.3, 0.12)];
    return { diningChairs, chairBacks, slats, stools, stoolLegs, downlights, books, cushions };
  }, []);

  const plants: [number, number, number][] = [[-4.3, -4.3, 0.55], [4.3, -4.2, 0.6], [-2.9, 2.2, 0.4], [-4.4, -7.1, 0.35], [4.4, -7.1, 0.35]];

  return (
    <group>
      {/* Lounge */}
      <mesh position={[0, 0.006, 0.6]} material={m.rug} receiveShadow><boxGeometry args={[4.6, 0.012, 3.4]} /></mesh>
      <group position={[0, 0, 1.9]}>
        <mesh position={[0, 0.22, 0]} material={m.fabric} castShadow><boxGeometry args={[3.2, 0.44, 1]} /></mesh>
        <mesh position={[0, 0.62, 0.4]} material={m.fabric} castShadow><boxGeometry args={[3.2, 0.62, 0.22]} /></mesh>
        <mesh position={[-1.55, 0.4, 0]} material={m.fabric} castShadow><boxGeometry args={[0.18, 0.4, 1]} /></mesh>
        <mesh position={[1.55, 0.4, 0]} material={m.fabric} castShadow><boxGeometry args={[0.18, 0.4, 1]} /></mesh>
      </group>
      <Boxes items={parts.cushions} material={mats.terra} />
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 2.05, 0, -0.1]} rotation={[0, s * -0.6, 0]}>
          <mesh position={[0, 0.22, 0]} material={m.fabricDark} castShadow><boxGeometry args={[0.85, 0.44, 0.85]} /></mesh>
          <mesh position={[0, 0.55, 0.36]} material={m.fabricDark} castShadow><boxGeometry args={[0.85, 0.5, 0.14]} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.2, 0.2]} material={mats.wood} castShadow><cylinderGeometry args={[0.7, 0.7, 0.4, 32]} /></mesh>
      <mesh position={[0.3, 0.47, 0.35]} material={m.ceramic} castShadow><cylinderGeometry args={[0.16, 0.1, 0.12, 20]} /></mesh>
      <Boxes items={parts.books} material={mats.teal} />
      {[-1.95, 1.95].map((x) => (
        <group key={x} position={[x, 0, 2.0]}>
          <mesh position={[0, 0.25, 0]} material={mats.wood} castShadow><cylinderGeometry args={[0.22, 0.22, 0.5, 20]} /></mesh>
          <mesh position={[0, 0.62, 0]} material={mats.brass}><cylinderGeometry args={[0.03, 0.06, 0.25, 12]} /></mesh>
          <mesh position={[0, 0.85, 0]} material={m.light}><cylinderGeometry args={[0.13, 0.17, 0.2, 20]} /></mesh>
        </group>
      ))}
      {/* floor lamp */}
      <mesh position={[-2.7, 0.02, 1.0]} material={mats.brass}><cylinderGeometry args={[0.18, 0.18, 0.04, 20]} /></mesh>
      <mesh position={[-2.7, 0.8, 1.0]} material={mats.brass}><cylinderGeometry args={[0.02, 0.02, 1.6, 8]} /></mesh>
      <mesh position={[-2.7, 1.65, 1.0]} material={m.light}><cylinderGeometry args={[0.18, 0.24, 0.3, 20]} /></mesh>

      {/* Media wall: timber slats, low console, open shelving with vases and books */}
      <Boxes items={parts.slats} material={mats.wood} castShadow={false} />
      <mesh position={[-4.7, 0.25, -1.4]} material={mats.teal} castShadow><boxGeometry args={[0.45, 0.5, 2.6]} /></mesh>
      <group position={[-4.72, 0, 1.0]}>
        {[0.52, 1.22, 1.92].map((y) => (
          <mesh key={y} position={[0, y, 0]} material={mats.wood}><boxGeometry args={[0.4, 0.05, 2.2]} /></mesh>
        ))}
        <mesh position={[0, 0.7, -0.6]} material={m.ceramic}><cylinderGeometry args={[0.1, 0.08, 0.3, 16]} /></mesh>
        <mesh position={[0, 1.38, 0.4]} material={mats.terra}><sphereGeometry args={[0.12, 16, 12]} /></mesh>
        <mesh position={[0, 2.1, -0.3]} material={m.ceramic}><cylinderGeometry args={[0.07, 0.12, 0.32, 16]} /></mesh>
      </group>

      {/* Dining */}
      <mesh position={[2.8, 0.74, -2.6]} material={m.marble} castShadow><boxGeometry args={[2.0, 0.05, 1.0]} /></mesh>
      <mesh position={[2.8, 0.37, -2.6]} material={mats.teal} castShadow><boxGeometry args={[0.2, 0.72, 0.7]} /></mesh>
      <Boxes items={parts.diningChairs} material={mats.wood} />
      <Boxes items={parts.chairBacks} material={mats.wood} />
      {[2.25, 3.35].map((x) => (
        <group key={x} position={[x, 0, -2.6]}>
          <mesh position={[0, 2.5, 0]} material={mats.brass}><cylinderGeometry args={[0.005, 0.005, 1, 4]} /></mesh>
          <mesh position={[0, 1.95, 0]} material={m.light}><sphereGeometry args={[0.14, 20, 14]} /></mesh>
        </group>
      ))}
      <mesh position={[2.8, 0.82, -2.6]} material={m.ceramic}><cylinderGeometry args={[0.2, 0.12, 0.1, 20]} /></mesh>

      {/* Kitchen: island with stools, tall cabinetry along the stone wall */}
      <mesh position={[3.2, 0.46, 3.3]} material={mats.wood} castShadow><boxGeometry args={[0.9, 0.92, 2.2]} /></mesh>
      <mesh position={[3.15, 0.94, 3.3]} material={m.marble}><boxGeometry args={[1.1, 0.05, 2.4]} /></mesh>
      <Boxes items={parts.stools} material={mats.teal} />
      <Boxes items={parts.stoolLegs} material={mats.brass} castShadow={false} />
      <mesh position={[4.68, 1.2, 3.0]} material={mats.slab} castShadow><boxGeometry args={[0.6, 2.4, 3.6]} /></mesh>
      <mesh position={[4.37, 1.2, 3.0]} material={mats.brass}><boxGeometry args={[0.02, 2.2, 0.02]} /></mesh>

      {/* Sheer curtains at the window edges, downlights */}
      {[-4.55, 4.55].map((x) => (
        <mesh key={x} position={[x, 1.5, -4.85]} material={m.sheer}><boxGeometry args={[0.8, 2.95, 0.04]} /></mesh>
      ))}
      <mesh position={[0, 2.98, -4.85]} material={mats.slab}><boxGeometry args={[10, 0.08, 0.14]} /></mesh>
      <Boxes items={parts.downlights} material={m.light} castShadow={false} />

      {/* Balcony: two lounge chairs, side table, planters along the rail */}
      {[-3.4, 3.4].map((x) => (
        <group key={x} position={[x, 0, -6.3]} rotation={[0, x > 0 ? 0.3 : -0.3, 0]}>
          <mesh position={[0, 0.2, 0]} material={mats.wood} castShadow><boxGeometry args={[0.7, 0.12, 0.75]} /></mesh>
          <mesh position={[0, 0.35, 0.05]} material={m.fabric}><boxGeometry args={[0.66, 0.12, 0.66]} /></mesh>
          <mesh position={[0, 0.55, 0.36]} material={m.fabric}><boxGeometry args={[0.66, 0.4, 0.1]} /></mesh>
        </group>
      ))}
      <mesh position={[-2.6, 0.25, -6.0]} material={mats.brass}><cylinderGeometry args={[0.22, 0.22, 0.5, 20]} /></mesh>
      <mesh position={[0, 0.2, -7.55]} material={mats.concrete}><boxGeometry args={[8, 0.4, 0.3]} /></mesh>

      {/* Potted plants */}
      {plants.map(([x, z, s]) => (
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <mesh position={[0, 0.25 * s * 2, 0]} material={m.pot} castShadow><cylinderGeometry args={[0.22 * s * 2, 0.17 * s * 2, 0.5 * s * 2, 16]} /></mesh>
          <mesh position={[0, 1.15 * s * 2, 0]} material={mats.foliage} castShadow><icosahedronGeometry args={[0.4 * s * 2, 1]} /></mesh>
        </group>
      ))}
      <mesh position={[0, 0.48, -7.55]} material={mats.foliage}><boxGeometry args={[7.8, 0.18, 0.26]} /></mesh>
    </group>
  );
}

function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
