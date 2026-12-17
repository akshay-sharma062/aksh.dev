'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const FLOATING_CHIPS = [
  { label: 'NEXT.JS 16', x: '6%', y: '18%', z: 55, delay: '0s', accent: 'var(--ink)' },
  { label: 'GSAP 3D', x: '72%', y: '12%', z: 85, delay: '1.2s', accent: 'var(--accent)' },
  { label: 'SHOPIFY LIQUID', x: '68%', y: '74%', z: 65, delay: '2.1s', accent: 'var(--blue)' },
  { label: 'AUTOMATION API', x: '4%', y: '78%', z: 45, delay: '0.7s', accent: 'var(--accent)' },
];

export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const stage3dRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    if (!heroRef.current || reduce) return;

    const coarse = window.matchMedia('(pointer: coarse)').matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.from('.hero-eyebrow', { y: 25, opacity: 0, duration: 0.55 })
        .from(
          '.hero-word',
          {
            y: 140,
            opacity: 0,
            rotateX: -70,
            transformOrigin: 'center bottom',
            stagger: 0.09,
            duration: 1.15,
          },
          '-=0.25'
        )
        .from('.hero-copy', { y: 30, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('.hero-actions', { y: 25, opacity: 0, duration: 0.6 }, '-=0.4')
        .from(
          '#hero-3d-stage',
          { scale: 0.65, rotateY: -25, rotateX: 15, opacity: 0, duration: 1.25 },
          '-=0.95'
        );

      // Hero parallax on scroll
      gsap.to('#hero-title', {
        y: -120,
        scale: 0.86,
        opacity: 0.5,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('#hero-3d-stage', {
        y: -150,
        rotationZ: 18,
        scale: 1.14,
        ease: 'none',
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 1.4 },
      });
      gsap.to('.hero-word:nth-child(1)', {
        x: -40,
        rotate: -2,
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.hero-word:nth-child(3)', {
        x: 35,
        rotate: 2,
        scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: 1 },
      });

      // Interactive 3D mouse-driven tilt on the hero 3D stage
      if (!coarse && stage3dRef.current) {
        const stage = stage3dRef.current;
        const rotX = gsap.quickTo(stage, 'rotationX', { duration: 0.6, ease: 'power3.out' });
        const rotY = gsap.quickTo(stage, 'rotationY', { duration: 0.6, ease: 'power3.out' });
        const shiftX = gsap.quickTo(stage, 'x', { duration: 0.7, ease: 'power3.out' });
        const shiftY = gsap.quickTo(stage, 'y', { duration: 0.7, ease: 'power3.out' });

        const onMove = (e: MouseEvent) => {
          const rect = heroRef.current!.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          rotY(nx * 24);
          rotX(-ny * 20);
          shiftX(nx * 26);
          shiftY(ny * 20);
        };

        const onLeave = () => {
          rotX(0);
          rotY(0);
          shiftX(0);
          shiftY(0);
        };

        const el = heroRef.current;
        el?.addEventListener('mousemove', onMove);
        el?.addEventListener('mouseleave', onLeave);
        return () => {
          el?.removeEventListener('mousemove', onMove);
          el?.removeEventListener('mouseleave', onLeave);
        };
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero-section"
      style={{
        minHeight: '100svh',
        padding: '125px 4vw 5vw',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
        borderBottom: '1px solid var(--line)',
        perspective: 1400,
      }}
    >
      {/* Animated drifting architectural grid background */}
      <div
        aria-hidden="true"
        className="anim-grid-drift"
        style={{
          position: 'absolute',
          inset: '78px 0 0',
          backgroundImage:
            'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
          backgroundSize: '90px 90px',
          opacity: 0.28,
          maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 85%)',
          pointerEvents: 'none',
        }}
      />

      {/* Interactive 3D Kinetic Stage (Orb + Orbiting Rings + 3D Cube + Floating Chips) */}
      <div
        id="hero-3d-stage"
        ref={stage3dRef}
        aria-hidden="true"
        className="preserve-3d"
        style={{
          position: 'absolute',
          width: 'min(48vw, 680px)',
          height: 'min(48vw, 680px)',
          right: '-4vw',
          top: '13%',
          pointerEvents: 'none',
          willChange: 'transform',
        }}
      >
        {/* Main burnt-orange sphere */}
        <div
          style={{
            position: 'absolute',
            inset: '14%',
            borderRadius: '50%',
            background:
              'radial-gradient(circle at 32% 28%, #ff8b5c 0%, var(--accent) 52%, #b6360e 100%)',
            opacity: 0.94,
            mixBlendMode: 'multiply',
            boxShadow: '0 30px 90px rgba(241, 91, 42, 0.32)',
            transform: 'translateZ(0px)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '11%',
              border: '1px solid rgba(255,255,255,0.55)',
              borderRadius: '50%',
            }}
          />
          <div
            style={{
              position: 'absolute',
              width: '44%',
              height: '44%',
              left: '28%',
              top: '28%',
              borderRadius: '50%',
              background: 'var(--paper)',
              boxShadow: 'inset 0 8px 24px rgba(21,20,18,0.12)',
            }}
          />
        </div>

        {/* 3D Orbiting Ring 1 */}
        <div
          className="anim-orbit-1 preserve-3d"
          style={{
            position: 'absolute',
            inset: '2%',
            borderRadius: '50%',
            border: '1.5px dashed rgba(21,20,18,0.35)',
          }}
        >
          <span
            style={{
              position: 'absolute',
              top: -6,
              left: '50%',
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: 'var(--blue)',
              boxShadow: '0 0 18px rgba(48,75,255,0.6)',
            }}
          />
        </div>

        {/* 3D Orbiting Ring 2 */}
        <div
          className="anim-orbit-2 preserve-3d"
          style={{
            position: 'absolute',
            inset: '-4%',
            borderRadius: '50%',
            border: '1px solid rgba(241,91,42,0.45)',
          }}
        >
          <span
            style={{
              position: 'absolute',
              bottom: -5,
              right: '28%',
              width: 10,
              height: 10,
              borderRadius: '50%',
              background: 'var(--accent)',
            }}
          />
        </div>

        {/* Floating 3D Rotating Isometric Cube */}
        <div
          className="preserve-3d hero-3d-cube-wrap"
          style={{
            position: 'absolute',
            left: '14%',
            top: '24%',
            width: 58,
            height: 58,
            transform: 'translateZ(95px)',
          }}
        >
          <div
            className="anim-cube-3d preserve-3d"
            style={{ width: '100%', height: '100%', position: 'relative' }}
          >
            {[
              'translateZ(29px)',
              'rotateY(180deg) translateZ(29px)',
              'rotateY(90deg) translateZ(29px)',
              'rotateY(-90deg) translateZ(29px)',
              'rotateX(90deg) translateZ(29px)',
              'rotateX(-90deg) translateZ(29px)',
            ].map((t, idx) => (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  inset: 0,
                  border: '1.5px solid rgba(21,20,18,0.55)',
                  background:
                    idx % 2 === 0
                      ? 'rgba(238,233,223,0.45)'
                      : 'rgba(241,91,42,0.18)',
                  backdropFilter: 'blur(4px)',
                  transform: t,
                }}
              />
            ))}
          </div>
        </div>

        {/* Floating 3D Tech Chips at different Z depths */}
        {FLOATING_CHIPS.map((chip) => (
          <div
            key={chip.label}
            className="anim-float-3d hero-float-chip"
            style={{
              position: 'absolute',
              left: chip.x,
              top: chip.y,
              transform: `translateZ(${chip.z}px)`,
              animationDelay: chip.delay,
              padding: '8px 13px',
              background: 'rgba(238,233,223,0.88)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(21,20,18,0.2)',
              boxShadow: '0 14px 34px rgba(21,20,18,0.1)',
              font: '500 9px var(--mono)',
              letterSpacing: '0.14em',
              color: 'var(--ink)',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              whiteSpace: 'nowrap',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: chip.accent,
                display: 'inline-block',
              }}
            />
            {chip.label}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div
          className="hero-eyebrow"
          style={{
            font: '9px var(--mono)',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            marginBottom: 25,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: '50%',
              background: 'var(--accent)',
              display: 'inline-block',
              animation: 'statusPulse 2.2s ease-in-out infinite',
            }}
          />
          <span style={{ color: 'var(--accent)' }}>{'//'}</span>
          {' '}Full Stack Developer · Creative 3D Web · Automation
        </div>

        <h1
          id="hero-title"
          style={{
            font: '700 clamp(5.2rem, 14.7vw, 13rem)/0.73 var(--serif)',
            letterSpacing: '-0.105em',
            margin: 0,
            textTransform: 'uppercase',
            maxWidth: 1250,
            perspective: 900,
          }}
        >
          <span className="hero-word" style={{ display: 'inline-block', transformOrigin: 'center bottom' }}>
            Akshay
          </span>
          <br />
          <span
            className="hero-word"
            style={{
              display: 'inline-block',
              transformOrigin: 'center bottom',
              color: 'transparent',
              WebkitTextStroke: '1.5px var(--ink)',
            }}
          >
            Kumar
          </span>
          <br />
          <span
            className="hero-word"
            style={{
              display: 'inline-block',
              transformOrigin: 'center bottom',
              color: 'var(--accent)',
            }}
          >
            Sharma
          </span>
        </h1>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: 30,
            alignItems: 'end',
            marginTop: 42,
            maxWidth: 1150,
          }}
          className="hero-meta-grid"
        >
          <p
            className="hero-copy"
            style={{
              maxWidth: 560,
              fontSize: 15,
              lineHeight: 1.65,
              color: '#5f5a53',
              margin: 0,
            }}
          >
            I build <strong style={{ color: 'var(--ink)' }}>fast, 3D animated, pixel-perfect web experiences</strong>
            {' '}— from Figma handoffs and Shopify storefronts to full-stack products and automated workflows.
          </p>

          <div className="hero-actions" style={{ display: 'flex', gap: 10 }}>
            <a
              href="#work"
              className="magnetic"
              style={{
                padding: '14px 18px',
                border: '1px solid var(--ink)',
                font: '9px var(--mono)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                background: 'var(--ink)',
                color: 'var(--paper)',
                textDecoration: 'none',
                transition: '0.4s',
                display: 'inline-block',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'var(--accent)';
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-5px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'var(--ink)';
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--ink)';
                (e.currentTarget as HTMLElement).style.transform = '';
              }}
            >
              Explore all 12 projects ↓
            </a>
            <a
              href="#contact"
              className="magnetic"
              style={{
                padding: '14px 18px',
                border: '1px solid var(--ink)',
                font: '9px var(--mono)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: 'var(--ink)',
                textDecoration: 'none',
                transition: '0.4s',
                display: 'inline-block',
                background: 'rgba(238,233,223,0.7)',
                backdropFilter: 'blur(8px)',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = 'var(--accent)';
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)';
                (e.currentTarget as HTMLElement).style.color = '#fff';
                (e.currentTarget as HTMLElement).style.transform = 'translateY(-5px)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'rgba(238,233,223,0.7)';
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--ink)';
                (e.currentTarget as HTMLElement).style.color = 'var(--ink)';
                (e.currentTarget as HTMLElement).style.transform = '';
              }}
            >
              Let’s talk ↗
            </a>
          </div>
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '4vw',
          bottom: '4vw',
          font: '9px var(--mono)',
          textTransform: 'uppercase',
          letterSpacing: '0.14em',
          color: 'var(--muted)',
          display: 'flex',
          gap: 12,
          alignItems: 'center',
        }}
      >
        <span style={{ width: 38, height: 1, background: 'var(--accent)', display: 'block' }} />
        scroll to explore
      </div>

      <div
        style={{
          position: 'absolute',
          right: '4vw',
          bottom: '4vw',
          font: '10px var(--mono)',
          color: 'var(--muted)',
        }}
      >
        01 / 07
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hero-meta-grid { grid-template-columns: 1fr !important; }
          .hero-float-chip { display: none !important; }
          #hero-3d-stage { right: -14vw !important; opacity: 0.65; }
        }
        @media (max-width: 560px) {
          .hero-actions { flex-wrap: wrap; }
          .hero-3d-cube-wrap { display: none !important; }
        }
      `}</style>
    </section>
  );
};
