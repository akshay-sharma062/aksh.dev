'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience } from '@/data/experience';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const EDUCATION = [
  { degree: 'MCA', title: 'Master of Computer Applications', institution: 'University of Rajasthan · Jaipur' },
  { degree: 'BCA', title: 'Bachelor of Computer Applications', institution: 'Rajasthan Technical University · Kota' },
  { degree: 'SENIOR SECONDARY', title: 'Commerce', institution: 'Board of Secondary Education, Rajasthan' },
];

export const ExperienceTimeline = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    if (!ref.current || reduce) return;

    const ctx = gsap.context(() => {
      gsap.from('.exp-sec-num', {
        x: -25, opacity: 0, duration: 0.5,
        scrollTrigger: { trigger: '.exp-section-head', start: 'top 85%', once: true },
      });
      gsap.from('.exp-sec-title', {
        y: 90, opacity: 0, clipPath: 'inset(0 0 100% 0)',
        duration: 1.05, ease: 'expo.out',
        scrollTrigger: { trigger: '.exp-section-head', start: 'top 85%', once: true },
      });

      ref.current!.querySelectorAll<HTMLElement>('.job-item').forEach(el => {
        gsap.fromTo(el, { y: 65, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
      ref.current!.querySelectorAll<HTMLElement>('.edu-card').forEach(el => {
        gsap.fromTo(el, { y: 65, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="experience"
      style={{ padding: '12vw 4vw', background: 'var(--paper)', position: 'relative' }}
    >
      {/* Section head */}
      <div
        className="exp-section-head"
        style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: 25, marginBottom: '8vw' }}
      >
        <div
          className="exp-sec-num"
          style={{ font: '10px var(--mono)', color: 'var(--accent)', paddingTop: 10 }}
        >
          03
        </div>
        <div>
          <div style={{ font: '9px var(--mono)', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.17em', marginBottom: 20 }}>
            {'// experience'}
          </div>
          <h2
            className="exp-sec-title"
            style={{
              font: '700 clamp(4rem, 11vw, 10rem)/0.75 var(--serif)',
              letterSpacing: '-0.105em',
              textTransform: 'uppercase',
              margin: 0, maxWidth: 1000,
            }}
          >
            Where I’ve<br />worked.
          </h2>
        </div>
      </div>

      {/* Jobs */}
      <div style={{ maxWidth: 1300, marginLeft: 'auto' }}>
        {experience.map((job, i) => (
          <article
            key={job.id}
            className="job-item"
            style={{
              display: 'grid',
              gridTemplateColumns: '190px 1fr',
              gap: '5vw',
              padding: '42px 0',
              borderTop: '1px solid var(--line)',
              ...(i === experience.length - 1 ? { borderBottom: '1px solid var(--line)' } : {}),
            }}
          >
            <div>
              <div
                style={{
                  font: '9px var(--mono)',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  lineHeight: 1.7,
                }}
              >
                {job.start} — {job.end}<br />
                <span style={{ color: 'var(--muted)' }}>Jaipur, India</span>
              </div>
            </div>

            <div>
              <div
                style={{
                  font: '600 clamp(2.3rem, 4.6vw, 4.5rem)/0.85 var(--serif)',
                  letterSpacing: '-0.08em',
                  textTransform: 'uppercase',
                }}
              >
                {job.role}
              </div>
              <div
                style={{
                  font: '9px var(--mono)',
                  textTransform: 'uppercase',
                  color: 'var(--muted)',
                  letterSpacing: '0.12em',
                  margin: '13px 0 27px',
                }}
              >
                {job.company}
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxWidth: 800 }}>
                {job.responsibilities.map((r, j) => (
                  <li
                    key={j}
                    style={{
                      fontSize: 13,
                      lineHeight: 1.8,
                      color: '#69645d',
                      margin: '8px 0',
                      paddingLeft: 18,
                      position: 'relative',
                    }}
                  >
                    <span
                      style={{ position: 'absolute', left: 0, color: 'var(--accent)' }}
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}

        {/* Education */}
        <div
          style={{
            marginTop: 90,
            font: '9px var(--mono)',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            letterSpacing: '0.16em',
          }}
        >
          {'// education'}
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 1,
            background: 'var(--line)',
            marginTop: 18,
          }}
          className="edu-grid"
        >
          {EDUCATION.map((edu, i) => (
            <div
              key={i}
              className="edu-card"
              style={{ padding: 25, background: 'var(--paper)' }}
            >
              <b style={{ display: 'block', font: '9px var(--mono)', color: 'var(--accent)', marginBottom: 18 }}>
                {edu.degree}
              </b>
              <strong style={{ display: 'block', font: '600 20px var(--serif)', lineHeight: 1.05 }}>
                {edu.title}
              </strong>
              <span style={{ display: 'block', color: 'var(--muted)', fontSize: 12, marginTop: 9 }}>
                {edu.institution}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .job-item { }
        @media (max-width: 900px) {
          .job-item { grid-template-columns: 1fr !important; gap: 12px !important; }
          .edu-grid { grid-template-columns: 1fr !important; }
          .exp-section-head { grid-template-columns: 55px 1fr !important; }
        }
        @media (max-width: 560px) {
          .exp-section-head { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
