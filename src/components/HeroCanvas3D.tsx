'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '@/lib/motion';
import { useTheme } from '@/components/ThemeProvider';

export const HeroCanvas3D = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = containerRef.current;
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
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 8.2 : 6.8);

    const ambient = new THREE.AmbientLight('#F5F1EB', 0.55);
    scene.add(ambient);

    const orangeLight = new THREE.PointLight('#FF4D1C', 32, 24);
    orangeLight.position.set(3.5, 3.2, 4);
    orangeLight.castShadow = true;
    scene.add(orangeLight);

    const warmLight = new THREE.PointLight('#FF6A32', 28, 22);
    warmLight.position.set(-4, -2.5, 3.5);
    scene.add(warmLight);

    const rimLight = new THREE.DirectionalLight('#F5F1EB', 1.3);
    rimLight.position.set(0, 5, -4);
    scene.add(rimLight);

    const root = new THREE.Group();
    scene.add(root);

    const coreGeo = new THREE.IcosahedronGeometry(1.42, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: themeRef.current === 'light' ? '#242424' : '#111111',
      metalness: 0.78,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreMesh.castShadow = true;
    coreMesh.receiveShadow = true;
    root.add(coreMesh);

    const cageGeo = new THREE.IcosahedronGeometry(1.88, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: '#FF4D1C',
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    root.add(cageMesh);

    // Glowing circular ring motif
    const ring1Geo = new THREE.TorusGeometry(2.48, 0.022, 16, 120);
    const ring1Mat = new THREE.MeshStandardMaterial({
      color: '#FF4D1C',
      emissive: '#FF4D1C',
      emissiveIntensity: 0.85,
      metalness: 0.8,
      roughness: 0.2,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI / 2.6, Math.PI / 6, 0);
    root.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.88, 0.014, 12, 120);
    const ring2Mat = new THREE.MeshStandardMaterial({
      color: '#FF6A32',
      emissive: '#FF6A32',
      emissiveIntensity: 0.55,
      transparent: true,
      opacity: 0.7,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI / 3.2, -Math.PI / 5, 0);
    root.add(ring2);

    const satGeo = new THREE.OctahedronGeometry(0.16, 0);
    const satMatPrimary = new THREE.MeshStandardMaterial({
      color: '#FF4D1C',
      emissive: '#FF4D1C',
      emissiveIntensity: 0.6,
      metalness: 0.6,
      roughness: 0.2,
    });
    const satMatWhite = new THREE.MeshStandardMaterial({
      color: '#F5F1EB',
      emissive: '#FF6A32',
      emissiveIntensity: 0.35,
      metalness: 0.6,
      roughness: 0.2,
    });

    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; yAmp: number }[] = [];
    for (let i = 0; i < 6; i++) {
      const mesh = new THREE.Mesh(satGeo, i % 2 === 0 ? satMatPrimary : satMatWhite);
      root.add(mesh);
      satellites.push({
        mesh,
        radius: 2.3 + (i % 3) * 0.35,
        speed: 0.45 + i * 0.12,
        offset: (i / 6) * Math.PI * 2,
        yAmp: 0.4 + (i % 2) * 0.35,
      });
    }

    const particleCount = isMobile ? 80 : 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 11;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: themeRef.current === 'light' ? '#151515' : '#F5F1EB',
      size: 0.036,
      transparent: true,
      opacity: 0.5,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();
      const isLight = themeRef.current === 'light';

      coreMat.color.set(isLight ? '#242424' : '#111111');
      particleMat.color.set(isLight ? '#151515' : '#F5F1EB');
      ambient.intensity = isLight ? 0.95 : 0.55;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      if (!reduce) {
        coreMesh.rotation.y = t * 0.28;
        coreMesh.rotation.x = t * 0.16;

        cageMesh.rotation.y = -t * 0.18;
        cageMesh.rotation.z = t * 0.12;

        ring1.rotation.z = t * 0.22;
        ring2.rotation.z = -t * 0.16;

        root.position.y = Math.sin(t * 1.1) * 0.16;
        root.rotation.y = pointer.x * 0.45;
        root.rotation.x = pointer.y * 0.3;

        satellites.forEach((s) => {
          const a = t * s.speed + s.offset;
          s.mesh.position.set(
            Math.cos(a) * s.radius,
            Math.sin(a * 1.3) * s.yAmp,
            Math.sin(a) * s.radius * 0.7
          );
          s.mesh.rotation.x = t * 1.2;
          s.mesh.rotation.y = t * 0.9;
        });

        particles.rotation.y = t * 0.03 + pointer.x * 0.08;
        particles.rotation.x = pointer.y * 0.05;
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      satGeo.dispose();
      satMatPrimary.dispose();
      satMatWhite.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" style={{ width: '100%', height: '100%', position: 'relative' }} />;
};
