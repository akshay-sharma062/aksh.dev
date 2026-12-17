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
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0.1, isMobile ? 8.8 : 7.0);

    // Studio Lighting Rig
    const ambient = new THREE.AmbientLight('#F5F1EB', 0.6);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.2);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const orangeCoreLight = new THREE.PointLight('#FF4D1C', 40, 26);
    orangeCoreLight.position.set(0, 0.2, 2.8);
    scene.add(orangeCoreLight);

    const rimLight = new THREE.PointLight('#FF6A32', 26, 22);
    rimLight.position.set(-4, 2, 3);
    scene.add(rimLight);

    // Shared Materials
    const chromeMat = new THREE.MeshPhysicalMaterial({
      color: '#0D0D0D',
      metalness: 0.92,
      roughness: 0.12,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });

    const silverMat = new THREE.MeshStandardMaterial({
      color: '#D8D4CE',
      metalness: 0.88,
      roughness: 0.18,
    });

    const visorMat = new THREE.MeshPhysicalMaterial({
      color: '#050505',
      metalness: 0.2,
      roughness: 0.05,
      transparent: true,
      opacity: 0.85,
      clearcoat: 1.0,
    });

    const orangeEmissiveMat = new THREE.MeshStandardMaterial({
      color: '#FF4D1C',
      emissive: '#FF4D1C',
      emissiveIntensity: 1.8,
      metalness: 0.3,
      roughness: 0.2,
    });

    const haloMat = new THREE.MeshBasicMaterial({
      color: '#FF6A32',
      transparent: true,
      opacity: 0.55,
    });

    const disposables: { dispose: () => void }[] = [
      chromeMat,
      silverMat,
      visorMat,
      orangeEmissiveMat,
      haloMat,
    ];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.push(g);
      return g;
    };

    // Root Robot Group
    const robotGroup = new THREE.Group();
    robotGroup.position.set(isMobile ? 0 : 1.75, -0.1, 0);
    scene.add(robotGroup);

    // ─── HEAD GROUP ───
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.38, 0);
    robotGroup.add(headGroup);

    const headMain = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 0.72, 0.82)), chromeMat);
    headGroup.add(headMain);

    const headCrown = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.55, 0.14, 0.74)), silverMat);
    headCrown.position.set(0, 0.4, 0);
    headGroup.add(headCrown);

    const visor = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.84, 0.28, 0.12)), visorMat);
    visor.position.set(0, 0.03, 0.39);
    headGroup.add(visor);

    const eyeGeo = trackGeo(new THREE.BoxGeometry(0.22, 0.075, 0.05));
    const leftEye = new THREE.Mesh(eyeGeo, orangeEmissiveMat);
    leftEye.position.set(-0.2, 0.03, 0.45);
    const rightEye = new THREE.Mesh(eyeGeo, orangeEmissiveMat);
    rightEye.position.set(0.2, 0.03, 0.45);
    headGroup.add(leftEye, rightEye);

    const earGeo = trackGeo(new THREE.CylinderGeometry(0.14, 0.14, 0.1, 16));
    const leftEar = new THREE.Mesh(earGeo, silverMat);
    leftEar.rotation.z = Math.PI / 2;
    leftEar.position.set(-0.52, 0.02, 0);
    const rightEar = new THREE.Mesh(earGeo, silverMat);
    rightEar.rotation.z = Math.PI / 2;
    rightEar.position.set(0.52, 0.02, 0);
    headGroup.add(leftEar, rightEar);

    const antennaGeo = trackGeo(new THREE.CylinderGeometry(0.02, 0.03, 0.38, 10));
    const antenna = new THREE.Mesh(antennaGeo, silverMat);
    antenna.position.set(0.35, 0.52, -0.1);
    const antennaTip = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.05, 12, 12)), orangeEmissiveMat);
    antennaTip.position.set(0.35, 0.72, -0.1);
    headGroup.add(antenna, antennaTip);

    // Neck
    const neck = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.2, 0.24, 0.28, 16)), silverMat);
    neck.position.set(0, 0.92, 0);
    robotGroup.add(neck);

    // ─── TORSO & CHEST REACTOR ───
    const torsoGroup = new THREE.Group();
    torsoGroup.position.set(0, 0.25, 0);
    robotGroup.add(torsoGroup);

    const chest = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.36, 1.15, 0.78)), chromeMat);
    torsoGroup.add(chest);

    const chestTrim = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.44, 0.22, 0.82)), silverMat);
    chestTrim.position.set(0, 0.44, 0);
    torsoGroup.add(chestTrim);

    // Signature AKSH.DEV Glowing Orange Chest Reactor Ring
    const chestRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.26, 0.035, 16, 64)), orangeEmissiveMat);
    chestRing.position.set(0, 0.06, 0.42);
    const chestCore = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.11, 16, 16)), orangeEmissiveMat);
    chestCore.position.set(0, 0.06, 0.4);
    torsoGroup.add(chestRing, chestCore);

    const waist = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.42, 0.32, 0.45, 16)), silverMat);
    waist.position.set(0, -0.78, 0);
    torsoGroup.add(waist);

    // Hover Thruster Base Ring
    const thrusterRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(0.48, 0.03, 14, 48)), orangeEmissiveMat);
    thrusterRing.rotation.x = Math.PI / 2;
    thrusterRing.position.set(0, -1.1, 0);
    torsoGroup.add(thrusterRing);

    // ─── ARTICULATED ARMS ───
    const buildArm = (side: -1 | 1) => {
      const armGroup = new THREE.Group();
      armGroup.position.set(side * 0.96, 0.56, 0);

      const shoulder = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.26, 18, 18)), silverMat);
      armGroup.add(shoulder);

      const upperArm = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.28, 0.62, 0.28)), chromeMat);
      upperArm.position.set(0, -0.42, 0);
      armGroup.add(upperArm);

      const elbow = new THREE.Mesh(trackGeo(new THREE.SphereGeometry(0.16, 14, 14)), orangeEmissiveMat);
      elbow.position.set(0, -0.76, 0);
      armGroup.add(elbow);

      const forearm = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.58, 0.26)), silverMat);
      forearm.position.set(0, -1.1, 0.08);
      forearm.rotation.x = -0.22;
      armGroup.add(forearm);

      robotGroup.add(armGroup);
      return armGroup;
    };

    const leftArm = buildArm(-1);
    const rightArm = buildArm(1);

    // ─── PORTAL / HALO ORBIT RING AROUND ROBOT ───
    const portalRing = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.25, 0.026, 18, 140)), orangeEmissiveMat);
    robotGroup.add(portalRing);

    const outerHalo = new THREE.Mesh(trackGeo(new THREE.TorusGeometry(2.55, 0.012, 12, 140)), haloMat);
    robotGroup.add(outerHalo);

    // Floating Data/Matrix Shards
    const fragCount = isMobile ? 10 : 18;
    const fragGeo = trackGeo(new THREE.OctahedronGeometry(0.08, 0));
    const fragments: { mesh: THREE.Mesh; angle: number; radius: number; speed: number; yOff: number }[] = [];
    for (let i = 0; i < fragCount; i++) {
      const m = new THREE.Mesh(fragGeo, orangeEmissiveMat);
      robotGroup.add(m);
      fragments.push({
        mesh: m,
        angle: (i / fragCount) * Math.PI * 2,
        radius: 2.3 + (i % 3) * 0.45,
        speed: 0.28 + (i % 4) * 0.08,
        yOff: ((i % 5) - 2) * 0.55,
      });
    }

    // Network Lines for Automation Scene
    const partsToConnect = [headGroup, torsoGroup, leftArm, rightArm];
    const linePositions = new Float32Array(partsToConnect.length * 4 * 3);
    const lineGeo = trackGeo(new THREE.BufferGeometry());
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: '#FF4D1C',
      transparent: true,
      opacity: 0,
    });
    disposables.push(lineMat);
    const networkLines = new THREE.LineSegments(lineGeo, lineMat);
    robotGroup.add(networkLines);

    // Scroll-Driven 5-Scene State
    const scrollState = {
      spread: 0,
      ringScale: 1,
      coreX: isMobile ? 0 : 1.75,
      camZ: isMobile ? 8.8 : 7.0,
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
        if (p < 0.18) {
          const t = p / 0.18;
          scrollState.spread = gsap.utils.interpolate(0, 0.45, t);
          scrollState.ringScale = gsap.utils.interpolate(1, 1.35, t);
          scrollState.coreX = gsap.utils.interpolate(isMobile ? 0 : 1.75, isMobile ? 0 : 0.65, t);
          scrollState.camZ = gsap.utils.interpolate(isMobile ? 8.8 : 7.0, isMobile ? 8.0 : 5.8, t);
          scrollState.networkOpacity = 0;
          scrollState.coreOpacity = 1;
        } else if (p < 0.48) {
          // Scene 03: Portal expansion into Selected Work
          const t = (p - 0.18) / 0.3;
          scrollState.spread = gsap.utils.interpolate(0.45, 1.15, t);
          scrollState.ringScale = gsap.utils.interpolate(1.35, 2.7, t);
          scrollState.coreX = gsap.utils.interpolate(isMobile ? 0 : 0.65, 0, t);
          scrollState.camZ = gsap.utils.interpolate(isMobile ? 8.0 : 5.8, isMobile ? 6.5 : 3.5, t);
          scrollState.networkOpacity = 0;
          scrollState.coreOpacity = gsap.utils.interpolate(1, 0.32, t);
        } else if (p < 0.78) {
          // Scene 04: Automation Network
          const t = (p - 0.48) / 0.3;
          scrollState.spread = gsap.utils.interpolate(1.15, 0.95, t);
          scrollState.ringScale = gsap.utils.interpolate(2.7, 1.45, t);
          scrollState.coreX = gsap.utils.interpolate(0, isMobile ? 0 : -1.55, t);
          scrollState.camZ = gsap.utils.interpolate(isMobile ? 6.5 : 3.5, isMobile ? 8.4 : 6.6, t);
          scrollState.networkOpacity = Math.sin(Math.min(1, t * 1.4) * Math.PI * 0.5) * 0.85;
          scrollState.coreOpacity = gsap.utils.interpolate(0.32, 0.78, t);
        } else {
          // Scene 05: Unified Robot returns for Contact
          const t = (p - 0.78) / 0.22;
          scrollState.spread = gsap.utils.interpolate(0.95, 0, t);
          scrollState.ringScale = gsap.utils.interpolate(1.45, 1.05, t);
          scrollState.coreX = gsap.utils.interpolate(isMobile ? 0 : -1.55, isMobile ? 0 : 1.55, t);
          scrollState.camZ = gsap.utils.interpolate(isMobile ? 8.4 : 6.6, isMobile ? 8.8 : 7.2, t);
          scrollState.networkOpacity = gsap.utils.interpolate(0.85, 0, t);
          scrollState.coreOpacity = gsap.utils.interpolate(0.78, 1, t);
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

      chromeMat.color.set(isLight ? '#181818' : '#0D0D0D');
      silverMat.color.set(isLight ? '#5A5A5A' : '#D8D4CE');
      ambient.intensity = isLight ? 1.1 : 0.6;
      keyLight.intensity = isLight ? 2.5 : 2.2;

      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      robotGroup.position.x += (scrollState.coreX - robotGroup.position.x) * 0.08;
      camera.position.z += (scrollState.camZ - camera.position.z) * 0.08;

      if (!reduce) {
        // Hover breathing & subtle body turn
        robotGroup.position.y = -0.1 + Math.sin(t * 1.35) * 0.14;
        robotGroup.rotation.y = Math.sin(t * 0.4) * 0.18 + pointer.x * 0.25;

        // Head looks toward mouse cursor
        headGroup.rotation.y = pointer.x * 0.45;
        headGroup.rotation.x = pointer.y * 0.25;
        headGroup.position.y = 1.38 + scrollState.spread * 0.45;

        // Arms sway & separate during scroll transformation
        leftArm.position.x = -0.96 - scrollState.spread * 0.65;
        rightArm.position.x = 0.96 + scrollState.spread * 0.65;
        leftArm.rotation.z = 0.08 + Math.sin(t * 1.4) * 0.08 + scrollState.spread * 0.25;
        rightArm.rotation.z = -0.08 - Math.sin(t * 1.4) * 0.08 - scrollState.spread * 0.25;
        leftArm.rotation.x = Math.cos(t * 1.1) * 0.12;
        rightArm.rotation.x = -Math.cos(t * 1.1) * 0.12;

        // Chest ring pulse
        chestRing.rotation.z = t * 0.9;

        // Portal ring choreography
        portalRing.scale.setScalar(scrollState.ringScale);
        portalRing.rotation.y = t * 0.28;
        portalRing.rotation.x = Math.sin(t * 0.45) * 0.22;

        outerHalo.scale.setScalar(scrollState.ringScale * 1.07);
        outerHalo.rotation.z = -t * 0.2;

        fragments.forEach((f) => {
          const a = t * f.speed + f.angle;
          const rad = f.radius + scrollState.spread * 0.5;
          f.mesh.position.set(
            Math.cos(a) * rad,
            f.yOff + Math.sin(t + f.angle) * 0.22,
            Math.sin(a) * rad * 0.6
          );
          f.mesh.rotation.x = t * 0.8;
          f.mesh.rotation.y = t * 0.6;
        });

        lineMat.opacity = scrollState.networkOpacity;
        if (scrollState.networkOpacity > 0.02) {
          const posAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
          let ptr = 0;
          for (let i = 0; i < partsToConnect.length; i++) {
            const a = partsToConnect[i].position;
            const b = partsToConnect[(i + 1) % partsToConnect.length].position;
            posAttr.setXYZ(ptr++, a.x, a.y, a.z);
            posAttr.setXYZ(ptr++, b.x, b.y, b.z);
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
        transition: 'opacity 0.25s ease',
      }}
    />
  );
};
