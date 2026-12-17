'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { id: '01', title: 'Discovery', description: 'Research, requirements gathering, and clear product strategy.' },
  { id: '02', title: 'Design & 3D', description: 'Wireframes, editorial UI/UX, and interactive 3D motion prototypes.' },
  { id: '03', title: 'Development', description: 'Full‑stack architecture, clean components, and performance tuning.' },
  { id: '04', title: 'Testing', description: 'Automated & manual QA, accessibility checks, and cross‑device polish.' },
  { id: '05', title: 'Deployment', description: 'Production launch on Vercel / Netlify with monitoring and handoff.' },
];

export const ProcessTimeline = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const reduce = prefersReducedMotion();
    if (reduce) return;

    const ctx = gsap.context(() => {
      const sections = root.querySelectorAll<HTMLElement>('.process-step');
      gsap.from(sections, {
        opacity: 0,
        y: 40,
        rotateX: 10,
        stagger: 0.12,
        duration: 0.75,
        ease: 'expo.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: root,
          start: 'top 80%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="process-timeline"
      style={{
        padding: '10vw 4vw',
        background: 'var(--ink)',
        color: 'var(--paper)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div style={{ marginBottom: 55 }}>
        <div
          style={{
            font: '9px var(--mono)',
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.17em',
            marginBottom: 16,
          }}
        >
          {'// workflow'}
        </div>
        <h2
          style={{
            font: '700 clamp(3rem, 8vw, 7rem)/0.8 var(--serif)',
            letterSpacing: '-0.09em',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          My Process.
        </h2>
      </div>

      <div
        className="process-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
          gap: 16,
          perspective: 1200,
        }}
      >
        {STEPS.map((step) => (
          <div
            key={step.id}
            className="process-step card-3d-tilt"
            style={{
              padding: '26px 22px',
              border: '1px solid rgba(238,233,223,0.16)',
              background: 'rgba(255,255,255,0.03)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: 220,
            }}
          >
            <div style={{ font: '700 2rem var(--serif)', color: 'var(--accent)', marginBottom: 24 }}>
              {step.id}
            </div>
            <div>
              <h3
                style={{
                  font: '700 1.2rem var(--serif)',
                  textTransform: 'uppercase',
                  letterSpacing: '-0.03em',
                  margin: '0 0 10px',
                }}
              >
                {step.title}
              </h3>
              <p style={{ fontSize: 12.5, lineHeight: 1.65, color: '#9c968d', margin: 0 }}>
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .process-step:hover {
          transform: translateY(-6px) rotateX(4deg) rotateY(-4deg);
          border-color: rgba(241,91,42,0.6) !important;
        }
        @media (max-width: 1050px) {
          .process-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 580px) {
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
