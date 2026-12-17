'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const DISCIPLINES = [
  'Full Stack Development',
  'Creative Web Development',
  '3D Experiences',
  'Shopify Engineering',
  'Workflow Automation',
];

export const ChapterMind = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ch2-line-a',
        { x: -60, opacity: 0.15 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top 80%',
            end: 'top 25%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        '.ch2-line-b',
        { x: 60, opacity: 0.15 },
        {
          x: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top 55%',
            end: 'center center',
            scrub: true,
          },
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="chapter-02"
      ref={ref}
      style={{
        minHeight: '100svh',
        padding: '10vw 4vw',
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div
        style={{
          font: '500 10px var(--mono)',
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
          marginBottom: 24,
        }}
      >
        {'// CHAPTER 02 — THE MIND'}
      </div>

      <h2
        className="ch2-line-a"
        style={{
          font: '700 clamp(2.8rem, 6.8vw, 6.4rem)/0.88 var(--serif)',
          letterSpacing: '-0.06em',
          textTransform: 'uppercase',
          margin: '0 0 18px',
          color: 'var(--ice)',
        }}
      >
        I DON&apos;T JUST SEE
        <br />
        WHAT EXISTS.
      </h2>

      <h2
        className="ch2-line-b"
        style={{
          font: '700 clamp(2.8rem, 6.8vw, 6.4rem)/0.88 var(--serif)',
          letterSpacing: '-0.06em',
          textTransform: 'uppercase',
          margin: '0 0 42px',
          color: 'var(--accent)',
          alignSelf: 'flex-end',
          textAlign: 'right',
        }}
      >
        I IMAGINE
        <br />
        WHAT&apos;S POSSIBLE.
      </h2>

      <div
        style={{
          maxWidth: 680,
          paddingTop: 28,
          borderTop: '1px solid var(--line)',
        }}
      >
        <p style={{ fontSize: 17, lineHeight: 1.75, color: 'var(--ice)', margin: '0 0 24px' }}>
          I started with curiosity about how digital things work. That curiosity turned into an
          interest in building websites and applications. I&apos;m Akshay Sharma — transforming ideas
          into functional digital products, immersive web experiences, and intelligent systems.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {DISCIPLINES.map((item) => (
            <span
              key={item}
              style={{
                font: '500 10px var(--mono)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '7px 13px',
                borderRadius: 999,
                border: '1px solid var(--line)',
                background: 'var(--glass)',
                color: 'var(--ice)',
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

