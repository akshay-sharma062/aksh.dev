'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { contactInfo } from '@/data/contact';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export const ContactForm = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    if (!ref.current || reduce) return;

    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-heading', { y: 90, opacity: 0, clipPath: 'inset(0 0 100% 0)' }, {
        y: 0, opacity: 1, clipPath: 'inset(0 0 0% 0)',
        duration: 1.05, ease: 'expo.out',
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
      });
      gsap.fromTo('.contact-copy-block', { y: 65, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, ease: 'expo.out',
        scrollTrigger: { trigger: '.contact-copy-block', start: 'top 88%', once: true },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="contact"
      style={{
        minHeight: '100svh',
        background: 'var(--accent)',
        color: '#fff',
        display: 'flex',
        alignItems: 'flex-end',
        padding: '0 4vw 5vw',
      }}
    >
      <div style={{ width: '100%' }}>
        <div
          style={{
            font: '9px var(--mono)',
            color: 'rgba(255,255,255,0.65)',
            textTransform: 'uppercase',
            letterSpacing: '0.17em',
            marginBottom: 20,
          }}
        >
          {'// contact'}
        </div>

        <h2
          className="contact-heading"
          style={{
            font: '700 clamp(5rem, 14vw, 14rem)/0.75 var(--serif)',
            letterSpacing: '-0.105em',
            textTransform: 'uppercase',
            margin: '0 0 0',
            maxWidth: 1400,
          }}
        >
          Let’s make<br />
          something<br />
          memorable.
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr auto',
            gap: 40,
            alignItems: 'flex-end',
            marginTop: 60,
          }}
          className="contact-bottom-grid"
        >
          <p
            className="contact-copy-block"
            style={{
              maxWidth: 550,
              fontSize: 15,
              lineHeight: 1.7,
              color: 'rgba(255,255,255,0.78)',
              margin: 0,
            }}
          >
            Have a project in mind?
            I’m open to freelance and full-time opportunities.
            If you care about good engineering and even better experiences, let’s talk.
          </p>

          <div
            className="contact-copy-block"
            style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}
          >
            <a
              href={`mailto:${contactInfo.email}`}
              style={{
                border: '1px solid rgba(255,255,255,0.55)',
                padding: '13px 15px',
                font: '9px var(--mono)',
                textTransform: 'uppercase',
                color: '#fff',
                textDecoration: 'none',
                transition: '0.35s',
                letterSpacing: '0.1em',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = '#fff';
                (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
                (e.currentTarget as HTMLElement).style.color = '#fff';
              }}
            >
              Email ↗
            </a>
            <a
              href={contactInfo.linkedIn}
              target="_blank" rel="noopener"
              style={{
                border: '1px solid rgba(255,255,255,0.55)',
                padding: '13px 15px',
                font: '9px var(--mono)',
                textTransform: 'uppercase',
                color: '#fff',
                textDecoration: 'none',
                transition: '0.35s',
                letterSpacing: '0.1em',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = '#fff';
                (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
                (e.currentTarget as HTMLElement).style.color = '#fff';
              }}
            >
              LinkedIn ↗
            </a>
            <a
              href={contactInfo.github}
              target="_blank" rel="noopener"
              style={{
                border: '1px solid rgba(255,255,255,0.55)',
                padding: '13px 15px',
                font: '9px var(--mono)',
                textTransform: 'uppercase',
                color: '#fff',
                textDecoration: 'none',
                transition: '0.35s',
                letterSpacing: '0.1em',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = '#fff';
                (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
                (e.currentTarget as HTMLElement).style.color = '#fff';
              }}
            >
              GitHub ↗
            </a>
            <a
              href={contactInfo.whatsapp}
              target="_blank" rel="noopener"
              style={{
                border: '1px solid rgba(255,255,255,0.55)',
                padding: '13px 15px',
                font: '9px var(--mono)',
                textTransform: 'uppercase',
                color: '#fff',
                textDecoration: 'none',
                transition: '0.35s',
                letterSpacing: '0.1em',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.background = '#fff';
                (e.currentTarget as HTMLElement).style.color = 'var(--accent)';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.background = 'transparent';
                (e.currentTarget as HTMLElement).style.color = '#fff';
              }}
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-bottom-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .contact-bottom-grid div { flex-wrap: wrap; }
        }
      `}</style>
    </section>
  );
};
