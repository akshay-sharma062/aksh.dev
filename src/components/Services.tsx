'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  {
    num: '01', title: 'Frontend',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'Tailwind', 'Bootstrap'],
  },
  {
    num: '02', title: 'Backend & Data',
    tags: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'REST APIs', 'JWT', 'MySQL'],
  },
  {
    num: '03', title: 'Motion & Design',
    tags: ['GSAP', 'ScrollTrigger', 'Framer', 'Three.js', 'Figma'],
  },
  {
    num: '04', title: 'Deployment',
    tags: ['Git', 'GitHub', 'Vercel', 'Netlify', 'Jira', 'Agile'],
  },
  {
    num: '05', title: 'Automation',
    tags: ['Apps Script', 'Pabbly', 'Google Sheets', 'Meta Ads API', 'Email workflows'],
  },
  {
    num: '06', title: 'Languages',
    tags: ['JavaScript', 'TypeScript', 'Python', 'C', 'C++'],
  },
];

export const Services = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    if (!ref.current) return;

    const ctx = gsap.context(() => {
      // Section head
      gsap.from('.skills-sec-num', {
        x: -25, opacity: 0, duration: 0.5,
        scrollTrigger: { trigger: '.skills-section-head', start: 'top 85%', once: true },
      });
      gsap.from('.skills-sec-title', {
        y: 90, opacity: 0, clipPath: 'inset(0 0 100% 0)',
        duration: 1.05, ease: 'expo.out',
        scrollTrigger: { trigger: '.skills-section-head', start: 'top 85%', once: true },
      });

      if (!reduce) {
        gsap.fromTo('.skills-intro', { y: 65, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'expo.out',
          scrollTrigger: { trigger: '.skills-intro', start: 'top 88%', once: true },
        });
        ref.current!.querySelectorAll<HTMLElement>('.skill-card').forEach(card => {
          gsap.fromTo(card, { y: 65, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.9, ease: 'expo.out',
            scrollTrigger: { trigger: card, start: 'top 88%', once: true },
          });
        });
      }

      // 3D tilt + Glow on mousemove
      const coarse = window.matchMedia('(pointer: coarse)').matches;
      ref.current!.querySelectorAll<HTMLElement>('.skill-card').forEach(card => {
        card.addEventListener('mousemove', (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
          card.style.setProperty('--my', (e.clientY - r.top) + 'px');
          if (!reduce && !coarse) {
            gsap.to(card, {
              rotationY: (px - 0.5) * 10,
              rotationX: -(py - 0.5) * 10,
              y: -6,
              background: '#1c1a17',
              duration: 0.35,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          }
        });
        card.addEventListener('mouseleave', () => {
          if (!reduce && !coarse) {
            gsap.to(card, {
              rotationY: 0,
              rotationX: 0,
              y: 0,
              background: 'var(--ink)',
              duration: 0.55,
              ease: 'elastic.out(1, 0.45)',
              overwrite: 'auto',
            });
          }
        });
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="skills"
      style={{ padding: '12vw 4vw', background: 'var(--ink)', color: 'var(--paper)', position: 'relative' }}
    >
      {/* Section head */}
      <div
        className="skills-section-head"
        style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: 25, marginBottom: '8vw' }}
      >
        <div
          className="skills-sec-num"
          style={{ font: '10px var(--mono)', color: 'var(--accent)', paddingTop: 10 }}
        >
          02
        </div>
        <div>
          <div style={{ font: '9px var(--mono)', color: '#8e8982', textTransform: 'uppercase', letterSpacing: '0.17em', marginBottom: 20 }}>
            {'// toolbox'}
          </div>
          <h2
            className="skills-sec-title"
            style={{
              font: '700 clamp(4rem, 11vw, 10rem)/0.75 var(--serif)',
              letterSpacing: '-0.105em',
              textTransform: 'uppercase',
              margin: 0, maxWidth: 1000,
            }}
          >
            Tools I<br />actually use.
          </h2>
        </div>
      </div>

      {/* Two-column layout */}
      <div
        style={{ display: 'grid', gridTemplateColumns: '1fr 1.8fr', gap: '7vw' }}
        className="skills-wrap"
      >
        <div
          className="skills-intro"
          style={{
            font: '500 clamp(2.2rem, 4vw, 4.5rem)/0.95 var(--serif)',
            letterSpacing: '-0.07em',
          }}
        >
          Code is the foundation.
          <br />
          <span style={{ color: 'var(--accent)' }}>Motion is the feeling.</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 1,
            background: 'rgba(238,233,223,0.18)',
            border: '1px solid rgba(238,233,223,0.18)',
          }}
          className="skills-grid"
        >
          {SKILLS.map(skill => (
            <article
              key={skill.num}
              className="skill-card card-3d-tilt"
              style={{
                background: 'var(--ink)',
                minHeight: 250,
                padding: 24,
                position: 'relative',
                overflow: 'hidden',
                transition: '0.55s cubic-bezier(0.16,1,0.3,1)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Cursor glow */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  width: 280, height: 280,
                  borderRadius: '50%',
                  left: 'var(--mx, 50%)',
                  top: 'var(--my, 50%)',
                  transform: 'translate(-50%, -50%)',
                  background: 'radial-gradient(circle, rgba(241,91,42,0.18), transparent 68%)',
                  opacity: 0,
                  pointerEvents: 'none',
                  transition: '0.25s',
                }}
                className="skill-glow"
              />

              <span
                style={{
                  position: 'absolute', right: 18, top: 16,
                  font: '9px var(--mono)', color: '#69645d',
                }}
              >
                {skill.num}
              </span>

              <h3
                style={{
                  font: '600 25px var(--serif)',
                  letterSpacing: '-0.04em',
                  margin: '0 0 80px',
                  color: 'var(--paper)',
                }}
              >
                {skill.title}
              </h3>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, position: 'absolute', left: 24, right: 24, bottom: 22 }}>
                {skill.tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      padding: '8px 9px',
                      border: '1px solid rgba(238,233,223,0.18)',
                      font: '8px var(--mono)',
                      textTransform: 'uppercase',
                      color: '#b8b1a7',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .skill-card:hover .skill-glow { opacity: 1 !important; }
        @media (max-width: 900px) {
          .skills-wrap { grid-template-columns: 1fr !important; gap: 50px !important; }
          .skills-grid { grid-template-columns: 1fr !important; }
          .skills-section-head { grid-template-columns: 55px 1fr !important; }
        }
        @media (max-width: 560px) {
          .skills-section-head { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
