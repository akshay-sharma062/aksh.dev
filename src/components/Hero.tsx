'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/motion';
import { BrandLogo } from '@/components/BrandLogo';

export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = heroRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.from('.ch1-logo', { scale: 0.8, opacity: 0, duration: 0.7 })
        .from(
          '.ch1-char',
          {
            y: 95,
            opacity: 0,
            rotateX: -75,
            transformOrigin: 'center bottom',
            stagger: 0.022,
            duration: 0.95,
          },
          '-=0.35'
        )
        .from('.ch1-sub', { y: 24, opacity: 0, duration: 0.75 }, '-=0.45')
        .from('.ch1-scroll', { y: 16, opacity: 0, duration: 0.6 }, '-=0.35');
    }, root);

    return () => ctx.revert();
  }, []);

  const renderChars = (line: string, accent?: boolean) =>
    line.split('').map((ch, idx) => (
      <span
        key={`${line}-${idx}`}
        className="ch1-char"
        style={{
          display: 'inline-block',
          color: accent ? 'var(--accent)' : 'inherit',
        }}
      >
        {ch === ' ' ? '\u00A0' : ch}
      </span>
    ));

  return (
    <section
      id="chapter-01"
      ref={heroRef}
      style={{
        minHeight: '100svh',
        padding: '104px 4vw 48px',
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div
        className="ch1-logo"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
          <BrandLogo size={46} showText={false} />
          <div>
            <div style={{ font: '500 10px var(--mono)', letterSpacing: '0.18em', color: 'var(--accent)' }}>
              CHAPTER 01 — THE BEGINNING
            </div>
            <div style={{ font: '400 11px var(--mono)', color: 'var(--slate)', marginTop: 3 }}>
              AKSH.DEV // THE STORY OF CREATION
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 920, margin: 'auto 0', padding: '44px 0' }}>
        <h1
          style={{
            font: '700 clamp(3.3rem, 8.2vw, 7.8rem)/0.87 var(--serif)',
            letterSpacing: '-0.065em',
            textTransform: 'uppercase',
            margin: '0 0 26px',
            color: 'var(--ice)',
          }}
        >
          <span style={{ display: 'block' }}>{renderChars('EVERYTHING')}</span>
          <span style={{ display: 'block' }}>{renderChars('STARTS WITH')}</span>
          <span style={{ display: 'block' }}>{renderChars('AN IDEA.', true)}</span>
        </h1>

        <p
          className="ch1-sub"
          style={{
            fontSize: 'clamp(1.05rem, 1.45vw, 1.35rem)',
            lineHeight: 1.65,
            color: 'var(--slate)',
            maxWidth: 520,
            margin: 0,
          }}
        >
          Welcome to my world of digital creation.
        </p>
      </div>

      <div
        className="ch1-scroll"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16,
          paddingTop: 18,
          borderTop: '1px solid var(--line)',
        }}
      >
        <span style={{ font: '400 11px var(--mono)', color: 'var(--slate)', letterSpacing: '0.08em' }}>
          FROM AN IDEA TO SOMETHING REAL
        </span>

        <a
          href="#chapter-02"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            font: '500 10px var(--mono)',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
          }}
        >
          ENTER THE RING
          <ArrowDown size={14} />
        </a>
      </div>
    </section>
  );
};
