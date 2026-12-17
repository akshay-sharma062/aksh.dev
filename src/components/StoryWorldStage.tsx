'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/motion';
import { useTheme } from '@/components/ThemeProvider';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

function mapCircularUVs(geo: THREE.BufferGeometry, radius: number) {
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uv.setXY(i, 0.5 + x / (2 * radius), 0.5 + y / (2 * radius));
  }
  uv.needsUpdate = true;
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
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 9.5 : 7.8);

    const ambient = new THREE.AmbientLight('#FFFFFF', 1.45);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.2);
    keyLight.position.set(3, 5, 6);
    scene.add(keyLight);

    const orangeLight = new THREE.PointLight('#FF4D1C', 22, 22);
    orangeLight.position.set(2, 0, 3);
    scene.add(orangeLight);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const logoGroup = new THREE.Group();
    logoGroup.position.set(isMobile ? 0 : 2.15, 0, 0);
    scene.add(logoGroup);

    const loader = new THREE.TextureLoader();
    const logoTex = track(loader.load('/brand/aksh-logo.jpg'));
    logoTex.colorSpace = THREE.SRGBColorSpace;
    logoTex.anisotropy = 8;

    const logoMat = track(
      new THREE.MeshBasicMaterial({
        map: logoTex,
        side: THREE.DoubleSide,
      })
    );

    const R = 1.72;
    const INNER_R = 0.68;

    type LogoShard = {
      mesh: THREE.Mesh;
      explodeDir: THREE.Vector3;
      rotSpeed: THREE.Vector3;
    };

    const shards: LogoShard[] = [];

    // 1. Inner circular core carrying the AK / aksh.dev center
    const coreGeo = track(new THREE.CircleGeometry(INNER_R, 48));
    mapCircularUVs(coreGeo, R);
    const coreMesh = new THREE.Mesh(coreGeo, logoMat);
    logoGroup.add(coreMesh);
    shards.push({
      mesh: coreMesh,
      explodeDir: new THREE.Vector3(0, 0, 1.8),
      rotSpeed: new THREE.Vector3(0.4, 0.8, 0.3),
    });

    // 2. 10 Smooth Outer Ring-Wedge Sectors (perfect circular silhouette when spread = 0)
    const SECTORS = 10;
    const sliceAngle = (Math.PI * 2) / SECTORS;
    for (let i = 0; i < SECTORS; i++) {
      const thetaStart = i * sliceAngle;
      const midAngle = thetaStart + sliceAngle * 0.5;
      const geo = track(new THREE.RingGeometry(INNER_R, R, 16, 1, thetaStart, sliceAngle));
      mapCircularUVs(geo, R);

      const mesh = new THREE.Mesh(geo, logoMat);
      logoGroup.add(mesh);

      const zBurst = (i % 2 === 0 ? 1 : -1) * (1.1 + (i % 3) * 0.45);
      shards.push({
        mesh,
        explodeDir: new THREE.Vector3(
          Math.cos(midAngle) * (2.2 + (i % 3) * 0.55),
          Math.sin(midAngle) * (2.2 + (i % 3) * 0.55),
          zBurst
        ),
        rotSpeed: new THREE.Vector3(
          Math.sin(midAngle) * 1.4,
          Math.cos(midAngle) * 1.4,
          (i % 2 === 0 ? 1 : -1) * 0.9
        ),
      });
    }

    // Glowing Electric Orange Ring framing the circular logo
    const ringGeo = track(new THREE.TorusGeometry(R + 0.04, 0.022, 16, 128));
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

    const state = {
      spread: 0,
      ringScale: 1,
      groupX: isMobile ? 0 : 2.15,
      groupScale: isMobile ? 0.78 : 1,
      camZ: isMobile ? 9.5 : 7.8,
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
        ringScale: 1.9,
        groupX: 0,
        groupScale: 0.95,
        camZ: isMobile ? 9.8 : 7.4,
        opacity: 0.85,
        duration: 1.6,
        ease: 'power2.inOut',
      })
      .to(state, {
        spread: 1.2,
        ringScale: 2.4,
        groupX: isMobile ? 0 : -0.8,
        opacity: 0.42,
        duration: 3.4,
        ease: 'none',
      })
      .to(state, {
        spread: 0.5,
        ringScale: 1.35,
        groupX: isMobile ? 0 : 1.4,
        opacity: 0.85,
        duration: 1.4,
        ease: 'power1.inOut',
      })
      .to(state, {
        spread: 0,
        ringScale: 1.0,
        groupX: isMobile ? 0 : 2.15,
        groupScale: isMobile ? 0.78 : 1,
        camZ: isMobile ? 9.5 : 7.8,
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

      ambient.intensity = isLight ? 1.55 : 1.45;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      logoGroup.position.x = state.groupX;
      logoGroup.scale.setScalar(state.groupScale);
      camera.position.z = state.camZ;
      outerRing.scale.setScalar(state.ringScale);

      if (!reduce) {
        logoGroup.rotation.y = pointer.x * 0.24 + Math.sin(t * 0.45) * 0.06;
        logoGroup.rotation.x = pointer.y * 0.16 + Math.cos(t * 0.35) * 0.04;
        outerRing.rotation.z = t * 0.22;

        shards.forEach((s, idx) => {
          const floatWave = state.spread > 0.03 ? Math.sin(t * 1.1 + idx) * 0.14 * state.spread : 0;
          s.mesh.position.set(
            s.explodeDir.x * state.spread,
            s.explodeDir.y * state.spread + floatWave,
            s.explodeDir.z * state.spread
          );
          s.mesh.rotation.set(
            s.rotSpeed.x * state.spread,
            s.rotSpeed.y * state.spread,
            s.rotSpeed.z * state.spread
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
