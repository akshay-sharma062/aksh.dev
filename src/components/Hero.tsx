'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const HeroCanvas3D = dynamic(
  () => import('./HeroCanvas3D').then((m) => m.HeroCanvas3D),
  { ssr: false }
);

const SPECIALIZATIONS = [
  'Full Stack Development',
  'Creative 3D Web',
  'Shopify Development',
  'Workflow Automation',
  'API Integrations',
];

const ORBIT_LABELS = [
  { text: 'THREE.JS / WEBGL', top: '12%', left: '6%', accent: 'var(--lime)' },
  { text: 'NEXT.JS 16', top: '18%', right: '6%', accent: 'var(--violet)' },
  { text: 'GSAP SCROLLTRIGGER', bottom: '22%', left: '2%', accent: 'var(--violet)' },
  { text: 'SHOPIFY LIQUID', bottom: '14%', right: '10%', accent: 'var(--lime)' },
  { text: 'AUTOMATION LAB', top: '52%', right: '2%', accent: 'var(--ice)' },
];

export const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = heroRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.6 })
        .from(
          '.hero-char',
          {
            y: 90,
            opacity: 0,
            rotateX: -75,
            transformOrigin: 'center bottom',
            stagger: 0.025,
            duration: 0.9,
          },
          '-=0.3'
        )
        .from('.hero-subheadline', { y: 28, opacity: 0, duration: 0.75 }, '-=0.45')
        .from('.hero-desc', { y: 24, opacity: 0, duration: 0.7 }, '-=0.5')
        .from('.hero-spec-pill', { y: 16, opacity: 0, stagger: 0.05, duration: 0.5 }, '-=0.45')
        .from('.hero-cta-row', { y: 20, opacity: 0, duration: 0.6 }, '-=0.35')
        .from('.hero-3d-wrap', { scale: 0.84, opacity: 0, duration: 1.1 }, '-=0.95');

      // Depth scroll parallax
      gsap.to('.hero-content-col', {
        y: -70,
        opacity: 0.45,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 1 },
      });
      gsap.to('.hero-3d-wrap', {
        y: -110,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: 1.2 },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const renderChars = (word: string, color?: string) =>
    word.split('').map((ch, idx) => (
      <span
        key={`${word}-${idx}`}
        className="hero-char"
        style={{
          display: 'inline-block',
          color: color || 'inherit',
        }}
      >
        {ch}
      </span>
    ));

  return (
    <section
      id="top"
      ref={heroRef}
      style={{
        minHeight: '100svh',
        padding: '115px 4vw 64px',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        borderBottom: '1px solid var(--line)',
        background:
          'radial-gradient(circle at 75% 32%, rgba(139, 92, 246, 0.16), transparent 46%), radial-gradient(circle at 22% 72%, rgba(199, 243, 107, 0.08), transparent 42%), var(--bg)',
      }}
    >
      {/* Drifting subtle architectural grid */}
      <div
        aria-hidden="true"
        className="anim-grid-drift"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(240,243,248,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(240,243,248,0.04) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
          maskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 35%, transparent 80%)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="hero-grid"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: '3vw',
          alignItems: 'center',
        }}
      >
        {/* Left Copy Column */}
        <div className="hero-content-col" style={{ perspective: 900 }}>
          <div
            className="hero-badge"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 14px',
              borderRadius: 999,
              border: '1px solid rgba(199, 243, 107, 0.28)',
              background: 'rgba(199, 243, 107, 0.07)',
              font: '500 10px var(--mono)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--lime)',
              marginBottom: 26,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: 'var(--lime)',
                animation: 'statusPulse 2.2s ease-in-out infinite',
              }}
            />
            AKSH.DEV · JAIPUR, INDIA
          </div>

          <h1
            style={{
              font: '700 clamp(3.6rem, 7.6vw, 7.4rem)/0.86 var(--serif)',
              letterSpacing: '-0.06em',
              textTransform: 'uppercase',
              margin: '0 0 22px',
              color: 'var(--ice)',
            }}
          >
            <span style={{ display: 'block' }}>{renderChars('AKSHAY')}</span>
            <span style={{ display: 'block' }}>{renderChars('SHARMA', 'var(--lime)')}</span>
          </h1>

          <h2
            className="hero-subheadline"
            style={{
              font: '600 clamp(1.35rem, 2.3vw, 2.15rem)/1.18 var(--serif)',
              letterSpacing: '-0.03em',
              color: 'var(--ice)',
              margin: '0 0 18px',
              maxWidth: 680,
            }}
          >
            Building Digital Experiences Beyond Imagination.
          </h2>

          <p
            className="hero-desc"
            style={{
              maxWidth: 590,
              fontSize: 15.5,
              lineHeight: 1.7,
              color: 'var(--slate)',
              margin: '0 0 26px',
            }}
          >
            I&apos;m a Full Stack Developer and Automation Engineer crafting immersive web experiences,
            intelligent workflows, and scalable digital products.
          </p>

          {/* Specializations */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 34, maxWidth: 640 }}>
            {SPECIALIZATIONS.map((spec) => (
              <span
                key={spec}
                className="hero-spec-pill"
                style={{
                  padding: '7px 12px',
                  borderRadius: 999,
                  border: '1px solid var(--line)',
                  background: 'rgba(14, 19, 32, 0.7)',
                  font: '400 10px var(--mono)',
                  letterSpacing: '0.08em',
                  color: 'var(--ice)',
                }}
              >
                {spec}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="hero-cta-row" style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
            <a
              href="#work"
              className="magnetic"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '15px 24px',
                borderRadius: 999,
                background: 'var(--lime)',
                color: '#080B12',
                font: '600 11px var(--mono)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                boxShadow: '0 12px 32px rgba(199, 243, 107, 0.25)',
              }}
            >
              Explore My Work
              <ArrowDownRight size={15} />
            </a>

            <a
              href="#contact"
              className="magnetic"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '15px 24px',
                borderRadius: 999,
                border: '1px solid rgba(240, 243, 248, 0.22)',
                background: 'rgba(14, 19, 32, 0.65)',
                backdropFilter: 'blur(12px)',
                color: 'var(--ice)',
                font: '500 11px var(--mono)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              <Sparkles size={14} color="#8B5CF6" />
              Let&apos;s Collaborate
            </a>
          </div>
        </div>

        {/* Right 3D Centerpiece Column */}
        <div
          className="hero-3d-wrap"
          style={{
            position: 'relative',
            height: 'min(70vh, 580px)',
            minHeight: 380,
          }}
        >
          <HeroCanvas3D />

          {/* Orbiting Tech Labels */}
          {ORBIT_LABELS.map((item, idx) => (
            <div
              key={item.text}
              className="hero-orbit-label anim-float-slow glass-panel"
              style={{
                position: 'absolute',
                top: item.top,
                left: item.left,
                right: item.right,
                bottom: item.bottom,
                animationDelay: `${idx * 0.7}s`,
                padding: '7px 11px',
                borderRadius: 999,
                font: '500 9px var(--mono)',
                letterSpacing: '0.12em',
                color: 'var(--ice)',
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                pointerEvents: 'none',
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: item.accent,
                  boxShadow: `0 0 10px ${item.accent}`,
                }}
              />
              {item.text}
            </div>
          ))}
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        style={{
          position: 'absolute',
          left: '4vw',
          bottom: 24,
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          font: '9px var(--mono)',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          color: 'var(--slate)',
          zIndex: 3,
        }}
      >
        <span
          style={{
            width: 36,
            height: 1,
            background: 'linear-gradient(90deg, var(--lime), transparent)',
            display: 'block',
          }}
        />
        Scroll to explore
      </a>

      <style>{`
        @media (max-width: 980px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .hero-3d-wrap { height: 340px !important; min-height: 300px !important; }
        }
        @media (max-width: 560px) {
          .hero-orbit-label { display: none !important; }
        }
      `}</style>
    </section>
  );
};
