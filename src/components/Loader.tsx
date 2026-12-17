'use client';
import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';

const BOOT_LINES = [
  'initializing obsidian 3d viewport',
  'hydrating selected works & archive',
  'connecting automation lab telemetry',
  'calibrating scroll choreography',
  'aksh.dev ready',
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
      setTimeout(() => setVisibleLines(idx + 1), idx * 170)
    );

    let progress = 0;
    const interval = setInterval(() => {
      progress = Math.min(100, progress + 5);
      setPct(progress);
      if (progress === 100) clearInterval(interval);
    }, 45);

    const exitTimer = setTimeout(() => {
      gsap.to('#loader-overlay', {
        yPercent: -100,
        duration: 0.9,
        ease: 'power4.inOut',
        onComplete: () => onComplete(),
      });
    }, 1250);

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
        background: '#080B12',
        color: '#F0F3F8',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <div style={{ width: 'min(680px, 86vw)' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            font: '10px var(--mono)',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--slate)',
            marginBottom: 20,
          }}
        >
          <span>AKSH.DEV // 3D STUDIO</span>
          <span style={{ color: 'var(--lime)' }}>{String(pct).padStart(2, '0')}%</span>
        </div>

        <div
          style={{
            font: '700 clamp(2.4rem, 7vw, 5.5rem)/0.88 var(--serif)',
            letterSpacing: '-0.06em',
            textTransform: 'uppercase',
            marginBottom: 28,
          }}
        >
          Beyond{' '}
          <span style={{ color: 'var(--lime)', fontStyle: 'italic' }}>ordinary</span>
          <br />
          digital craft.
        </div>

        <div style={{ font: '11px/2 var(--mono)', color: 'var(--slate)', minHeight: 112 }}>
          {BOOT_LINES.slice(0, visibleLines).map((line, i) => (
            <div key={line}>
              <span style={{ color: i === BOOT_LINES.length - 1 ? 'var(--lime)' : 'var(--violet)' }}>
                →{' '}
              </span>
              {line}
            </div>
          ))}
        </div>

        <div
          style={{
            height: 2,
            background: 'rgba(240,243,248,0.1)',
            overflow: 'hidden',
            marginTop: 14,
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              background: 'linear-gradient(90deg, var(--lime), var(--violet))',
              transition: 'width 0.08s linear',
            }}
          />
        </div>
      </div>
    </div>
  );
};
