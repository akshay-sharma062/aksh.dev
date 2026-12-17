'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Cpu, Layers, Zap } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const VERIFIED_STATS = [
  { value: 12, suffix: '', label: 'Projects & Systems Built' },
  { value: 13, suffix: '+', label: 'Client Accounts Automated' },
  { value: 3, suffix: '', label: 'Industry Roles' },
];

export const AboutSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.from('.about-reveal', {
          y: 48,
          opacity: 0,
          stagger: 0.1,
          duration: 0.85,
          ease: 'expo.out',
          scrollTrigger: { trigger: root, start: 'top 80%', once: true },
        });
      }

      root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count);
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            if (reduce) {
              el.textContent = String(target);
              return;
            }
            const obj = { val: 0 };
            gsap.to(obj, {
              val: target,
              duration: 1.2,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = String(Math.round(obj.val));
              },
            });
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="about"
      style={{
        padding: '9vw 4vw',
        position: 'relative',
        background: 'var(--bg)',
        borderBottom: '1px solid var(--line)',
        overflow: 'hidden',
      }}
    >
      {/* Subtle violet ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: '-12vw',
          top: '15%',
          width: 420,
          height: 420,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(139,92,246,0.14), transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div
        className="about-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: '5vw',
          alignItems: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Left Story Column */}
        <div>
          <div
            className="about-reveal"
            style={{
              font: '500 10px var(--mono)',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--lime)',
              marginBottom: 18,
            }}
          >
            {'// 01 — ABOUT AKSHAY SHARMA'}
          </div>

          <h2
            className="about-reveal"
            style={{
              font: '700 clamp(2.6rem, 5.4vw, 5rem)/0.92 var(--serif)',
              letterSpacing: '-0.05em',
              textTransform: 'uppercase',
              margin: '0 0 28px',
              color: 'var(--ice)',
            }}
          >
            Not Just Code.
            <br />
            <span style={{ color: 'var(--lime)' }}>I Create Experiences.</span>
          </h2>

          <p
            className="about-reveal"
            style={{
              fontSize: 16,
              lineHeight: 1.75,
              color: 'var(--ice)',
              maxWidth: 620,
              margin: '0 0 18px',
            }}
          >
            I&apos;m Akshay Sharma, a Full Stack Developer based in Jaipur, India. I build interactive
            digital experiences, scalable applications, premium Shopify storefronts, and intelligent
            automation systems.
          </p>

          <p
            className="about-reveal"
            style={{
              fontSize: 15,
              lineHeight: 1.75,
              color: 'var(--slate)',
              maxWidth: 620,
              margin: '0 0 30px',
            }}
          >
            My work combines engineering, creative design, motion, and problem-solving to transform
            ideas into meaningful digital products.
          </p>

          {/* Location & Availability */}
          <div className="about-reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 42 }}>
            <div
              className="glass-panel"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 16px',
                borderRadius: 999,
                font: '500 10px var(--mono)',
                letterSpacing: '0.1em',
                color: 'var(--ice)',
              }}
            >
              <MapPin size={14} color="#C7F36B" />
              JAIPUR, INDIA
            </div>

            <div
              className="glass-panel"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 9,
                padding: '10px 16px',
                borderRadius: 999,
                font: '500 10px var(--mono)',
                letterSpacing: '0.1em',
                color: 'var(--lime)',
                borderColor: 'rgba(199,243,107,0.3)',
              }}
            >
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: 'var(--lime)',
                  animation: 'statusPulse 2s ease-in-out infinite',
                }}
              />
              AVAILABLE FOR PROJECTS & ROLES
            </div>
          </div>

          {/* Accurate Verified Metrics */}
          <div
            className="about-reveal about-stats-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 16,
              paddingTop: 28,
              borderTop: '1px solid var(--line)',
            }}
          >
            {VERIFIED_STATS.map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    font: '700 clamp(2.1rem, 3.6vw, 3.2rem)/1 var(--serif)',
                    letterSpacing: '-0.05em',
                    color: 'var(--ice)',
                    marginBottom: 8,
                  }}
                >
                  <span data-count={stat.value}>{stat.value}</span>
                  <span style={{ color: 'var(--lime)' }}>{stat.suffix}</span>
                </div>
                <div
                  style={{
                    font: '400 10px var(--mono)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--slate)',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 3D Visual Composition */}
        <div
          className="about-reveal preserve-3d"
          style={{
            position: 'relative',
            minHeight: 420,
            display: 'grid',
            placeItems: 'center',
            perspective: 1100,
          }}
        >
          {/* Orbiting ring */}
          <div
            aria-hidden="true"
            className="anim-orbit-slow"
            style={{
              position: 'absolute',
              width: 340,
              height: 340,
              borderRadius: '50%',
              border: '1px dashed rgba(199,243,107,0.3)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              display: 'grid',
              gap: 16,
              width: '100%',
              maxWidth: 420,
              transform: 'rotateY(-6deg) rotateX(4deg)',
            }}
          >
            {[
              {
                icon: Layers,
                title: 'Full-Stack Architecture',
                desc: 'Next.js, React, TypeScript, Node.js & MongoDB built for scale and speed.',
                accent: '#C7F36B',
              },
              {
                icon: Cpu,
                title: '3D Motion & Creative UI',
                desc: 'Three.js, GSAP ScrollTrigger & Framer Motion for memorable interactions.',
                accent: '#8B5CF6',
              },
              {
                icon: Zap,
                title: 'Intelligent Automation',
                desc: 'Meta Ads API, Apps Script & Pabbly workflows running reliably in production.',
                accent: '#C7F36B',
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="glass-panel anim-float-slow"
                  style={{
                    animationDelay: `${i * 0.8}s`,
                    padding: 22,
                    borderRadius: 16,
                    display: 'flex',
                    gap: 16,
                    alignItems: 'flex-start',
                    boxShadow: '0 24px 50px rgba(0,0,0,0.45)',
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      display: 'grid',
                      placeItems: 'center',
                      background: `${card.accent}18`,
                      border: `1px solid ${card.accent}44`,
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={19} color={card.accent} />
                  </div>
                  <div>
                    <h3
                      style={{
                        font: '600 16px var(--serif)',
                        margin: '0 0 6px',
                        color: 'var(--ice)',
                      }}
                    >
                      {card.title}
                    </h3>
                    <p style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--slate)', margin: 0 }}>
                      {card.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
        @media (max-width: 560px) {
          .about-stats-grid { grid-template-columns: 1fr !important; gap: 20px !important; }
        }
      `}</style>
    </section>
  );
};
