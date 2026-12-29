import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls, Sky } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField } from '@react-three/postprocessing';
import * as THREE from 'three';
import gsap from 'gsap';
import {
  createGrassPBR,
  createRuneEmissiveMap,
  createStoneMasonryPBR,
  createTimberPBR,
} from '../../utils/proceduralTextures';
import { PROJECTS } from '../../data/projects';
import type { IndiaTimeState } from '../../utils/indiaTime';

export type VillageMapMode = 'home' | 'builder' | 'capital' | 'peak';

export interface CameraFocus {
  pos: [number, number, number];
  lookAt: [number, number, number];
}

interface ProceduralVillageSceneProps {
  villageMap: VillageMapMode;
  scrollProgress: number;
  cameraFocus?: CameraFocus | null;
  selectedFeatures?: string[];
  indiaTime: IndiaTimeState;
  githubActivityCount: number | null;
  onOpenChat: () => void;
  onOpenProjects: () => void;
  onOpenTroops: () => void;
  onOpenUpgrades: () => void;
  onOpenBuilderPlot?: () => void;
}

/* =========================================================
   GPU INSTANCING: PINE FOREST (120 TREES IN 3 DRAW CALLS)
   ========================================================= */
function InstancedForest({ night }: { night: boolean }) {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const tier1Ref = useRef<THREE.InstancedMesh>(null);
  const tier2Ref = useRef<THREE.InstancedMesh>(null);

  const treeCoords = useMemo(() => {
    const list: Array<{ x: number; z: number; s: number; rot: number }> = [];
    for (let i = 0; i < 120; i++) {
      const angle = (i / 120) * Math.PI * 2 + Math.sin(i) * 0.25;
      const radius = 8.4 + ((i * 17) % 10) * 0.72;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      // Keep bottom-left dock/coast clear
      if (x < -5.5 && z > 4.5) continue;
      list.push({ x, z, s: 0.75 + ((i * 13) % 6) * 0.12, rot: i * 0.8 });
    }
    return list;
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    treeCoords.forEach((t, i) => {
      dummy.rotation.set(0, t.rot, 0);
      dummy.position.set(t.x, 0.35 * t.s, t.z);
      dummy.scale.set(t.s, t.s, t.s);
      dummy.updateMatrix();
      trunkRef.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(t.x, 1.05 * t.s, t.z);
      dummy.updateMatrix();
      tier1Ref.current?.setMatrixAt(i, dummy.matrix);

      dummy.position.set(t.x, 1.65 * t.s, t.z);
      dummy.updateMatrix();
      tier2Ref.current?.setMatrixAt(i, dummy.matrix);
    });
    if (trunkRef.current) trunkRef.current.instanceMatrix.needsUpdate = true;
    if (tier1Ref.current) tier1Ref.current.instanceMatrix.needsUpdate = true;
    if (tier2Ref.current) tier2Ref.current.instanceMatrix.needsUpdate = true;
  }, [treeCoords]);

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[undefined, undefined, treeCoords.length]} castShadow>
        <cylinderGeometry args={[0.11, 0.16, 0.7, 7]} />
        <meshStandardMaterial color="#4f331c" roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={tier1Ref} args={[undefined, undefined, treeCoords.length]} castShadow receiveShadow>
        <coneGeometry args={[0.65, 1.15, 7]} />
        <meshStandardMaterial color={night ? '#1a3d2f' : '#295e2b'} roughness={0.85} />
      </instancedMesh>
      <instancedMesh ref={tier2Ref} args={[undefined, undefined, treeCoords.length]} castShadow receiveShadow>
        <coneGeometry args={[0.48, 0.95, 7]} />
        <meshStandardMaterial color={night ? '#214d3b' : '#357837'} roughness={0.85} />
      </instancedMesh>
    </group>
  );
}

/* =========================================================
   GPU INSTANCING: FLOATING EMISSIVE EMBERS / FIREFLIES
   ========================================================= */
