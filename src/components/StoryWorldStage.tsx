'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/motion';
import { useTheme } from '@/components/ThemeProvider';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

function makeShape(pts: [number, number][]): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]);
  s.closePath();
  return s;
}

type TornShard = {
  mesh: THREE.Mesh;
  baseCenter: THREE.Vector3;
  explodeDir: THREE.Vector3;
  rotSpeed: THREE.Vector3;
  tearThreshold: number;
  flutterPhase: number;
};

// Subdivides a ShapeGeometry into seamless torn-paper triangular shards (each centered at origin)
function buildPaperShards(
  shape: THREE.Shape,
  material: THREE.Material,
  parent: THREE.Group,
  disposables: { dispose: () => void }[],
  seedOffset: number
): TornShard[] {
  const baseGeo = new THREE.ShapeGeometry(shape);
  const nonIdx = baseGeo.index ? baseGeo.toNonIndexed() : baseGeo;
  const pos = nonIdx.attributes.position as THREE.BufferAttribute;
  const result: TornShard[] = [];

  for (let i = 0; i < pos.count; i += 3) {
    const a = new THREE.Vector3().fromBufferAttribute(pos, i);
    const b = new THREE.Vector3().fromBufferAttribute(pos, i + 1);
    const c = new THREE.Vector3().fromBufferAttribute(pos, i + 2);

    // Asymmetric inner tear point so shards look like natural torn paper while fitting 100% flush
    const wA = 0.25 + ((i * 7 + seedOffset) % 5) * 0.06;
    const wB = 0.25 + ((i * 11 + seedOffset) % 5) * 0.06;
    const wC = Math.max(0.15, 1 - wA - wB);
    const tearPt = new THREE.Vector3()
      .addScaledVector(a, wA)
      .addScaledVector(b, wB)
      .addScaledVector(c, wC);

    const subTris: [THREE.Vector3, THREE.Vector3, THREE.Vector3][] = [
      [a, b, tearPt],
      [b, c, tearPt],
      [c, a, tearPt],
    ];

    subTris.forEach((tri, subIdx) => {
      const center = new THREE.Vector3()
        .add(tri[0])
        .add(tri[1])
        .add(tri[2])
        .divideScalar(3);

      const shardGeo = new THREE.BufferGeometry();
      const verts = new Float32Array([
        tri[0].x - center.x,
        tri[0].y - center.y,
        0,
        tri[1].x - center.x,
        tri[1].y - center.y,
        0,
        tri[2].x - center.x,
        tri[2].y - center.y,
        0,
      ]);
      const normals = new Float32Array([0, 0, 1, 0, 0, 1, 0, 0, 1]);
      shardGeo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
      shardGeo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
      disposables.push(shardGeo);

      const mesh = new THREE.Mesh(shardGeo, material);
      mesh.position.copy(center);
      parent.add(mesh);

      const idxSeed = i + subIdx + seedOffset;
      const angle = Math.atan2(center.y, center.x) + ((idxSeed % 5) - 2) * 0.18;
      const radialSpeed = 1.6 + (idxSeed % 6) * 0.45;
      const zBurst = ((idxSeed % 2 === 0 ? 1 : -1) * (0.8 + (idxSeed % 4) * 0.55));

      result.push({
        mesh,
        baseCenter: center,
        explodeDir: new THREE.Vector3(
          Math.cos(angle) * radialSpeed,
          Math.sin(angle) * radialSpeed - 0.25,
          zBurst
        ),
        rotSpeed: new THREE.Vector3(
          ((idxSeed % 5) - 2) * 0.9 + 0.5,
          ((idxSeed % 7) - 3) * 0.85,
          ((idxSeed % 3) - 1) * 1.15
        ),
        // Staggered paper-tear threshold (0.0 to 0.35) so pieces rip sequentially like tearing paper
        tearThreshold: ((center.x + 1.8) / 3.6) * 0.28 + (subIdx * 0.03),
        flutterPhase: idxSeed * 0.7,
      });
    });
  }

  baseGeo.dispose();
  if (nonIdx !== baseGeo) nonIdx.dispose();
  return result;
}

