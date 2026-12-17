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
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2('#050505', 0.045);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 10.5 : 9.8);

    // Lighting
    const ambient = new THREE.AmbientLight('#F5F1EB', 0.5);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 2.1);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const coreLight = new THREE.PointLight('#FF4D1C', 44, 28);
    coreLight.position.set(0, 0, 2.2);
    scene.add(coreLight);

    const accentLight = new THREE.PointLight('#FF6A32', 26, 24);
    accentLight.position.set(-5, 2, -2);
    scene.add(accentLight);

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // ─── LAYER 1: MIDGROUND KINETIC CORE (Vertex-Morphing Architectural Sculpture) ───
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const chromeMat = track(
      new THREE.MeshPhysicalMaterial({
        color: '#0B0B0B',
        metalness: 0.92,
        roughness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        flatShading: true,
      })
    );

    const wireframeMat = track(
      new THREE.MeshBasicMaterial({
        color: '#FF4D1C',
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      })
    );

    const ringMat = track(
      new THREE.MeshStandardMaterial({
        color: '#FF4D1C',
        emissive: '#FF4D1C',
        emissiveIntensity: 1.7,
        metalness: 0.35,
        roughness: 0.2,
      })
    );

    // Signature AKSH.DEV Circular Orange Ring
    const ringGeo = track(new THREE.TorusGeometry(2.1, 0.028, 20, 160));
    const mainRing = new THREE.Mesh(ringGeo, ringMat);
    coreGroup.add(mainRing);

    const haloGeo = track(new THREE.TorusGeometry(2.45, 0.01, 12, 140));
    const haloMat = track(
      new THREE.MeshBasicMaterial({ color: '#FF6A32', transparent: true, opacity: 0.45 })
    );
    const haloRing = new THREE.Mesh(haloGeo, haloMat);
    coreGroup.add(haloRing);

    // Morphing Central Architectural Icosahedron (real vertex displacement!)
    const morphGeo = track(new THREE.IcosahedronGeometry(1.15, 1));
    const basePositions = Float32Array.from(morphGeo.attributes.position.array as Float32Array);
    const morphMesh = new THREE.Mesh(morphGeo, chromeMat);
    const morphWire = new THREE.Mesh(morphGeo, wireframeMat);
    morphWire.scale.setScalar(1.03);
    coreGroup.add(morphMesh, morphWire);

    // 8 Articulated Architectural Ribbons/Monoliths around the core
    const ribGeo = track(new THREE.BoxGeometry(0.32, 1.55, 0.22));
    const ribs: { mesh: THREE.Mesh; angle: number; radius: number; yOff: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(ribGeo, i % 2 === 0 ? chromeMat : wireframeMat);
      const angle = (i / 8) * Math.PI * 2;
      coreGroup.add(m);
      ribs.push({ mesh: m, angle, radius: 1.45, yOff: ((i % 3) - 1) * 0.35 });
    }

    // Network Connection Lines (physically connect the 8 ribs in Ch 05)
    const netPos = new Float32Array(8 * 4 * 3);
    const netGeo = track(new THREE.BufferGeometry());
    netGeo.setAttribute('position', new THREE.BufferAttribute(netPos, 3));
    const netMat = track(
      new THREE.LineBasicMaterial({ color: '#FF4D1C', transparent: true, opacity: 0 })
    );
    const netLines = new THREE.LineSegments(netGeo, netMat);
    coreGroup.add(netLines);

    // ─── LAYER 2: BACKGROUND ARCHITECTURAL MONOLITHS (Deep Spatial Scale) ───
    const bgGroup = new THREE.Group();
    scene.add(bgGroup);
    const bgPillarGeo = track(new THREE.BoxGeometry(0.85, 8.5, 0.85));
    const bgMat = track(
      new THREE.MeshStandardMaterial({ color: '#111111', metalness: 0.8, roughness: 0.25 })
    );
    for (let i = 0; i < 6; i++) {
      const p = new THREE.Mesh(bgPillarGeo, bgMat);
      const angle = (i / 6) * Math.PI * 2;
      p.position.set(Math.cos(angle) * 7.5, ((i % 2) - 0.5) * 2.5, -7 - (i % 3) * 2.5);
      p.rotation.y = angle;
      bgGroup.add(p);
    }

    // ─── LAYER 3: FOREGROUND METALLIC FRAGMENTS & PARTICLES ───
    const fgCount = isMobile ? 16 : 32;
    const fgGeo = track(new THREE.OctahedronGeometry(0.085, 0));
    const fgShards: { mesh: THREE.Mesh; baseX: number; baseY: number; baseZ: number; speed: number }[] = [];
    for (let i = 0; i < fgCount; i++) {
      const m = new THREE.Mesh(fgGeo, i % 3 === 0 ? ringMat : chromeMat);
      const bx = (Math.random() - 0.5) * 9;
      const by = (Math.random() - 0.5) * 6;
      const bz = 1.5 + Math.random() * 3.2;
      m.position.set(bx, by, bz);
      scene.add(m);
      fgShards.push({ mesh: m, baseX: bx, baseY: by, baseZ: bz, speed: 0.3 + Math.random() * 0.5 });
    }

    const pCount = isMobile ? 100 : 220;
    const pArr = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pArr[i * 3] = (Math.random() - 0.5) * 18;
      pArr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pArr[i * 3 + 2] = (Math.random() - 0.5) * 16 - 2;
    }
    const pGeo = track(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
    const pMat = track(
      new THREE.PointsMaterial({ color: '#FF4D1C', size: 0.042, transparent: true, opacity: 0.55 })
    );
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ─── MASTER REVERSIBLE 7-CHAPTER SCROLL CHOREOGRAPHY ───
    const state = {
      camX: 0,
      camY: 0,
      camZ: isMobile ? 10.5 : 9.8,
      fov: 44,
      ringScale: 1,
      spread: 0,
      vertexMorph: 0,
      wireOpacity: 0.25,
      solidMetalness: 0.92,
      netOpacity: 0,
      coreX: 0,
      coreScale: 1,
    };

    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
    });

    // Ch 01 -> Ch 02: Push camera physically through the orange ring into The Mind
    masterTl
      .to(state, {
        camZ: isMobile ? 6.2 : 4.2,
        ringScale: 2.85,
        fov: 50,
        spread: 0.5,
        coreX: isMobile ? 0 : 1.3,
        duration: 1.4,
        ease: 'power1.inOut',
      })
      // Ch 02 -> Ch 03: The Craft (wireframe & vertex morphing architecture)
      .to(state, {
        camX: isMobile ? 0 : -1.1,
        camZ: isMobile ? 7.4 : 6.0,
        fov: 46,
        ringScale: 1.45,
        spread: 1.2,
        vertexMorph: 1.0,
        wireOpacity: 0.85,
        coreX: isMobile ? 0 : -0.6,
        duration: 1.6,
        ease: 'power1.inOut',
      })
      // Ch 03 -> Ch 04: The Proof (exhibition gallery space, calm wide framing)
      .to(state, {
        camX: 0,
        camZ: isMobile ? 8.8 : 7.6,
        fov: 42,
        ringScale: 2.2,
        spread: 1.8,
        vertexMorph: 0.35,
        wireOpacity: 0.25,
        coreX: 0,
        coreScale: 0.82,
        duration: 2.2,
        ease: 'none',
      })
      // Ch 04 -> Ch 05: The System (digital nervous system + orange network trails)
      .to(state, {
        camX: isMobile ? 0 : 1.2,
        camY: 0.4,
        camZ: isMobile ? 7.8 : 6.4,
        ringScale: 1.5,
        spread: 1.6,
        vertexMorph: 0.7,
        netOpacity: 0.85,
        coreX: isMobile ? 0 : -1.2,
        coreScale: 1.0,
        duration: 1.5,
        ease: 'power1.inOut',
      })
      // Ch 05 -> Ch 06: The Person (calm circular frame)
      .to(state, {
        camX: 0,
        camY: 0,
        camZ: isMobile ? 8.2 : 6.8,
        ringScale: 1.35,
        spread: 0.4,
        vertexMorph: 0.1,
        netOpacity: 0,
        wireOpacity: 0.2,
        coreX: isMobile ? 0 : 1.4,
        duration: 1.3,
        ease: 'power1.inOut',
      })
      // Ch 06 -> Ch 07: The Next Chapter (reassembly & camera pull-back)
      .to(state, {
        camX: 0,
        camY: 0,
        camZ: isMobile ? 9.4 : 7.6,
        fov: 44,
        ringScale: 1.08,
        spread: 0,
        vertexMorph: 0,
        netOpacity: 0,
        wireOpacity: 0.3,
        coreX: isMobile ? 0 : 1.55,
        coreScale: 1,
        duration: 1.2,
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

      // Theme-aware atmosphere & materials
      fog.color.set(isLight ? '#F5F3EF' : '#050505');
      chromeMat.color.set(isLight ? '#181818' : '#0B0B0B');
      bgMat.color.set(isLight ? '#DCD6CC' : '#111111');
      ambient.intensity = isLight ? 1.15 : 0.5;
      keyLight.intensity = isLight ? 2.5 : 2.1;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Apply scroll-driven camera & core properties
      camera.position.set(
        state.camX + pointer.x * 0.35,
        state.camY - pointer.y * 0.25,
        state.camZ
      );
      if (Math.abs(camera.fov - state.fov) > 0.05) {
        camera.fov = state.fov;
        camera.updateProjectionMatrix();
      }
      camera.lookAt(state.coreX * 0.25, 0, 0);

      coreGroup.position.x = state.coreX;
      coreGroup.scale.setScalar(state.coreScale);

      wireframeMat.opacity = state.wireOpacity;
      mainRing.scale.setScalar(state.ringScale);
      haloRing.scale.setScalar(state.ringScale * 1.08);

      if (!reduce) {
        coreGroup.rotation.y = t * 0.14 + pointer.x * 0.25;
        mainRing.rotation.x = Math.sin(t * 0.4) * 0.22;
        mainRing.rotation.y = t * 0.22;
        haloRing.rotation.z = -t * 0.16;

        // Real vertex displacement on central sculpture
        const posAttr = morphGeo.attributes.position as THREE.BufferAttribute;
        const arr = posAttr.array as Float32Array;
        for (let i = 0; i < arr.length; i += 3) {
          const bx = basePositions[i];
          const by = basePositions[i + 1];
          const bz = basePositions[i + 2];
          const disp = 1 + state.vertexMorph * 0.45 * Math.sin(bx * 3 + by * 2 + t * 1.6);
          arr[i] = bx * disp;
          arr[i + 1] = by * disp;
          arr[i + 2] = bz * disp;
        }
        posAttr.needsUpdate = true;

        ribs.forEach((r, idx) => {
          const a = r.angle + t * 0.15 * (idx % 2 === 0 ? 1 : -1);
          const rad = r.radius + state.spread * 0.9;
          r.mesh.position.set(Math.cos(a) * rad, r.yOff + Math.sin(t + idx) * 0.18, Math.sin(a) * rad);
          r.mesh.rotation.set(t * 0.2 + idx, a, state.spread * 0.6);
        });

        netMat.opacity = state.netOpacity;
        if (state.netOpacity > 0.02) {
          const nAttr = netGeo.getAttribute('position') as THREE.BufferAttribute;
          let ptr = 0;
          for (let i = 0; i < ribs.length; i++) {
            const p1 = ribs[i].mesh.position;
            const p2 = ribs[(i + 1) % ribs.length].mesh.position;
            const p3 = ribs[(i + 3) % ribs.length].mesh.position;
            nAttr.setXYZ(ptr++, p1.x, p1.y, p1.z);
            nAttr.setXYZ(ptr++, p2.x, p2.y, p2.z);
            nAttr.setXYZ(ptr++, p1.x, p1.y, p1.z);
            nAttr.setXYZ(ptr++, p3.x, p3.y, p3.z);
          }
          nAttr.needsUpdate = true;
        }

        fgShards.forEach((s, i) => {
          s.mesh.position.y = s.baseY + Math.sin(t * s.speed + i) * 0.3;
          s.mesh.rotation.x = t * s.speed;
          s.mesh.rotation.y = t * 0.4;
        });

        bgGroup.rotation.y = t * 0.025 + pointer.x * 0.04;
        particles.rotation.y = t * 0.02;
      }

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
      }}
    />
  );
};

