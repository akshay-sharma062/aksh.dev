'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const POINTS = [
  {
    id: '01',
    title: 'Performance',
    description: 'Fast, responsive experiences built with modern Next.js, React, and GPU-accelerated motion.',
    tag: 'CORE WEB VITALS',
  },
  {
    id: '02',
    title: 'Custom Craft',
    description: 'No generic templates. Every project is engineered around its brand, audience, and goals.',
    tag: 'BESPOKE UI',
  },
  {
    id: '03',
    title: '3D + Motion',
    description: 'Interactive 3D depth, ScrollTrigger choreography, and physics that feel alive.',
    tag: 'GSAP / 3D',
  },
  {
    id: '04',
    title: 'Full Stack',
    description: 'Frontend, backend APIs, authentication, MongoDB/SQL databases, and scalable deployments.',
    tag: 'END-TO-END',
  },
  {
    id: '05',
    title: 'Shopify',
    description: 'Custom Shopify storefronts, Liquid sections, and high-converting e-commerce flows.',
    tag: 'E-COMMERCE',
  },
  {
    id: '06',
    title: 'Automation',
    description: 'Apps Script, Pabbly, and Meta Ads API pipelines that eliminate manual reporting.',
    tag: 'SYSTEMS',
  },
];

export const WhySection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduce = prefersReducedMotion();
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.from('.why-point', {
          opacity: 0,
          y: 45,
          rotateX: 10,
          stagger: 0.08,
          duration: 0.75,
          ease: 'expo.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            once: true,
          },
        });
      }
    }, root);

    if (reduce || coarse) return () => ctx.revert();

    const cards = [...root.querySelectorAll<HTMLElement>('.why-point')];
    const cleanups: (() => void)[] = [];
    cards.forEach((card) => {
      const onMove = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
        gsap.to(card, {
          rotationY: (px - 0.5) * 11,
          rotationX: -(py - 0.5) * 11,
          y: -6,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };
      const onLeave = () => {
        gsap.to(card, {
          rotationY: 0,
          rotationX: 0,
          y: 0,
          duration: 0.55,
          ease: 'elastic.out(1, 0.5)',
          overwrite: 'auto',
        });
      };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
      });
    });

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section
      ref={ref}
      id="why"
      style={{
        padding: '10vw 4vw',
        background: 'var(--paper2)',
        color: 'var(--ink)',
        position: 'relative',
        borderTop: '1px solid var(--line)',
        borderBottom: '1px solid var(--line)',
        overflow: 'hidden',
      }}
    >
      {/* Floating ambient 3D ring */}
      <div
        aria-hidden="true"
        className="anim-orbit-2"
        style={{
          position: 'absolute',
          right: '-8vw',
          top: '-6vw',
          width: 340,
          height: 340,
          borderRadius: '50%',
          border: '1px dashed rgba(241,91,42,0.3)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ marginBottom: 55, position: 'relative', zIndex: 1 }}>
        <div
          style={{
            font: '9px var(--mono)',
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.17em',
            marginBottom: 16,
          }}
        >
          {'// why work together'}
        </div>
        <h2
          style={{
            font: '700 clamp(3rem, 8vw, 7rem)/0.8 var(--serif)',
            letterSpacing: '-0.09em',
            textTransform: 'uppercase',
            margin: 0,
            maxWidth: 950,
          }}
        >
          Designed with intent.
          <br />
          <span style={{ color: 'var(--accent)' }}>Built to perform.</span>
        </h2>
      </div>

      <div
        className="why-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 20,
          perspective: 1200,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {POINTS.map((p) => (
          <article
            key={p.id}
            className="why-point card-3d-tilt"
            style={{
              position: 'relative',
              padding: 28,
              background: 'var(--paper)',
              border: '1px solid var(--line)',
              overflow: 'hidden',
              boxShadow: '0 14px 36px rgba(21,20,18,0.06)',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background:
                  'radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(241,91,42,0.12), transparent 60%)',
              }}
            />

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 24,
                transform: 'translateZ(20px)',
              }}
            >
              <span style={{ font: '700 1.75rem var(--serif)', color: 'var(--accent)' }}>{p.id}</span>
              <span
                style={{
                  font: '8px var(--mono)',
                  letterSpacing: '0.14em',
                  padding: '5px 8px',
                  border: '1px solid var(--line)',
                  color: 'var(--muted)',
                }}
              >
                {p.tag}
              </span>
            </div>

            <h3
              style={{
                font: '700 1.35rem var(--serif)',
                letterSpacing: '-0.04em',
                textTransform: 'uppercase',
                margin: '0 0 10px',
                transform: 'translateZ(26px)',
              }}
            >
              {p.title}
            </h3>

            <p
              style={{
                fontSize: 13.5,
                lineHeight: 1.65,
                color: '#5f5a53',
                margin: 0,
                transform: 'translateZ(16px)',
              }}
            >
              {p.description}
            </p>
          </article>
        ))}
      </div>

      <style>{`
        @media (max-width: 960px) {
          .why-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 600px) {
          .why-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