export const StoryWorldStage = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reduce = prefersReducedMotion();
    const isMobile = window.innerWidth < 768;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 9.6 : 7.4);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.0);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const orangeLight = new THREE.PointLight('#FF4D1C', 24, 22);
    orangeLight.position.set(-1.5, -1, 4);
    scene.add(orangeLight);

    const disposables: { dispose: () => void }[] = [envRT];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const akGroup = new THREE.Group();
    akGroup.position.set(isMobile ? 0 : 2.0, 0, 0);
    scene.add(akGroup);

    const metallicMat = track(
      new THREE.MeshPhysicalMaterial({
        color: '#EAE6DF',
        metalness: 0.9,
        roughness: 0.15,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.35,
        side: THREE.DoubleSide,
      })
    );

    const orangeMetalMat = track(
      new THREE.MeshPhysicalMaterial({
        color: '#FF4D1C',
        emissive: '#FF4D1C',
        emissiveIntensity: 0.35,
        metalness: 0.72,
        roughness: 0.18,
        clearcoat: 1.0,
        envMapIntensity: 1.2,
        side: THREE.DoubleSide,
      })
    );

    const aChevronShape = makeShape([
      [-1.78, -0.78],
      [-0.58, 0.88],
      [-0.22, 0.88],
      [0.58, -0.78],
      [0.18, -0.78],
      [-0.4, 0.42],
      [-1.36, -0.78],
    ]);

    const aSlashShape = makeShape([
      [-0.98, -0.78],
      [-0.55, -0.2],
      [-0.24, -0.2],
      [-0.66, -0.78],
    ]);

    const kTopShape = makeShape([
      [0.14, 0.05],
      [1.18, 0.88],
      [1.64, 0.88],
      [0.58, 0.05],
    ]);

    const kBottomShape = makeShape([
      [0.14, 0.05],
      [0.58, 0.05],
      [1.66, -0.78],
      [1.2, -0.78],
    ]);

    // Generates 30+ seamless paper-thin shards (well above 20 pieces)
    const allShards: TornShard[] = [
      ...buildPaperShards(aChevronShape, metallicMat, akGroup, disposables, 1),
      ...buildPaperShards(aSlashShape, orangeMetalMat, akGroup, disposables, 17),
      ...buildPaperShards(kTopShape, metallicMat, akGroup, disposables, 31),
      ...buildPaperShards(kBottomShape, metallicMat, akGroup, disposables, 47),
    ];

    const state = {
      spread: 0,
      groupX: isMobile ? 0 : 2.0,
      groupScale: isMobile ? 0.95 : 1.38,
      camZ: isMobile ? 9.6 : 7.4,
      opacity: 1,
    };

    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.9,
      },
    });

    masterTl
      .to(state, {
        spread: 1.0,
        groupX: 0,
        groupScale: 1.1,
        camZ: isMobile ? 9.8 : 7.2,
        opacity: 0.88,
        duration: 1.6,
        ease: 'power2.inOut',
      })
      .to(state, {
        spread: 1.25,
        groupX: isMobile ? 0 : -0.6,
        opacity: 0.42,
        duration: 3.4,
        ease: 'none',
      })
      .to(state, {
        spread: 0.48,
        groupX: isMobile ? 0 : 1.4,
        opacity: 0.88,
        duration: 1.4,
        ease: 'power1.inOut',
      })
      .to(state, {
        spread: 0,
        groupX: isMobile ? 0 : 2.0,
        groupScale: isMobile ? 0.95 : 1.38,
        camZ: isMobile ? 9.6 : 7.4,
        opacity: 1,
        duration: 1.4,
        ease: 'power2.out',
      });

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    const onResize = () => {
      camera.aspect = window.innerWidth / Math.max(window.innerHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      const isLight = themeRef.current === 'light';

      metallicMat.color.set(isLight ? '#1E1E1E' : '#EAE6DF');

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      akGroup.position.x = state.groupX;
      akGroup.scale.setScalar(state.groupScale);
      camera.position.z = state.camZ;

      if (!reduce) {
        akGroup.rotation.y = pointer.x * 0.34 + Math.sin(t * 0.5) * 0.08;
        akGroup.rotation.x = pointer.y * 0.2 + Math.cos(t * 0.4) * 0.05;

        allShards.forEach((s) => {
          // Staggered paper-tear progress so shards rip & flutter progressively
          const localSpread = Math.max(0, (state.spread - s.tearThreshold) / Math.max(0.25, 1 - s.tearThreshold));
          const flutter = localSpread > 0.02 ? Math.sin(t * 2.1 + s.flutterPhase) * 0.16 * localSpread : 0;
          const flutterRot = localSpread > 0.02 ? Math.cos(t * 1.9 + s.flutterPhase) * 0.22 * localSpread : 0;

          s.mesh.position.set(
            s.baseCenter.x + s.explodeDir.x * localSpread,
            s.baseCenter.y + s.explodeDir.y * localSpread + flutter,
            s.baseCenter.z + s.explodeDir.z * localSpread
          );
          s.mesh.rotation.set(
            s.rotSpeed.x * localSpread + flutterRot,
            s.rotSpeed.y * localSpread,
            s.rotSpeed.z * localSpread
          );
        });
      }

      container.style.opacity = String(state.opacity);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      masterTl.scrollTrigger?.kill();
      masterTl.kill();
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
        transition: 'opacity 0.2s ease',
      }}
    />
  );
};
