'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';

interface LoaderProps {
  onComplete: () => void;
}

export const Loader = ({ onComplete }: LoaderProps) => {
  useEffect(() => {
    if (prefersReducedMotion()) {
      onComplete();
      return;
    }

    const tl = gsap.timeline();

    // GIF-like looping kinetic logo motion
    tl.fromTo(
      '.loader-logo-wrap',
      { scale: 0.72, opacity: 0, rotateY: -35 },
      { scale: 1, opacity: 1, rotateY: 0, duration: 0.55, ease: 'back.out(1.6)' }
    ).to('.loader-logo-img', {
      scale: 1.08,
      rotateZ: 4,
      duration: 0.28,
      yoyo: true,
      repeat: 3,
      ease: 'power2.inOut',
    });

    const exitTimer = setTimeout(() => {
      gsap.to('#loader-overlay', {
        yPercent: -100,
        duration: 0.85,
        ease: 'power4.inOut',
        onComplete: () => onComplete(),
      });
    }, 1450);

    return () => {
      tl.kill();
      clearTimeout(exitTimer);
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
        background: '#050505',
        display: 'grid',
        placeItems: 'center',
      }}
    >
      <div
        className="loader-logo-wrap"
        style={{
          position: 'relative',
          width: 176,
          height: 176,
          display: 'grid',
          placeItems: 'center',
          perspective: 900,
        }}
      >
        {/* Outer rotating orange energy ring */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: -14,
            borderRadius: '50%',
            border: '2px solid transparent',
            borderTopColor: '#FF4D1C',
            borderRightColor: '#FF6A32',
            animation: 'loaderSpin 1.1s linear infinite',
            boxShadow: '0 0 32px rgba(255, 77, 28, 0.45)',
          }}
        />
        {/* Inner counter-rotating dashed ring */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: -4,
            borderRadius: '50%',
            border: '1px dashed rgba(255, 106, 50, 0.55)',
            animation: 'loaderSpinReverse 1.8s linear infinite',
          }}
        />
        {/* Official Logo Only */}
        <img
          src="/brand/aksh-logo.jpg"
          alt="AKSH.DEV"
          width={156}
          height={156}
          className="loader-logo-img"
          style={{
            width: 156,
            height: 156,
            borderRadius: '50%',
            objectFit: 'cover',
            display: 'block',
            boxShadow: '0 0 50px rgba(255, 77, 28, 0.38)',
          }}
        />
      </div>

      <style>{`
        @keyframes loaderSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes loaderSpinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
      `}</style>
    </div>
  );
};
