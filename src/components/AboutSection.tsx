'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { count: 13, label: 'client accounts automated' },
  { count: 12, label: 'projects & systems built' },
  { count: 4, label: 'core disciplines' },
];

export const AboutSection = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      // Section head animations
      gsap.from('.about-sec-num', {
        x: -25, opacity: 0, duration: 0.5,
        scrollTrigger: { trigger: '.about-section-head', start: 'top 85%', once: true },
      });
      gsap.from('.about-sec-title', {
        y: 90, opacity: 0,
        clipPath: 'inset(0 0 100% 0)',
        duration: 1.05, ease: 'expo.out',
        scrollTrigger: { trigger: '.about-section-head', start: 'top 85%', once: true },
      });

      if (!reduce) {
        // Statement reveal
        gsap.fromTo('.about-statement', { y: 65, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'expo.out',
          scrollTrigger: { trigger: '.about-statement', start: 'top 88%', once: true },
        });
        gsap.fromTo('.about-copy-block', { y: 65, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'expo.out',
          scrollTrigger: { trigger: '.about-copy-block', start: 'top 88%', once: true },
        });
      }

      // Counter animations
      ref.current!.querySelectorAll<HTMLElement>('[data-count]').forEach(el => {
        const n = Number(el.dataset.count);
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            if (reduce) { el.textContent = String(n); return; }
            gsap.fromTo(el, { textContent: 0 }, {
              textContent: n,
              duration: 1.1,
              snap: { textContent: 1 },
              ease: 'power2.out',
              onUpdate() { el.textContent = String(Math.round(Number(el.textContent))); },
            });
          },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="about"
      style={{ padding: '12vw 4vw', position: 'relative', background: 'var(--paper)' }}
    >
      {/* Section head */}
      <div
        className="about-section-head"
        style={{
          display: 'grid',
          gridTemplateColumns: '90px 1fr',
          gap: 25,
          marginBottom: '8vw',
        }}
      >
        <div
          className="about-sec-num"
          style={{ font: '10px var(--mono)', color: 'var(--accent)', paddingTop: 10 }}
        >
          01
        </div>
        <div>
          <div
            style={{
              font: '9px var(--mono)',
              color: 'var(--muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.17em',
              marginBottom: 20,
            }}
          >
            {'// introduction'}
          </div>
          <h2
            className="about-sec-title"
            style={{
              font: '700 clamp(4rem, 11vw, 10rem)/0.75 var(--serif)',
              letterSpacing: '-0.105em',
              textTransform: 'uppercase',
              margin: 0,
              maxWidth: 1000,
            }}
          >
            Not just<br />a developer.
          </h2>
        </div>
      </div>

      {/* Two-column grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.05fr 0.95fr',
          gap: '8vw',
          alignItems: 'start',
        }}
        className="about-grid"
      >
        {/* Statement */}
        <div
          className="about-statement"
          style={{
            font: '500 clamp(2rem, 4.3vw, 4.5rem)/0.98 var(--serif)',
            letterSpacing: '-0.07em',
            maxWidth: 780,
          }}
        >
          I turn ideas into{' '}
          <em style={{ fontStyle: 'normal', color: 'var(--accent)' }}>
            interactive digital experiences
          </em>{' '}
          that feel as good as they function.
        </div>

        {/* Copy + stats */}
        <div className="about-copy-block">
          <div
            style={{
              maxWidth: 500,
              color: '#6c675f',
              lineHeight: 1.8,
              fontSize: 14,
              marginBottom: 0,
            }}
          >
            <p style={{ margin: '0 0 20px' }}>
              I’m Akshay Sharma, a Full Stack Developer based in Jaipur, India.
              I enjoy building interfaces where motion, performance and engineering work together.
            </p>
            <p style={{ margin: 0 }}>
              My work spans Next.js, React, GSAP, Shopify, Node.js, MongoDB
              and workflow automation. I care about the small details that make a product feel finished.
            </p>
          </div>

          {/* Stats */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              borderTop: '1px solid var(--line)',
              marginTop: 55,
            }}
          >
            {STATS.map((stat, i) => (
              <div
                key={i}
                style={{
                  padding: '18px 10px 0 0',
                  borderRight: i < STATS.length - 1 ? '1px solid var(--line)' : 'none',
                }}
              >
                <strong
                  data-count={stat.count}
                  style={{
                    display: 'block',
                    font: '700 clamp(3rem, 5.5vw, 5.5rem)/0.9 var(--serif)',
                    letterSpacing: '-0.08em',
                  }}
                >
                  0
                </strong>
                <span
                  style={{
                    font: '8px var(--mono)',
                    color: 'var(--muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                  }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 50px !important; }
          .about-section-head { grid-template-columns: 55px 1fr !important; }
        }
        @media (max-width: 560px) {
          .about-section-head { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
