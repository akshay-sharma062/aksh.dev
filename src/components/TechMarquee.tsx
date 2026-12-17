'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';

const ITEMS = [
  'NEXT.JS', 'REACT', 'GSAP', 'SHOPIFY', 'NODE.JS',
  'AUTOMATION', 'API INTEGRATION', 'FIGMA', 'TYPESCRIPT',
  'MONGODB', 'TAILWIND', 'FRAMER',
];

const Row = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 28,
      padding: '15px 14px',
      font: '10px var(--mono)',
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
    }}
  >
    {ITEMS.map((item, i) => (
      <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
        {item}
        <span style={{ fontSize: 15, color: 'var(--accent)', fontWeight: 400 }}>✳</span>
      </span>
    ))}
  </div>
);

export const TechMarquee = () => {
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const track = document.getElementById('marquee-track');
    if (!track || reduce) return;

    const row = track.firstElementChild as HTMLElement;
    if (!row) return;

    track.appendChild(row.cloneNode(true));

    const tween = gsap.to(track, {
      x: -row.offsetWidth,
      duration: 22,
      ease: 'none',
      repeat: -1,
    });

    const onEnter = () => tween.pause();
    const onLeave = () => tween.play();
    track.addEventListener('mouseenter', onEnter);
    track.addEventListener('mouseleave', onLeave);

    return () => {
      tween.kill();
      track.removeEventListener('mouseenter', onEnter);
      track.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div
      style={{
        overflow: 'hidden',
        background: 'var(--ink)',
        color: 'var(--paper)',
        borderBottom: '1px solid var(--ink)',
      }}
    >
      <div
        id="marquee-track"
        style={{ display: 'flex', width: 'max-content', willChange: 'transform' }}
      >
        <Row />
      </div>
    </div>
  );
};
