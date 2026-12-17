'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, Sparkles } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/motion';
import { BrandLogo } from '@/components/BrandLogo';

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
  { text: 'THREE.JS / WEBGL', top: '12%', left: '6%', accent: 'var(--accent)' },
  { text: 'NEXT.JS 16', top: '18%', right: '6%', accent: 'var(--accent2)' },
  { text: 'GSAP SCROLLTRIGGER', bottom: '22%', left: '2%', accent: 'var(--accent2)' },
  { text: 'SHOPIFY LIQUID', bottom: '14%', right: '10%', accent: 'var(--accent)' },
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
          'radial-gradient(circle at 75% 32%, var(--glow-a), transparent 46%), radial-gradient(circle at 22% 72%, var(--glow-b), transparent 42%), var(--bg)',
      }}
    >
      <div
        aria-hidden="true"
        className="anim-grid-drift"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
          opacity: 0.55,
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
        <div className="hero-content-col" style={{ perspective: 900 }}>
          <div
            className="hero-badge"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '7px 14px 7px 8px',
              borderRadius: 999,
              border: '1px solid var(--line)',
              background: 'var(--glass)',
              font: '500 10px var(--mono)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: 'var(--ice)',
              marginBottom: 24,
            }}
          >
            <BrandLogo size={26} showText={false} />
            <span>AKSH.DEV · JAIPUR, INDIA</span>
          </div>

          <h1
            style={{
              font: '700 clamp(3.3rem, 7.2vw, 6.8rem)/0.88 var(--serif)',
              letterSpacing: '-0.06em',
              textTransform: 'uppercase',
              margin: '0 0 20px',
              color: 'var(--ice)',
            }}
          >
            <span style={{ display: 'block' }}>{renderChars('BUILDING')}</span>
            <span style={{ display: 'block' }}>{renderChars('DIGITAL')}</span>
            <span style={{ display: 'block' }}>{renderChars('EXPERIENCES.', 'var(--accent)')}</span>
          </h1>

          <p
            className="hero-desc"
            style={{
              maxWidth: 600,
              fontSize: 16,
              lineHeight: 1.72,
              color: 'var(--slate)',
              margin: '0 0 24px',
            }}
          >
            I&apos;m <strong style={{ color: 'var(--ice)' }}>Akshay Sharma</strong> — Full Stack
            Developer, Creative Developer, and Automation Engineer. I build scalable applications,
            immersive websites, and intelligent digital workflows.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32, maxWidth: 640 }}>
            {SPECIALIZATIONS.map((spec) => (
              <span
                key={spec}
                className="hero-spec-pill"
                style={{
                  padding: '7px 12px',
                  borderRadius: 999,
                  border: '1px solid var(--line)',
                  background: 'var(--card-bg)',
                  font: '400 10px var(--mono)',
                  letterSpacing: '0.08em',
                  color: 'var(--ice)',
                }}
              >
                {spec}
              </span>
            ))}
          </div>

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
                background: 'var(--accent)',
                color: '#FFFFFF',
                font: '600 11px var(--mono)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                boxShadow: '0 12px 32px rgba(255, 77, 28, 0.3)',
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
                border: '1px solid var(--line)',
                background: 'var(--glass)',
                backdropFilter: 'blur(12px)',
                color: 'var(--ice)',
                font: '500 11px var(--mono)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              <Sparkles size={14} color="var(--accent)" />
              Let&apos;s Collaborate
            </a>
          </div>
        </div>

        <div
          className="hero-3d-wrap"
          style={{
            position: 'relative',
            height: 'min(70vh, 580px)',
            minHeight: 380,
          }}
        >
          {/* Glowing circular ring motif behind 3D centerpiece */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '12%',
              borderRadius: '50%',
              border: '1px solid rgba(255, 77, 28, 0.25)',
              boxShadow: '0 0 80px rgba(255, 77, 28, 0.14), inset 0 0 50px rgba(255, 77, 28, 0.08)',
              pointerEvents: 'none',
            }}
          />

          <HeroCanvas3D />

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
            background: 'linear-gradient(90deg, var(--accent), transparent)',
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
