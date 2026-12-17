'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';

interface LoaderProps {
  onComplete: () => void;
}

const COLS = 6;
const ROWS = 4;
const CUBES = Array.from({ length: COLS * ROWS }, (_, i) => i);

export const Loader = ({ onComplete }: LoaderProps) => {
  useEffect(() => {
    if (prefersReducedMotion()) {
      onComplete();
      return;
    }

    const tl = gsap.timeline();

    // 1. GIF-like logo entrance & pulse
    tl.fromTo(
      '.loader-logo-wrap',
      { scale: 0.72, opacity: 0, rotateY: -30 },
      { scale: 1, opacity: 1, rotateY: 0, duration: 0.5, ease: 'back.out(1.6)' }
    )
      .to('.loader-logo-img', {
        scale: 1.07,
        duration: 0.25,
        yoyo: true,
        repeat: 2,
        ease: 'power2.inOut',
      })
      // 2. Fade out logo, then reveal website via 3D Cubes stagger flip
      .to('.loader-logo-wrap', {
        scale: 0.8,
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in',
      })
      .to(
        '.loader-cube',
        {
          scale: 0,
          rotateX: 90,
          rotateY: 45,
          opacity: 0,
          duration: 0.55,
          ease: 'power3.inOut',
          stagger: {
            amount: 0.45,
            grid: [ROWS, COLS],
            from: 'center',
          },
          onComplete: () => onComplete(),
        },
        '-=0.1'
      );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div
      id="loader-overlay"
      aria-label="Loading AKSH.DEV"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        display: 'grid',
        placeItems: 'center',
        perspective: 1200,
        pointerEvents: 'none',
      }}
    >
      {/* 3D Cubes Grid Curtain */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          gridTemplateColumns: `repeat(${COLS}, 1fr)`,
          gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {CUBES.map((i) => (
          <div
            key={i}
            className="loader-cube"
            style={{
              background: '#050505',
              border: '0.5px solid rgba(255, 77, 28, 0.14)',
              transformStyle: 'preserve-3d',
              willChange: 'transform, opacity',
            }}
          />
        ))}
      </div>

      {/* Official Logo Only */}
      <div
        className="loader-logo-wrap"
        style={{
          position: 'relative',
          zIndex: 2,
          width: 170,
          height: 170,
          display: 'grid',
          placeItems: 'center',
          perspective: 900,
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: -12,
            borderRadius: '50%',
            border: '2px solid transparent',
            borderTopColor: '#FF4D1C',
            borderRightColor: '#FF6A32',
            animation: 'loaderSpin 1.05s linear infinite',
            boxShadow: '0 0 30px rgba(255, 77, 28, 0.45)',
          }}
        />
        <img
          src="/brand/aksh-logo.jpg"
          alt="AKSH.DEV"
          width={154}
          height={154}
          className="loader-logo-img"
          style={{
            width: 154,
            height: 154,
            borderRadius: '50%',
            objectFit: 'cover',
            display: 'block',
            boxShadow: '0 0 46px rgba(255, 77, 28, 0.36)',
          }}
        />
      </div>

      <style>{`
        @keyframes loaderSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
