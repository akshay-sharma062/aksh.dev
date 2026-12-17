'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';

export const Cursor = () => {
  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (coarse || prefersReducedMotion()) return;

    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    const dx = gsap.quickTo(dot, 'left', { duration: 0.08 });
    const dy = gsap.quickTo(dot, 'top', { duration: 0.08 });
    const rx = gsap.quickTo(ring, 'left', { duration: 0.28, ease: 'power3.out' });
    const ry = gsap.quickTo(ring, 'top', { duration: 0.28, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest('.proj-card, .vault-card')) {
        ring.textContent = 'VIEW';
        gsap.to(ring, {
          width: 64,
          height: 64,
          backgroundColor: '#C7F36B',
          borderColor: '#C7F36B',
          duration: 0.25,
        });
        gsap.to(dot, { opacity: 0, duration: 0.15 });
        return;
      }

      if (target.closest('a, button, .magnetic, [role="button"]')) {
        ring.textContent = '';
        gsap.to(ring, {
          width: 54,
          height: 54,
          backgroundColor: 'rgba(199,243,107,0.1)',
          borderColor: '#C7F36B',
          duration: 0.25,
        });
        gsap.to(dot, { opacity: 1, duration: 0.15 });
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('.proj-card, .vault-card, a, button, .magnetic, [role="button"]')) {
        ring.textContent = '';
        gsap.to(ring, {
          width: 38,
          height: 38,
          backgroundColor: 'transparent',
          borderColor: 'rgba(240, 243, 248, 0.45)',
          duration: 0.25,
        });
        gsap.to(dot, { opacity: 1, duration: 0.15 });
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseout', onOut, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  return (
    <>
      <div id="cursor-dot" aria-hidden="true" />
      <div id="cursor-ring" aria-hidden="true" />
    </>
  );
};
