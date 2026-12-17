'use client';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Box, Code, ShieldCheck, Rocket } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    id: '01',
    title: 'Discovery',
    icon: Compass,
    description: 'Deep-dive research, technical architecture mapping, and clear product strategy.',
  },
  {
    id: '02',
    title: 'Design & 3D',
    icon: Box,
    description: 'Editorial UI systems, interactive 3D scenes, and motion choreography prototypes.',
  },
  {
    id: '03',
    title: 'Development',
    icon: Code,
    description: 'Full-stack engineering with Next.js, TypeScript, APIs, and automated workflows.',
  },
  {
    id: '04',
    title: 'Testing',
    icon: ShieldCheck,
    description: 'Cross-device responsiveness, accessibility audits, and 60fps performance tuning.',
  },
  {
    id: '05',
    title: 'Deployment',
    icon: Rocket,
    description: 'Production launch on Vercel or Netlify with monitoring, SEO, and clean handoff.',
  },
];

export const ProcessTimeline = () => {
  const containerRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const root = containerRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: 'top 65%',
        end: 'bottom 55%',
        onUpdate: (self) => {
          const idx = Math.min(STAGES.length - 1, Math.floor(self.progress * STAGES.length));
          setActiveStage(idx);
        },
      });

      gsap.from('.proc-stage-card', {
        y: 36,
        opacity: 0,
        stagger: 0.1,
        duration: 0.75,
        ease: 'expo.out',
        scrollTrigger: { trigger: root, start: 'top 78%', once: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="process-timeline"
      style={{
        padding: '9vw 4vw',
        background: 'var(--bg)',
        color: 'var(--ice)',
        position: 'relative',
        borderBottom: '1px solid var(--line)',
        overflow: 'hidden',
      }}
    >
      <div style={{ marginBottom: 52 }}>
        <div
          style={{
            font: '500 10px var(--mono)',
            color: 'var(--lime)',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            marginBottom: 14,
          }}
        >
          {'// 06 — CREATIVE PROCESS'}
        </div>
        <h2
          style={{
            font: '700 clamp(2.6rem, 5.4vw, 5rem)/0.9 var(--serif)',
            letterSpacing: '-0.05em',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          From Idea to <span style={{ color: 'var(--lime)' }}>Digital Reality.</span>
        </h2>
      </div>

      {/* Animated Connecting Line + 5 Stages */}
      <div style={{ position: 'relative' }}>
        <div
          aria-hidden="true"
          className="process-connector"
          style={{
            position: 'absolute',
            top: 34,
            left: '6%',
            right: '6%',
            height: 2,
            background: 'rgba(240,243,248,0.08)',
            zIndex: 0,
          }}
        >
          <div
            style={{
              width: `${((activeStage + 1) / STAGES.length) * 100}%`,
              height: '100%',
              background: 'linear-gradient(90deg, var(--lime), var(--violet))',
              transition: 'width 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          />
        </div>

        <div
          className="process-5-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
            gap: 16,
            position: 'relative',
            zIndex: 1,
          }}
        >
          {STAGES.map((stage, i) => {
            const Icon = stage.icon;
            const isActive = i <= activeStage;
            return (
              <article
                key={stage.id}
                onMouseEnter={() => setActiveStage(i)}
                className="proc-stage-card glass-panel"
                style={{
                  borderRadius: 20,
                  padding: 24,
                  borderColor: isActive ? 'rgba(199, 243, 107, 0.45)' : 'var(--line)',
                  background: isActive ? 'rgba(199, 243, 107, 0.05)' : 'var(--glass)',
                  transition: 'all 0.35s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: 225,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: '50%',
                      display: 'grid',
                      placeItems: 'center',
                      background: isActive ? 'var(--lime)' : 'rgba(240,243,248,0.06)',
                      color: isActive ? '#080B12' : 'var(--ice)',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <Icon size={18} />
                  </div>
                  <span style={{ font: '700 13px var(--mono)', color: isActive ? 'var(--lime)' : 'var(--slate)' }}>
                    {stage.id}
                  </span>
                </div>

                <div>
                  <h3 style={{ font: '700 1.15rem var(--serif)', margin: '0 0 8px', color: 'var(--ice)' }}>
                    {stage.title}
                  </h3>
                  <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--slate)', margin: 0 }}>
                    {stage.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 1080px) {
          .process-5-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
          .process-connector { display: none !important; }
        }
        @media (max-width: 580px) {
          .process-5-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
