'use client';
import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';
import { BrandLogo } from '@/components/BrandLogo';

const BOOT_LINES = [
  'initializing aksh.dev 3d studio',
  'loading live production projects',
  'connecting automation lab telemetry',
  'calibrating dark & light theme engine',
  'experience ready',
];

interface LoaderProps {
  onComplete: () => void;
}

export const Loader = ({ onComplete }: LoaderProps) => {
  const [pct, setPct] = useState(0);
  const [visibleLines, setVisibleLines] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      onComplete();
      return;
    }

    const lineTimers = BOOT_LINES.map((_, idx) =>
      setTimeout(() => setVisibleLines(idx + 1), idx * 165)
    );

    let progress = 0;
    const interval = setInterval(() => {
      progress = Math.min(100, progress + 5);
      setPct(progress);
      if (progress === 100) clearInterval(interval);
    }, 42);

    const exitTimer = setTimeout(() => {
      gsap.to('#loader-overlay', {
        yPercent: -100,
        duration: 0.85,
        ease: 'power4.inOut',
        onComplete: () => onComplete(),
      });
    }, 1200);

    return () => {
      lineTimers.forEach(clearTimeout);
      clearInterval(interval);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <div
      id="loader-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        background: '#050505',
        color: '#F5F1EB',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <div style={{ width: 'min(680px, 86vw)' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            font: '10px var(--mono)',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#A5A5A5',
            marginBottom: 24,
          }}
        >
          <BrandLogo size={38} showText />
          <span style={{ color: '#FF4D1C' }}>{String(pct).padStart(2, '0')}%</span>
        </div>

        <div
          style={{
            font: '700 clamp(2.3rem, 6.5vw, 5rem)/0.9 var(--serif)',
            letterSpacing: '-0.06em',
            textTransform: 'uppercase',
            marginBottom: 26,
          }}
        >
          Building <span style={{ color: '#FF4D1C', fontStyle: 'italic' }}>digital</span>
          <br />
          experiences.
        </div>

        <div style={{ font: '11px/2 var(--mono)', color: '#A5A5A5', minHeight: 112 }}>
          {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
            <div key={line}>
              <span style={{ color: i === BOOT_LINES.length - 1 ? '#FF4D1C' : '#FF6A32' }}>→ </span>
              {line}
            </div>
          ))}
        </div>

        <div style={{ height: 2, background: 'rgba(245,241,235,0.12)', overflow: 'hidden', marginTop: 14 }}>
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #FF4D1C, #FF6A32)',
              transition: 'width 0.08s linear',
            }}
          />
        </div>
      </div>
    </div>
  );
};
