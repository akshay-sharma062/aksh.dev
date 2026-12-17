'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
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
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 9.5 : 7.4);

    const ambient = new THREE.AmbientLight('#FFFFFF', 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.2);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight('#FF4D1C', 30, 22);
    rimLight.position.set(-2, -1, 4);
    scene.add(rimLight);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const akGroup = new THREE.Group();
    akGroup.position.set(isMobile ? 0 : 1.95, 0, 0);
    scene.add(akGroup);

    const whiteMat = track(
      new THREE.MeshPhysicalMaterial({
        color: '#F5F1EB',
        metalness: 0.25,
        roughness: 0.18,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
      })
    );

    const orangeMat = track(
      new THREE.MeshStandardMaterial({
        color: '#FF4D1C',
        emissive: '#FF4D1C',
        emissiveIntensity: 0.65,
        metalness: 0.35,
        roughness: 0.2,
      })
    );

    const extrudeOpts: THREE.ExtrudeGeometryOptions = {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.035,
      bevelSegments: 3,
    };

    // Exact geometric AK monogram pieces (centered around 0,0, no ring, no circle):
    // 1. Left leg of "A"
    const aLeftShape = makeShape([
      [-1.75, -0.82],
      [-0.55, 0.92],
      [-0.12, 0.92],
      [-1.28, -0.82],
    ]);
    // 2. Right leg of "A"
    const aRightShape = makeShape([
      [-0.55, 0.92],
      [-0.12, 0.92],
      [0.62, -0.82],
      [0.16, -0.82],
    ]);
    // 3. Orange diagonal slash inside "A"
    const aSlashShape = makeShape([
      [-0.95, -0.82],
      [-0.52, -0.18],
      [-0.16, -0.18],
      [-0.58, -0.82],
    ]);
    // 4. Upper arm of "K"
    const kTopShape = makeShape([
      [0.15, 0.06],
      [1.22, 0.92],
      [1.72, 0.92],
      [0.62, 0.06],
    ]);
    // 5. Lower arm of "K"
    const kBottomShape = makeShape([
      [0.15, 0.06],
      [0.62, 0.06],
      [1.74, -0.82],
      [1.24, -0.82],
    ]);

    const pieceDefs: {
      shape: THREE.Shape;
      mat: THREE.Material;
      explodeDir: THREE.Vector3;
      rotSpeed: THREE.Vector3;
    }[] = [
      {
        shape: aLeftShape,
        mat: whiteMat,
        explodeDir: new THREE.Vector3(-2.4, 0.6, 1.4),
        rotSpeed: new THREE.Vector3(0.8, -1.2, 0.6),
      },
      {
        shape: aRightShape,
        mat: whiteMat,
        explodeDir: new THREE.Vector3(-0.3, 1.9, -1.2),
        rotSpeed: new THREE.Vector3(-0.9, 1.1, -0.5),
      },
      {
        shape: aSlashShape,
        mat: orangeMat,
        explodeDir: new THREE.Vector3(-0.9, -1.8, 2.2),
        rotSpeed: new THREE.Vector3(1.4, 0.9, -1.1),
      },
      {
        shape: kTopShape,
        mat: whiteMat,
        explodeDir: new THREE.Vector3(2.1, 1.5, 1.3),
        rotSpeed: new THREE.Vector3(-0.7, -1.3, 0.8),
      },
      {
        shape: kBottomShape,
        mat: whiteMat,
        explodeDir: new THREE.Vector3(2.3, -1.6, -1.1),
        rotSpeed: new THREE.Vector3(1.1, 0.8, -0.9),
      },
    ];

    const pieces = pieceDefs.map((def) => {
      const geo = track(new THREE.ExtrudeGeometry(def.shape, extrudeOpts));
      geo.translate(0, 0, -extrudeOpts.depth! / 2);
      const mesh = new THREE.Mesh(geo, def.mat);
      akGroup.add(mesh);
      return { mesh, explodeDir: def.explodeDir, rotSpeed: def.rotSpeed };
    });

    // Scroll state: Ch 01 (0%) -> unified big AK -> Ch 02..06 breaks apart -> Ch 07 Contact rejoins
    const state = {
      spread: 0,
      groupX: isMobile ? 0 : 1.95,
      groupScale: isMobile ? 0.82 : 1.15,
      camZ: isMobile ? 9.5 : 7.4,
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
        groupScale: 1.0,
        camZ: isMobile ? 9.8 : 7.2,
        opacity: 0.88,
        duration: 1.6,
        ease: 'power2.inOut',
      })
      .to(state, {
        spread: 1.3,
        groupX: isMobile ? 0 : -0.6,
        opacity: 0.4,
        duration: 3.4,
        ease: 'none',
      })
      .to(state, {
        spread: 0.5,
        groupX: isMobile ? 0 : 1.3,
        opacity: 0.85,
        duration: 1.4,
        ease: 'power1.inOut',
      })
      .to(state, {
        spread: 0,
        groupX: isMobile ? 0 : 1.95,
        groupScale: isMobile ? 0.82 : 1.15,
        camZ: isMobile ? 9.5 : 7.4,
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

      whiteMat.color.set(isLight ? '#151515' : '#F5F1EB');
      ambient.intensity = isLight ? 1.35 : 1.15;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      akGroup.position.x = state.groupX;
      akGroup.scale.setScalar(state.groupScale);
      camera.position.z = state.camZ;

      if (!reduce) {
        akGroup.rotation.y = pointer.x * 0.32 + Math.sin(t * 0.5) * 0.1;
        akGroup.rotation.x = pointer.y * 0.2 + Math.cos(t * 0.4) * 0.06;

        pieces.forEach((p, idx) => {
          const floatWave = state.spread > 0.03 ? Math.sin(t * 1.15 + idx) * 0.15 * state.spread : 0;
          p.mesh.position.set(
            p.explodeDir.x * state.spread,
            p.explodeDir.y * state.spread + floatWave,
            p.explodeDir.z * state.spread
          );
          p.mesh.rotation.set(
            p.rotSpeed.x * state.spread,
            p.rotSpeed.y * state.spread,
            p.rotSpeed.z * state.spread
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