function InstancedEmbers({ color, reducedMotion }: { color: string; reducedMotion: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = 64;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: (Math.sin(i * 4.3) * 0.5) * 14,
        y: 0.6 + ((i * 7) % 10) * 0.35,
        z: (Math.cos(i * 3.1) * 0.5) * 14,
        speed: 0.6 + (i % 5) * 0.25,
      })),
    []
  );

  useFrame((state) => {
    if (!ref.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    seeds.forEach((s, i) => {
      dummy.position.set(
        s.x + Math.sin(t * s.speed + i) * 0.25,
        s.y + Math.sin(t * s.speed * 1.4 + i) * 0.22,
        s.z + Math.cos(t * s.speed + i) * 0.25
      );
      dummy.scale.setScalar(0.045 + Math.sin(t * 3 + i) * 0.015);
      dummy.updateMatrix();
      ref.current!.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]}>
      <icosahedronGeometry args={[1, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2.2}
        toneMapped={false}
      />
    </instancedMesh>
  );
}

/* =========================================================
   PROCEDURAL GEOMETRY: EXTRUDED ROOF, LATHE VATS & TUBE CONDUITS
   ========================================================= */
function ProceduralVillageStructures({
  villageMap,
  selectedFeatures = [],
  indiaTime,
  githubActivityCount,
  onOpenChat,
  onOpenProjects,
  onOpenTroops,
  onOpenUpgrades,
  onOpenBuilderPlot,
}: Omit<ProceduralVillageSceneProps, 'scrollProgress'>) {
  const isNight = villageMap === 'builder' || indiaTime.phase === 'night';
  const isCapital = villageMap === 'capital' || villageMap === 'peak';
  const inProgressProjects = PROJECTS.filter((p) => p.status === 'in-progress');
  const goldFillRatio =
    githubActivityCount && githubActivityCount > 0 ? Math.min(1, githubActivityCount / 20) : 0;

  const stonePBR = useMemo(() => createStoneMasonryPBR(), []);
  const timberPBR = useMemo(() => createTimberPBR(), []);
  const runeMap = useMemo(() => createRuneEmissiveMap(), []);

  // Procedural ExtrudeGeometry: Beveled Pitched Roof for Town Hall
  const extrudedRoofGeom = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-1.35, 0);
    shape.lineTo(0, 1.15);
    shape.lineTo(1.35, 0);
    shape.closePath();
    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 2.3,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 2,
    });
    geom.center();
    return geom;
  }, []);

  // Procedural LatheGeometry: Sculpted Elixir Storage Vat
  const latheVatGeom = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.55, 0.0),
      new THREE.Vector2(0.62, 0.18),
      new THREE.Vector2(0.52, 0.35),
      new THREE.Vector2(0.65, 0.72),
      new THREE.Vector2(0.48, 1.05),
      new THREE.Vector2(0.18, 1.18),
      new THREE.Vector2(0.0, 1.2),
    ];
    return new THREE.LatheGeometry(pts, 24);
  }, []);

  // Procedural TubeGeometry: Glowing Energy Conduit connecting Town Hall to Army Lab
  const conduitGeom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.12, 0),
      new THREE.Vector3(1.2, 0.18, 1.0),
      new THREE.Vector3(2.8, 0.12, 2.2),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.055, 8, false);
  }, []);

  const stoneMatProps = {
    map: stonePBR.map,
    bumpMap: stonePBR.bumpMap,
    bumpScale: 0.03,
    roughnessMap: stonePBR.roughnessMap,
    roughness: 0.8,
    metalness: 0.08,
  };

  const timberMatProps = {
    map: timberPBR.map,
    bumpMap: timberPBR.bumpMap,
    bumpScale: 0.025,
    roughnessMap: timberPBR.roughnessMap,
    roughness: 0.68,
    metalness: 0.05,
  };

  const crystalRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (crystalRef.current) {
      crystalRef.current.rotation.y = state.clock.elapsedTime * 0.9;
      crystalRef.current.position.y = 2.75 + Math.sin(state.clock.elapsedTime * 2) * 0.08;
    }
  });

  return (
    <group position={[0, isCapital ? 0.12 : 0, 0]}>
      {/* Procedural Stone Perimeter Walls */}
      {[
        { pos: [0, 0.38, -4.8] as [number, number, number], size: [9.6, 0.76, 0.42] as [number, number, number] },
        { pos: [0, 0.38, 4.8] as [number, number, number], size: [9.6, 0.76, 0.42] as [number, number, number] },
        { pos: [-4.8, 0.38, 0] as [number, number, number], size: [0.42, 0.76, 9.6] as [number, number, number] },
        { pos: [4.8, 0.38, 0] as [number, number, number], size: [0.42, 0.76, 9.6] as [number, number, number] },
      ].map((w, i) => (
        <mesh key={i} position={w.pos} castShadow receiveShadow>
          <boxGeometry args={w.size} />
          <meshStandardMaterial {...stoneMatProps} />
        </mesh>
      ))}

      {/* TOWN HALL (Procedural Extruded Roof + Timber + Emissive Beacon) */}
      <group
        position={[0, 0, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onOpenChat();
        }}
      >
        <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 1.7, 2.1]} />
          <meshStandardMaterial {...timberMatProps} />
        </mesh>
        <mesh position={[0, 2.05, 0]} geometry={extrudedRoofGeom} castShadow receiveShadow>
          <meshStandardMaterial
            color={isCapital ? '#f5c542' : isNight ? '#d6812b' : '#b8372b'}
            roughness={0.42}
            metalness={0.25}
          />
        </mesh>
        {/* Emissive Rune Crest */}
        <mesh ref={crystalRef} position={[0, 2.75, 0]} castShadow>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial
            color="#f5c542"
            emissive="#f5c542"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>
        <pointLight position={[0, 2.8, 0]} intensity={1.8} distance={7} color="#f5c542" />
      </group>

      {/* ELIXIR VAT (Procedural LatheGeometry + MeshPhysicalMaterial Glass + Emissive Core) */}
      <group
        position={[-2.9, 0, 0.4]}
        onClick={(e) => {
          e.stopPropagation();
          onOpenTroops();
        }}
      >
        <mesh position={[0, 0.05, 0]} geometry={latheVatGeom} castShadow>
          <meshPhysicalMaterial
            color="#e2b8ff"
            roughness={0.08}
            metalness={0.05}
            transmission={0.78}
            thickness={0.5}
            ior={1.45}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, 0.58, 0]}>
          <sphereGeometry args={[0.42, 18, 18]} />
          <meshStandardMaterial
            color="#c558f2"
            emissive="#c558f2"
            emissiveIntensity={1.45}
            toneMapped={false}
          />
        </mesh>
        <pointLight position={[0, 0.8, 0]} intensity={1.5} distance={5} color="#c558f2" />
      </group>

      {/* PROCEDURAL TUBE CONDUIT + ARMY LAB */}
      <mesh geometry={conduitGeom}>
        <meshStandardMaterial
          color="#3ed672"
          emissive="#3ed672"
          emissiveIntensity={1.3}
          toneMapped={false}
        />
      </mesh>
      <group
        position={[2.8, 0, 2.2]}
        onClick={(e) => {
          e.stopPropagation();
          onOpenTroops();
        }}
      >
        <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.5, 1.3, 1.5]} />
          <meshStandardMaterial {...stoneMatProps} />
        </mesh>
        <mesh position={[0, 1.32, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.2, 1.2]} />
          <meshStandardMaterial
            emissive="#3ed672"
            emissiveMap={runeMap}
            emissiveIntensity={1.6}
            color="#0b1510"
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* WAR ARENA (Projects + Scaffolding when any project is in-progress) */}
      <group
        position={[2.8, 0, -2.4]}
        onClick={(e) => {
          e.stopPropagation();
          onOpenProjects();
        }}
      >
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.6, 1.1, 1.6]} />
          <meshStandardMaterial {...timberMatProps} />
        </mesh>
        <mesh position={[0, 1.35, 0]} castShadow>
          <coneGeometry args={[1.15, 0.7, 4]} />
          <meshStandardMaterial color="#f5c542" metalness={0.55} roughness={0.35} />
        </mesh>
        {inProgressProjects.length > 0 && (
          <group name="In_Progress_Scaffolding">
            {[
              [-0.92, 0.75, -0.92],
              [0.92, 0.75, -0.92],
              [-0.92, 0.75, 0.92],
              [0.92, 0.75, 0.92],
            ].map((p, idx) => (
              <mesh key={idx} position={p as [number, number, number]} castShadow>
                <cylinderGeometry args={[0.04, 0.04, 1.5, 6]} />
                <meshStandardMaterial color="#d4a359" roughness={0.85} />
              </mesh>
            ))}
            <mesh position={[0, 1.45, 0.92]}>
              <boxGeometry args={[1.88, 0.07, 0.08]} />
              <meshStandardMaterial color="#d4a359" roughness={0.85} />
            </mesh>
          </group>
        )}
      </group>

      {/* GOLD STORAGE (Filled by public GitHub activity; fill hidden if request fails) */}
      <group position={[3.0, 0, -0.1]}>
        <mesh position={[0, 0.35, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, 0.7, 1.25]} />
          <meshStandardMaterial {...timberMatProps} />
        </mesh>
        {goldFillRatio > 0 && (
          <mesh position={[0, 0.4 + goldFillRatio * 0.25, 0]} castShadow>
            <boxGeometry args={[0.92, Math.max(0.12, goldFillRatio * 0.55), 0.92]} />
            <meshStandardMaterial
              color="#ffd24c"
              emissive="#f5c542"
              emissiveIntensity={0.35}
              metalness={0.75}
              roughness={0.25}
            />
          </mesh>
        )}
      </group>

      {/* VILLAGE LAMPS (Lit automatically during India Dusk/Night) */}
      {[
        [-1.6, 0, 1.6],
        [1.6, 0, 1.6],
        [-1.6, 0, -1.6],
        [1.6, 0, -1.6],
      ].map((lp, idx) => (
        <group key={idx} position={lp as [number, number, number]}>
          <mesh position={[0, 0.45, 0]} castShadow>
            <cylinderGeometry args={[0.04, 0.06, 0.9, 8]} />
            <meshStandardMaterial color="#2a241f" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.95, 0]}>
            <sphereGeometry args={[0.12, 10, 10]} />
            <meshStandardMaterial
              color={indiaTime.lampsOn ? '#ffe08a' : '#55514a'}
              emissive={indiaTime.lampsOn ? '#ffb84d' : '#000000'}
              emissiveIntensity={indiaTime.lampsOn ? 1.8 : 0}
              toneMapped={false}
            />
          </mesh>
          {indiaTime.lampsOn && (
            <pointLight position={[0, 1.05, 0]} intensity={1.35} distance={4.5} color="#ffc46b" />
          )}
        </group>
      ))}

      {/* BUILDER HUT (Experience) */}
      <group
        position={[-2.8, 0, 2.5]}
        onClick={(e) => {
          e.stopPropagation();
          onOpenUpgrades();
        }}
      >
        <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.96, 1.2]} />
          <meshStandardMaterial {...timberMatProps} />
        </mesh>
        <mesh position={[0, 1.18, 0]} castShadow>
          <coneGeometry args={[0.96, 0.65, 4]} />
          <meshStandardMaterial color="#c9882c" roughness={0.55} />
        </mesh>
      </group>

      {/* EMPTY PLOT: "Your project here" (populates live with chosen feature buildings!) */}
      <group
        position={[-2.6, 0, -2.5]}
        onClick={(e) => {
          e.stopPropagation();
          onOpenBuilderPlot?.();
        }}
      >
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
          <planeGeometry args={[2.6, 2.2]} />
          <meshStandardMaterial color="#3c2e20" roughness={0.9} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
          <ringGeometry args={[1.1, 1.22, 4]} />
          <meshBasicMaterial color="#f5c542" />
        </mesh>
        {selectedFeatures.slice(0, 6).map((fid, idx) => {
          const col = (idx % 3) - 1;
          const row = Math.floor(idx / 3) - 0.5;
          const colors: Record<string, string> = {
            'login-tower': '#5ec8ff',
            'payment-mine': '#f5c542',
            'admin-castle': '#b455e6',
            'booking-sanctuary': '#3ed672',
            'ai-forge': '#ff9933',
            'analytics-tower': '#79e2c6',
          };
          const c = colors[fid] || '#f5c542';
          return (
            <group key={fid} position={[col * 0.72, 0, row * 0.78]}>
              <mesh position={[0, 0.35, 0]} castShadow>
                <boxGeometry args={[0.46, 0.7, 0.46]} />
                <meshStandardMaterial {...stoneMatProps} />
              </mesh>
              <mesh position={[0, 0.85, 0]} castShadow>
                <coneGeometry args={[0.35, 0.38, 4]} />
                <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.45} roughness={0.4} />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

/* =========================================================
   SCROLL-DRIVEN CAMERA CONTROLLER (GSAP)
   ========================================================= */
function ScrollCameraRig({
  scrollProgress,
  cameraFocus,
}: {
  scrollProgress: number;
  cameraFocus?: CameraFocus | null;
}) {
  const targetPos = useRef(new THREE.Vector3(14, 13, 14));
  const targetLook = useRef(new THREE.Vector3(0, 0.8, 0));
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const duration = reduced ? 0.05 : 1.1;

    if (cameraFocus) {
      gsap.to(targetPos.current, {
        x: cameraFocus.pos[0],
        y: cameraFocus.pos[1],
        z: cameraFocus.pos[2],
        duration,
        ease: 'power2.inOut',
      });
      gsap.to(targetLook.current, {
        x: cameraFocus.lookAt[0],
        y: cameraFocus.lookAt[1],
        z: cameraFocus.lookAt[2],
        duration,
        ease: 'power2.inOut',
      });
      return;
    }

    // Scroll Progress (0 -> 1) animates camera from wide isometric establishing shot to Town Hall close-up
    const px = THREE.MathUtils.lerp(13.5, 5.2, scrollProgress);
    const py = THREE.MathUtils.lerp(12.5, 4.2, scrollProgress);
    const pz = THREE.MathUtils.lerp(13.5, 6.2, scrollProgress);

    gsap.to(targetPos.current, {
      x: px,
      y: py,
      z: pz,
      duration: reduced ? 0.05 : 0.75,
      ease: 'power2.out',
    });
    gsap.to(targetLook.current, {
      x: 0,
      y: 0.8,
      z: 0,
      duration: reduced ? 0.05 : 0.75,
      ease: 'power2.out',
    });
  }, [scrollProgress, cameraFocus]);

  useFrame((state, delta) => {
    const cam = state.camera;
    const damp = Math.min(1, delta * 5);
    cam.position.x = THREE.MathUtils.lerp(cam.position.x, targetPos.current.x + mouseRef.current.x * 0.6, damp);
    cam.position.y = THREE.MathUtils.lerp(cam.position.y, targetPos.current.y - mouseRef.current.y * 0.35, damp);
    cam.position.z = THREE.MathUtils.lerp(cam.position.z, targetPos.current.z, damp);
    cam.lookAt(targetLook.current);
  });

  return null;
}

function WorldContent(props: ProceduralVillageSceneProps) {
  const isNight = props.villageMap === 'builder' || props.indiaTime.phase === 'night';
  const isDusk = props.indiaTime.phase === 'dusk' && props.villageMap !== 'builder';
  const isCapital = props.villageMap === 'capital' || props.villageMap === 'peak';

  const dayGrass = useMemo(() => createGrassPBR('#67a632', '#5d962b'), []);
  const nightGrass = useMemo(() => createGrassPBR('#2a4a3c', '#223d31'), []);
  const activeGrass = isNight ? nightGrass : dayGrass;

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  return (
    <>
      <color
        attach="background"
        args={[isNight ? '#0d1518' : isDusk ? '#291f2e' : isCapital ? '#163f66' : '#1b2e19']}
      />
      <fog
        attach="fog"
        args={[isNight ? '#0d1518' : isDusk ? '#291f2e' : isCapital ? '#163f66' : '#253d22', 18, 46]}
      />

      {!isNight && !isCapital && (
        <Sky
          sunPosition={isDusk ? [14, 3, 12] : [14, 18, 12]}
          turbidity={isDusk ? 9 : 4.5}
          rayleigh={isDusk ? 2.2 : 0.9}
        />
      )}
      <Environment preset={isNight ? 'night' : isDusk ? 'sunset' : 'park'} environmentIntensity={0.45} />

      <ambientLight intensity={isNight ? 0.42 : isDusk ? 0.5 : 0.65} color={isNight ? '#9ed2ff' : '#fff6e6'} />
      <directionalLight
        position={[14, 22, 12]}
        intensity={isNight ? 1.05 : isDusk ? 1.35 : 1.85}
        color={isNight ? '#9ecbff' : isDusk ? '#ffbe85' : '#fff2d6'}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={55}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-bias={-0.0004}
      />

      <ScrollCameraRig scrollProgress={props.scrollProgress} cameraFocus={props.cameraFocus} />

      {/* Ground / Sky Island */}
      {isCapital ? (
        <group>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.8, 0]}>
            <planeGeometry args={[70, 70]} />
            <meshStandardMaterial color="#18548a" roughness={0.22} metalness={0.15} />
          </mesh>
          <mesh position={[0, -0.35, 0]} receiveShadow castShadow>
            <cylinderGeometry args={[8.5, 6.2, 0.9, 8]} />
            <meshStandardMaterial color="#665e53" roughness={0.85} />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.11, 0]} receiveShadow>
            <circleGeometry args={[8.2, 8]} />
            <meshStandardMaterial
              map={activeGrass.map}
              bumpMap={activeGrass.bumpMap}
              bumpScale={0.02}
              roughnessMap={activeGrass.roughnessMap}
              roughness={0.88}
            />
          </mesh>
        </group>
      ) : (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[38, 38]} />
          <meshStandardMaterial
            map={activeGrass.map}
            bumpMap={activeGrass.bumpMap}
            bumpScale={0.025}
            roughnessMap={activeGrass.roughnessMap}
            roughness={0.9}
          />
        </mesh>
      )}

      <InstancedForest night={isNight} />
      <InstancedEmbers color={isNight ? '#5ec8ff' : '#f5c542'} reducedMotion={reducedMotion} />
      <ProceduralVillageStructures
        villageMap={props.villageMap}
        selectedFeatures={props.selectedFeatures}
        indiaTime={props.indiaTime}
        githubActivityCount={props.githubActivityCount}
        onOpenChat={props.onOpenChat}
        onOpenProjects={props.onOpenProjects}
        onOpenTroops={props.onOpenTroops}
        onOpenUpgrades={props.onOpenUpgrades}
        onOpenBuilderPlot={props.onOpenBuilderPlot}
      />

      <OrbitControls
        enableZoom
        enablePan
        enableDamping
        dampingFactor={0.08}
        minDistance={6}
        maxDistance={25}
        maxPolarAngle={Math.PI / 2.35}
        minPolarAngle={Math.PI / 6}
      />

      {/* Depth of Field + Selective Bloom */}
      <EffectComposer multisampling={4}>
        <DepthOfField focusDistance={0.025} focalLength={0.035} bokehScale={2.6} />
        <Bloom intensity={0.55} luminanceThreshold={0.9} luminanceSmoothing={0.2} mipmapBlur />
      </EffectComposer>
    </>
  );
}

export default function ProceduralVillageScene(props: ProceduralVillageSceneProps) {
  return (
    <Canvas
      shadows="soft"
      dpr={[1, 2]}
      gl={{
        antialias: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
      }}
      camera={{ fov: 40, position: [13.5, 12.5, 13.5], near: 0.5, far: 100 }}
    >
      <Suspense fallback={null}>
        <WorldContent {...props} />
      </Suspense>
    </Canvas>
  );
}
