'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/motion';
import { useTheme } from '@/components/ThemeProvider';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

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
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 9.4 : 7.6);

    const ambient = new THREE.AmbientLight('#FFFFFF', 1.35);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.4);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const orangeLight = new THREE.PointLight('#FF4D1C', 28, 22);
    orangeLight.position.set(0, 0, 3);
    scene.add(orangeLight);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const logoGroup = new THREE.Group();
    logoGroup.position.set(isMobile ? 0 : 1.75, 0, 0);
    scene.add(logoGroup);

    // Load exact official AKSH.DEV logo texture
    const loader = new THREE.TextureLoader();
    const logoTex = track(loader.load('/brand/aksh-logo.jpg'));
    logoTex.colorSpace = THREE.SRGBColorSpace;
    logoTex.anisotropy = 8;

    const sideMat = track(
      new THREE.MeshStandardMaterial({
        color: '#111111',
        metalness: 0.85,
        roughness: 0.2,
      })
    );

    const frontMat = track(
      new THREE.MeshStandardMaterial({
        map: logoTex,
        roughness: 0.22,
        metalness: 0.15,
      })
    );

    // Build 5x5 3D Logo Tiles (filtered to circular silhouette so it forms the round logo)
    const GRID = 5;
    const TOTAL_SIZE = 3.8;
    const TILE_SIZE = TOTAL_SIZE / GRID;
    const TILE_DEPTH = 0.12;

    type LogoTile = {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      explodeDir: THREE.Vector3;
      rotSpeed: THREE.Vector3;
    };

    const tiles: LogoTile[] = [];

    for (let row = 0; row < GRID; row++) {
      for (let col = 0; col < GRID; col++) {
        const cx = (col + 0.5) / GRID - 0.5;
        const cy = 0.5 - (row + 0.5) / GRID;
        const distFromCenter = Math.hypot(cx, cy);

        // Keep circular badge shape
        if (distFromCenter > 0.56) continue;

        const geo = track(new THREE.BoxGeometry(TILE_SIZE, TILE_SIZE, TILE_DEPTH));

        // Remap front face (+Z, face index 4 -> vertices 16..19) and back face UVs to exact slice of aksh-logo.jpg
        const uv = geo.attributes.uv as THREE.BufferAttribute;
        const u0 = col / GRID;
        const u1 = (col + 1) / GRID;
        const v1 = 1 - row / GRID;
        const v0 = 1 - (row + 1) / GRID;

        // Front face (+Z) in BoxGeometry is vertex indices 16,17,18,19
        uv.setXY(16, u0, v1);
        uv.setXY(17, u1, v1);
        uv.setXY(18, u0, v0);
        uv.setXY(19, u1, v0);
        // Back face (-Z) in BoxGeometry is vertex indices 20,21,22,23
        uv.setXY(20, u1, v1);
        uv.setXY(21, u0, v1);
        uv.setXY(22, u1, v0);
        uv.setXY(23, u0, v0);
        uv.needsUpdate = true;

        const materials = [sideMat, sideMat, sideMat, sideMat, frontMat, frontMat];
        const mesh = new THREE.Mesh(geo, materials);

        const bx = cx * TOTAL_SIZE;
        const by = cy * TOTAL_SIZE;
        const basePos = new THREE.Vector3(bx, by, 0);
        mesh.position.copy(basePos);
        logoGroup.add(mesh);

        const angle = Math.atan2(by, bx);
        const zBurst = ((row + col) % 2 === 0 ? 1 : -1) * (0.9 + distFromCenter * 2.2);
        const explodeDir = new THREE.Vector3(
          Math.cos(angle) * (1.8 + distFromCenter * 3.2),
          Math.sin(angle) * (1.8 + distFromCenter * 3.2),
          zBurst
        );

        const rotSpeed = new THREE.Vector3(
          ((row % 3) - 1) * 1.4 + 0.5,
          ((col % 3) - 1) * 1.6 - 0.4,
          ((row + col) % 2 === 0 ? 1 : -1) * 1.1
        );

        tiles.push({ mesh, basePos, explodeDir, rotSpeed });
      }
    }

    // Glowing Orange Ring around the 3D logo
    const ringGeo = track(new THREE.TorusGeometry(2.02, 0.025, 16, 128));
    const ringMat = track(
      new THREE.MeshStandardMaterial({
        color: '#FF4D1C',
        emissive: '#FF4D1C',
        emissiveIntensity: 1.5,
        metalness: 0.4,
        roughness: 0.2,
      })
    );
    const outerRing = new THREE.Mesh(ringGeo, ringMat);
    logoGroup.add(outerRing);

    // Master Scroll State:
    // Ch 01 (0%) -> unified logo (spread = 0)
    // Ch 02..06 (15%..85%) -> logo breaks apart into floating 3D tiles (spread = 1)
    // Ch 07 Contact (90%..100%) -> logo rejoins seamlessly (spread = 0)
    const state = {
      spread: 0,
      ringScale: 1,
      groupX: isMobile ? 0 : 1.75,
      groupScale: 1,
      camZ: isMobile ? 9.4 : 7.6,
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
      // Break the logo apart as user scrolls past Chapter 01
      .to(state, {
        spread: 1.0,
        ringScale: 1.85,
        groupX: 0,
        groupScale: 0.92,
        camZ: isMobile ? 9.8 : 7.2,
        opacity: 0.88,
        duration: 1.6,
        ease: 'power2.inOut',
      })
      // Keep logo fragments floating & drifting through Chapters 03-05
      .to(state, {
        spread: 1.25,
        ringScale: 2.3,
        groupX: isMobile ? 0 : -0.8,
        opacity: 0.45,
        duration: 3.4,
        ease: 'none',
      })
      // Begin pulling fragments back in Chapter 06
      .to(state, {
        spread: 0.55,
        ringScale: 1.4,
        groupX: isMobile ? 0 : 1.2,
        opacity: 0.85,
        duration: 1.4,
        ease: 'power1.inOut',
      })
      // Rejoin completely into the unified AKSH.DEV logo in Chapter 07 (Contact)
      .to(state, {
        spread: 0,
        ringScale: 1.0,
        groupX: isMobile ? 0 : 1.75,
        groupScale: 1.0,
        camZ: isMobile ? 9.4 : 7.6,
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

      ambient.intensity = isLight ? 1.55 : 1.35;
      sideMat.color.set(isLight ? '#222222' : '#111111');

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      logoGroup.position.x = state.groupX;
      logoGroup.scale.setScalar(state.groupScale);
      camera.position.z = state.camZ;

      outerRing.scale.setScalar(state.ringScale);

      if (!reduce) {
        // Gentle mouse tilt on the whole logo
        logoGroup.rotation.y = pointer.x * 0.28 + Math.sin(t * 0.45) * 0.08;
        logoGroup.rotation.x = pointer.y * 0.18 + Math.cos(t * 0.35) * 0.05;
        outerRing.rotation.z = t * 0.25;

        tiles.forEach((tile, idx) => {
          const floatWave = state.spread > 0.03 ? Math.sin(t * 1.1 + idx) * 0.14 * state.spread : 0;
          tile.mesh.position.set(
            tile.basePos.x + tile.explodeDir.x * state.spread,
            tile.basePos.y + tile.explodeDir.y * state.spread + floatWave,
            tile.basePos.z + tile.explodeDir.z * state.spread
          );
          tile.mesh.rotation.set(
            tile.rotSpeed.x * state.spread,
            tile.rotSpeed.y * state.spread,
            tile.rotSpeed.z * state.spread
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
