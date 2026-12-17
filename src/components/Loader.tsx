'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';

const LINES = [
  'opening a new visual direction',
  'loading selected work',
  'connecting motion system',
  'initializing scroll interactions',
  'experience ready',
];

interface LoaderProps {
  onComplete: () => void;
}

export const Loader = ({ onComplete }: LoaderProps) => {
  useEffect(() => {
    const reduce = prefersReducedMotion();

    if (reduce) {
      onComplete();
      return;
    }

    const box = document.getElementById('loader-lines')!;
    const bar = document.getElementById('loader-bar')!;
    const pct = document.getElementById('loader-pct')!;

    LINES.forEach((line, i) => {
      setTimeout(() => {
        const el = document.createElement('div');
        el.innerHTML = `<b>→</b> ${line}`;
        el.style.opacity = '0';
        box.appendChild(el);
        gsap.to(el, { opacity: 1, x: 8, duration: 0.35 });
      }, i * 180);
    });

    let p = 0;
    const timer = setInterval(() => {
      p = Math.min(100, p + 4);
      bar.style.width = p + '%';
      pct.textContent = String(p).padStart(2, '0') + '%';
      if (p === 100) clearInterval(timer);
    }, 45);

    setTimeout(() => {
      gsap.to('#loader-overlay', {
        yPercent: -100,
        duration: 1,
        ease: 'power4.inOut',
        onComplete: () => onComplete(),
      });
    }, 1450);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      id="loader-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        background: 'var(--ink)',
        color: 'var(--paper)',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <div className="loader-inner">
        <div className="loader-top">
          <span>AKSHAY / 2026</span>
          <span id="loader-pct">00%</span>
        </div>

        <div className="loader-title">
          A different<br />
          <i>kind</i> of portfolio.
        </div>

        <div className="loader-lines" id="loader-lines" />

        <div className="loader-track">
          <span id="loader-bar" />
        </div>

        <div className="loader-foot">
          <span>digital experience / full stack / automation</span>
          <span>loading</span>
        </div>
      </div>
    </div>
  );
};
