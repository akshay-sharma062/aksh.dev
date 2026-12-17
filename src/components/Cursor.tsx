'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';

export const Cursor = () => {
  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (coarse) return;

    const dot = document.getElementById('cursor-dot');
    const ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    const dx = gsap.quickTo(dot, 'left', { duration: 0.08 });
    const dy = gsap.quickTo(dot, 'top', { duration: 0.08 });
    const rx = gsap.quickTo(ring, 'left', { duration: 0.3, ease: 'power3.out' });
    const ry = gsap.quickTo(ring, 'top', { duration: 0.3, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      dx(e.clientX); dy(e.clientY);
      rx(e.clientX); ry(e.clientY);
    };
    window.addEventListener('mousemove', onMove);

    const hoverEls = document.querySelectorAll('a, button, .skill-card, .project, .auto-card, .btn-ref');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () =>
        gsap.to(ring, { scale: 1.65, duration: 0.3, borderColor: '#f15b2a' })
      );
      el.addEventListener('mouseleave', () =>
        gsap.to(ring, { scale: 1, duration: 0.3, borderColor: '#151412' })
      );
    });

    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <div id="cursor-dot" />
      <div id="cursor-ring" />
    </>
  );
};
