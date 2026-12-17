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

    // Procedural Studio Environment for genuine metallic reflections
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

    // High-gloss metallic chrome material
    const metallicMat = track(
      new THREE.MeshPhysicalMaterial({
        color: '#EAE6DF',
        metalness: 0.94,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.35,
      })
    );

    // Metallic Electric Orange slash material
    const orangeMetalMat = track(
      new THREE.MeshPhysicalMaterial({
        color: '#FF4D1C',
        emissive: '#FF4D1C',
        emissiveIntensity: 0.35,
        metalness: 0.78,
        roughness: 0.16,
        clearcoat: 1.0,
        envMapIntensity: 1.2,
      })
    );

    const extrudeOpts: THREE.ExtrudeGeometryOptions = {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.022,
      bevelSegments: 4,
    };

    // Exact sleek AK monogram proportions from aksh-logo.jpg (no rings, no circles)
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

    const pieceDefs = [
      {
        shape: aChevronShape,
        mat: metallicMat,
        explodeDir: new THREE.Vector3(-1.8, 1.1, 1.4),
        rotSpeed: new THREE.Vector3(0.7, -1.1, 0.5),
      },
      {
        shape: aSlashShape,
        mat: orangeMetalMat,
        explodeDir: new THREE.Vector3(-0.9, -1.7, 2.2),
        rotSpeed: new THREE.Vector3(1.3, 0.9, -1.0),
      },
      {
        shape: kTopShape,
        mat: metallicMat,
        explodeDir: new THREE.Vector3(2.0, 1.4, 1.3),
        rotSpeed: new THREE.Vector3(-0.7, -1.2, 0.8),
      },
      {
        shape: kBottomShape,
        mat: metallicMat,
        explodeDir: new THREE.Vector3(2.2, -1.5, -1.1),
        rotSpeed: new THREE.Vector3(1.0, 0.8, -0.9),
      },
    ];

    const pieces = pieceDefs.map((def) => {
      const geo = track(new THREE.ExtrudeGeometry(def.shape, extrudeOpts));
      geo.translate(0, 0, -extrudeOpts.depth! / 2);
      const mesh = new THREE.Mesh(geo, def.mat);
      akGroup.add(mesh);
      return { mesh, explodeDir: def.explodeDir, rotSpeed: def.rotSpeed };
    });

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
        akGroup.rotation.y = pointer.x * 0.34 + Math.sin(t * 0.5) * 0.1;
        akGroup.rotation.x = pointer.y * 0.2 + Math.cos(t * 0.4) * 0.06;

        pieces.forEach((p, idx) => {
          const floatWave = state.spread > 0.03 ? Math.sin(t * 1.15 + idx) * 0.14 * state.spread : 0;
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
