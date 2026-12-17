'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { prefersReducedMotion } from '@/lib/motion';
import { useTheme } from '@/components/ThemeProvider';

export const ContactCanvas3D = () => {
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
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.set(0, 0, 5.2);

    const ambient = new THREE.AmbientLight('#F5F1EB', 0.5);
    scene.add(ambient);

    const pLight1 = new THREE.PointLight('#FF4D1C', 28, 18);
    pLight1.position.set(3, 3, 3);
    scene.add(pLight1);

    const pLight2 = new THREE.PointLight('#FF6A32', 24, 18);
    pLight2.position.set(-3, -2, 3);
    scene.add(pLight2);

    const knotGeo = new THREE.TorusKnotGeometry(1.15, 0.34, 140, 24);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: '#111111',
      metalness: 0.78,
      roughness: 0.16,
      clearcoat: 1,
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    scene.add(knot);

    const wireGeo = new THREE.TorusKnotGeometry(1.18, 0.36, 72, 14);
    const wireMat = new THREE.MeshBasicMaterial({
      color: '#FF4D1C',
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    scene.add(wire);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: MouseEvent) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / Math.max(container.clientHeight, 1);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      const t = clock.getElapsedTime();
      const isLight = themeRef.current === 'light';
      knotMat.color.set(isLight ? '#242424' : '#111111');
      ambient.intensity = isLight ? 0.9 : 0.5;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      if (!reduce) {
        knot.rotation.y = t * 0.32 + pointer.x * 0.4;
        knot.rotation.x = t * 0.22 + pointer.y * 0.3;
        wire.rotation.copy(knot.rotation);
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      knotGeo.dispose();
      knotMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} aria-hidden="true" style={{ width: '100%', height: '100%' }} />;
};
