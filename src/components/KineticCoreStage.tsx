'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/motion';
import { useTheme } from '@/components/ThemeProvider';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export const KineticCoreStage = () => {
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
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, window.innerWidth / Math.max(window.innerHeight, 1), 0.1, 100);
    camera.position.set(0, 0, isMobile ? 9.2 : 7.4);

    // Studio Lighting Rig
    const ambient = new THREE.AmbientLight('#F5F1EB', 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.0);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const orangeCoreLight = new THREE.PointLight('#FF4D1C', 42, 26);
    orangeCoreLight.position.set(0, 0, 2.5);
    scene.add(orangeCoreLight);

    const orbitLight = new THREE.PointLight('#FF6A32', 28, 22);
    orbitLight.position.set(-4, 2, 3);
    scene.add(orbitLight);

    const coreGroup = new THREE.Group();
    coreGroup.position.set(isMobile ? 0 : 1.7, 0, 0);
    scene.add(coreGroup);

    // 1. Polished Black Chrome Architectural Monolith Shards (6 interlocking pieces)
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: '#0B0B0B',
      metalness: 0.92,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    const monolithGeo = new THREE.BoxGeometry(0.62, 2.05, 0.42);
    const monoliths: { mesh: THREE.Mesh; basePos: THREE.Vector3; targetDir: THREE.Vector3; baseRot: THREE.Euler }[] = [];

    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const mesh = new THREE.Mesh(monolithGeo, chromeMat);
      const basePos = new THREE.Vector3(Math.cos(angle) * 0.65, Math.sin(angle) * 0.35, Math.sin(angle * 2) * 0.35);
      const baseRot = new THREE.Euler(angle * 0.35, angle, i * 0.4);
      mesh.position.copy(basePos);
      mesh.rotation.copy(baseRot);
      coreGroup.add(mesh);

      monoliths.push({
        mesh,
        basePos,
        targetDir: new THREE.Vector3(Math.cos(angle), Math.sin(angle), (i % 2 === 0 ? 1 : -1) * 0.65).normalize(),
        baseRot,
      });
    }

    // 2. Metallic Silver Ribbons (3 twisted orbital structures)
    const silverMat = new THREE.MeshStandardMaterial({
      color: '#D8D4CE',
      metalness: 0.9,
      roughness: 0.16,
    });
    const ribbonGeo = new THREE.TorusGeometry(1.75, 0.045, 16, 120, Math.PI * 1.35);
    const ribbons: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const ribbon = new THREE.Mesh(ribbonGeo, silverMat);
      ribbon.rotation.set(i * 1.05, i * 0.7, i * 0.5);
      coreGroup.add(ribbon);
      ribbons.push(ribbon);
    }

    // 3. Translucent Glass Architectural Planes (4 elements)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#F5F1EB',
      metalness: 0.1,
      roughness: 0.05,
      transparent: true,
      opacity: 0.22,
      clearcoat: 1.0,
    });
    const glassGeo = new THREE.OctahedronGeometry(0.45, 0);
    const glassPieces: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const gp = new THREE.Mesh(glassGeo, glassMat);
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      gp.position.set(Math.cos(a) * 1.45, Math.sin(a) * 1.45, 0.4);
      coreGroup.add(gp);
      glassPieces.push(gp);
    }

    // 4. Illuminated Circular Orange Ring (Signature AKSH.DEV Logo Motif)
    const orangeRingGeo = new THREE.TorusGeometry(2.15, 0.032, 20, 160);
    const orangeRingMat = new THREE.MeshStandardMaterial({
      color: '#FF4D1C',
      emissive: '#FF4D1C',
      emissiveIntensity: 1.6,
      metalness: 0.4,
      roughness: 0.2,
    });
    const orangeRing = new THREE.Mesh(orangeRingGeo, orangeRingMat);
    coreGroup.add(orangeRing);

    const outerHaloGeo = new THREE.TorusGeometry(2.38, 0.012, 12, 160);
    const outerHaloMat = new THREE.MeshBasicMaterial({
      color: '#FF6A32',
      transparent: true,
      opacity: 0.55,
    });
    const outerHalo = new THREE.Mesh(outerHaloGeo, outerHaloMat);
    coreGroup.add(outerHalo);

    // 5. Floating Fragments & Network Connection Lines (for Scene 04 Automation)
    const fragCount = isMobile ? 10 : 18;
    const fragGeo = new THREE.TetrahedronGeometry(0.09, 0);
    const fragMat = new THREE.MeshStandardMaterial({
      color: '#FF4D1C',
      emissive: '#FF4D1C',
      emissiveIntensity: 0.9,
      metalness: 0.7,
      roughness: 0.2,
    });
    const fragments: { mesh: THREE.Mesh; angle: number; radius: number; speed: number; yOff: number }[] = [];
    for (let i = 0; i < fragCount; i++) {
      const m = new THREE.Mesh(fragGeo, fragMat);
      coreGroup.add(m);
      fragments.push({
        mesh: m,
        angle: (i / fragCount) * Math.PI * 2,
        radius: 2.35 + (i % 4) * 0.4,
        speed: 0.25 + (i % 5) * 0.08,
        yOff: ((i % 3) - 1) * 0.85,
      });
    }

    // Network Lines connecting monoliths & fragments in Automation scene
    const linePositions = new Float32Array(6 * 6 * 3);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: '#FF4D1C',
      transparent: true,
      opacity: 0,
    });
    const networkLines = new THREE.LineSegments(lineGeo, lineMat);
    coreGroup.add(networkLines);

    // Scroll-driven choreography state (controlled by GSAP ScrollTrigger)
    const scrollState = {
      spread: 0,
      ringScale: 1,
      coreX: isMobile ? 0 : 1.7,
      coreY: 0,
      camZ: isMobile ? 9.2 : 7.4,
      networkOpacity: 0,
      coreOpacity: 1,
    };

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        const p = self.progress;
        // Scene 01 Hero (0 - 0.14) -> Scene 02 Transform (0.14 - 0.30) -> Scene 03 Portal (0.30 - 0.55)
        // -> Scene 04 Automation Network (0.55 - 0.78) -> Scene 05 Contact Unified (0.78 - 1.0)
        if (p < 0.18) {
          const t = p / 0.18;
          scrollState.spread = gsap.utils.interpolate(0, 0.9, t);
          scrollState.ringScale = gsap.utils.interpolate(1, 1.35, t);
          scrollState.coreX = gsap.utils.interpolate(isMobile ? 0 : 1.7, isMobile ? 0 : 0.6, t);
          scrollState.camZ = gsap.utils.interpolate(isMobile ? 9.2 : 7.4, isMobile ? 8.2 : 5.8, t);
          scrollState.networkOpacity = 0;
          scrollState.coreOpacity = 1;
        } else if (p < 0.48) {
          // Scene 03: Project Portal expansion
          const t = (p - 0.18) / 0.3;
          scrollState.spread = gsap.utils.interpolate(0.9, 1.85, t);
          scrollState.ringScale = gsap.utils.interpolate(1.35, 2.75, t);
          scrollState.coreX = gsap.utils.interpolate(isMobile ? 0 : 0.6, 0, t);
          scrollState.camZ = gsap.utils.interpolate(isMobile ? 8.2 : 5.8, isMobile ? 6.5 : 3.2, t);
          scrollState.networkOpacity = 0;
          scrollState.coreOpacity = gsap.utils.interpolate(1, 0.38, t);
        } else if (p < 0.78) {
          // Scene 04: Automation Network
          const t = (p - 0.48) / 0.3;
          scrollState.spread = gsap.utils.interpolate(1.85, 1.65, t);
          scrollState.ringScale = gsap.utils.interpolate(2.75, 1.55, t);
          scrollState.coreX = gsap.utils.interpolate(0, isMobile ? 0 : -1.5, t);
          scrollState.camZ = gsap.utils.interpolate(isMobile ? 6.5 : 3.2, isMobile ? 8.6 : 6.6, t);
          scrollState.networkOpacity = Math.sin(Math.min(1, t * 1.4) * Math.PI * 0.5) * 0.85;
          scrollState.coreOpacity = gsap.utils.interpolate(0.38, 0.72, t);
        } else {
          // Scene 05: Return to unified form for Contact
          const t = (p - 0.78) / 0.22;
          scrollState.spread = gsap.utils.interpolate(1.65, 0, t);
          scrollState.ringScale = gsap.utils.interpolate(1.55, 1.05, t);
          scrollState.coreX = gsap.utils.interpolate(isMobile ? 0 : -1.5, isMobile ? 0 : 1.55, t);
          scrollState.camZ = gsap.utils.interpolate(isMobile ? 8.6 : 6.6, isMobile ? 9.0 : 7.3, t);
          scrollState.networkOpacity = gsap.utils.interpolate(0.85, 0, t);
          scrollState.coreOpacity = gsap.utils.interpolate(0.72, 1, t);
        }
      },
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

      chromeMat.color.set(isLight ? '#181818' : '#0B0B0B');
      silverMat.color.set(isLight ? '#555555' : '#D8D4CE');
      ambient.intensity = isLight ? 1.15 : 0.55;
      keyLight.intensity = isLight ? 2.4 : 2.0;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      coreGroup.position.x += (scrollState.coreX - coreGroup.position.x) * 0.08;
      camera.position.z += (scrollState.camZ - camera.position.z) * 0.08;

      if (!reduce) {
        coreGroup.rotation.y = t * 0.18 + pointer.x * 0.35;
        coreGroup.rotation.x = Math.sin(t * 0.35) * 0.12 + pointer.y * 0.25;

        orbitLight.position.set(Math.cos(t * 0.9) * 3.8, Math.sin(t * 0.7) * 2.5, 3);

        monoliths.forEach((m, idx) => {
          m.mesh.position.copy(m.basePos).addScaledVector(m.targetDir, scrollState.spread);
          m.mesh.rotation.x = m.baseRot.x + t * 0.12 + scrollState.spread * 0.4;
          m.mesh.rotation.y = m.baseRot.y + t * 0.15 * (idx % 2 === 0 ? 1 : -1);
        });

        ribbons.forEach((r, idx) => {
          r.rotation.z = t * (0.22 + idx * 0.08) * (idx % 2 === 0 ? 1 : -1);
          const rScale = 1 + scrollState.spread * 0.25;
          r.scale.set(rScale, rScale, rScale);
        });

        glassPieces.forEach((g, idx) => {
          g.rotation.x = t * 0.35 + idx;
          g.rotation.y = t * 0.28;
        });

        orangeRing.scale.setScalar(scrollState.ringScale);
        orangeRing.rotation.x = Math.sin(t * 0.4) * 0.25;
        orangeRing.rotation.y = t * 0.22;

        outerHalo.scale.setScalar(scrollState.ringScale * 1.06);
        outerHalo.rotation.z = -t * 0.18;

        fragments.forEach((f) => {
          const a = t * f.speed + f.angle;
          const rad = f.radius + scrollState.spread * 0.55;
          f.mesh.position.set(Math.cos(a) * rad, f.yOff + Math.sin(t + f.angle) * 0.25, Math.sin(a) * rad * 0.65);
          f.mesh.rotation.x = t * 0.9;
          f.mesh.rotation.y = t * 0.7;
        });

        // Update network lines between monoliths
        lineMat.opacity = scrollState.networkOpacity;
        if (scrollState.networkOpacity > 0.02) {
          const posAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
          let ptr = 0;
          for (let i = 0; i < monoliths.length; i++) {
            const a = monoliths[i].mesh.position;
            const b = monoliths[(i + 1) % monoliths.length].mesh.position;
            const c = monoliths[(i + 2) % monoliths.length].mesh.position;
            posAttr.setXYZ(ptr++, a.x, a.y, a.z);
            posAttr.setXYZ(ptr++, b.x, b.y, b.z);
            posAttr.setXYZ(ptr++, a.x, a.y, a.z);
            posAttr.setXYZ(ptr++, c.x, c.y, c.z);
          }
          posAttr.needsUpdate = true;
        }
      }

      container.style.opacity = String(scrollState.coreOpacity);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      st.kill();
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      monolithGeo.dispose();
      chromeMat.dispose();
      ribbonGeo.dispose();
      silverMat.dispose();
      glassGeo.dispose();
      glassMat.dispose();
      orangeRingGeo.dispose();
      orangeRingMat.dispose();
      outerHaloGeo.dispose();
      outerHaloMat.dispose();
      fragGeo.dispose();
      fragMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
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
        transition: 'opacity 0.25s ease',
      }}
    />
  );
};

