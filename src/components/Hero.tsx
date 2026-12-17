'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollPct(Math.min(100, Math.round((window.scrollY / max) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const root = heroRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.from('.hero-studio-label', { y: 20, opacity: 0, duration: 0.65 })
        .from(
          '.hero-char',
          {
            y: 100,
            opacity: 0,
            rotateX: -75,
            transformOrigin: 'center bottom',
            stagger: 0.024,
            duration: 0.95,
          },
          '-=0.3'
        )
        .from('.hero-support', { y: 26, opacity: 0, duration: 0.75 }, '-=0.45')
        .from('.hero-cta-row', { y: 22, opacity: 0, duration: 0.65 }, '-=0.4')
        .from('.hero-bottom-meta', { y: 18, opacity: 0, duration: 0.6 }, '-=0.35');
    }, root);

    return () => ctx.revert();
  }, []);

  const renderChars = (word: string, accent?: boolean) =>
    word.split('').map((ch, idx) => (
      <span
        key={`${word}-${idx}`}
        className="hero-char"
        style={{
          display: 'inline-block',
          color: accent ? 'var(--accent)' : 'inherit',
        }}
      >
        {ch === ' ' ? '\u00A0' : ch}
      </span>
    ));

  const ringCircumference = 2 * Math.PI * 18;

  return (
    <section
      id="top"
      ref={heroRef}
      style={{
        minHeight: '100svh',
        padding: '110px 4vw 48px',
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        borderBottom: '1px solid var(--line)',
      }}
    >
      {/* Top Coordinates & Telemetry Bar */}
      <div
        className="hero-studio-label"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          font: '500 10px var(--mono)',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--slate)',
        }}
      >
        <span style={{ color: 'var(--accent)' }}>
          INDEPENDENT CREATIVE TECHNOLOGY STUDIO
        </span>
        <span className="hero-coords">26.9124° N · 75.7873° E // KINETIC CORE</span>
      </div>

      {/* Main Editorial Centerpiece */}
      <div style={{ maxWidth: 820, margin: 'auto 0', padding: '40px 0' }}>
        <h1
          style={{
            font: '700 clamp(3.6rem, 8.6vw, 8.2rem)/0.86 var(--serif)',
            letterSpacing: '-0.065em',
            textTransform: 'uppercase',
            margin: '0 0 26px',
            color: 'var(--ice)',
          }}
        >
          <span style={{ display: 'block' }}>{renderChars('WE BUILD')}</span>
          <span style={{ display: 'block' }}>{renderChars("WHAT'S NEXT.", true)}</span>
        </h1>

        <p
          className="hero-support"
          style={{
            fontSize: 'clamp(1rem, 1.35vw, 1.25rem)',
            lineHeight: 1.65,
            color: 'var(--slate)',
            maxWidth: 520,
            margin: '0 0 36px',
          }}
        >
          Creative engineering. Immersive digital experiences. Intelligent systems.
        </p>

        <div className="hero-cta-row" style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          <a
            href="#work"
            className="magnetic"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '16px 26px',
              borderRadius: 999,
              background: 'var(--accent)',
              color: '#FFFFFF',
              font: '600 11px var(--mono)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              boxShadow: '0 14px 36px rgba(255, 77, 28, 0.34)',
            }}
          >
            EXPLORE THE EXPERIENCE
            <ArrowDownRight size={15} />
          </a>
        </div>
      </div>

      {/* Bottom Studio Identity + Circular Orange Progress Ring */}
      <div
        className="hero-bottom-meta"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 20,
          paddingTop: 20,
          borderTop: '1px solid var(--line)',
        }}
      >
        <div>
          <div style={{ font: '700 14px var(--serif)', letterSpacing: '0.02em', color: 'var(--ice)' }}>
            AKSHAY SHARMA <span style={{ color: 'var(--accent)' }}>{'// AKSH.DEV'}</span>
          </div>
          <div style={{ font: '400 11px var(--mono)', color: 'var(--slate)', marginTop: 4 }}>
            Creative Developer / Full Stack Engineer / Automation Specialist
          </div>
        </div>

        {/* Animated Orange Circular Progress Indicator */}
        <a
          href="#work"
          aria-label="Scroll to Selected Work"
          style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}
        >
          <span style={{ font: '500 10px var(--mono)', letterSpacing: '0.14em', color: 'var(--slate)' }}>
            SCROLL TO TRANSFORM
          </span>
          <div style={{ position: 'relative', width: 44, height: 44, display: 'grid', placeItems: 'center' }}>
            <svg width="44" height="44" viewBox="0 0 44 44" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="22" cy="22" r="18" fill="none" stroke="var(--line)" strokeWidth="2" />
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringCircumference - (ringCircumference * Math.max(12, scrollPct)) / 100}
                strokeLinecap="round"
              />
            </svg>
            <span style={{ position: 'absolute', font: '500 9px var(--mono)', color: 'var(--ice)' }}>
              {String(scrollPct).padStart(2, '0')}
            </span>
          </div>
        </a>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .hero-coords { display: none; }
        }
      `}</style>
    </section>
  );
};
