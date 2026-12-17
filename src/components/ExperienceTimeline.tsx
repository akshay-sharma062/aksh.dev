'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, GraduationCap } from 'lucide-react';
import { experience } from '@/data/experience';
import { prefersReducedMotion } from '@/lib/motion';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const EDUCATION = [
  {
    degree: 'Master of Computer Applications',
    short: 'MCA',
    institution: 'University of Rajasthan, Jaipur',
  },
  {
    degree: 'Bachelor of Computer Applications',
    short: 'BCA',
    institution: 'Rajasthan Technical University, Kota',
  },
  {
    degree: 'Senior Secondary',
    short: 'XII',
    institution: 'Board of Secondary Education, Rajasthan',
  },
];

export const ExperienceTimeline = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-glow-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: '.exp-timeline-wrap',
            start: 'top 75%',
            end: 'bottom 80%',
            scrub: 0.8,
          },
        }
      );

      gsap.from('.job-card', {
        y: 44,
        opacity: 0,
        stagger: 0.14,
        duration: 0.8,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.exp-timeline-wrap', start: 'top 80%', once: true },
      });

      gsap.from('.edu-item', {
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.edu-section-wrap', start: 'top 85%', once: true },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={ref}
      id="experience"
      style={{
        padding: '9vw 4vw',
        background: 'var(--bg-elevated)',
        color: 'var(--ice)',
        position: 'relative',
        borderBottom: '1px solid var(--line)',
      }}
    >
      {/* Experience Header */}
      <div style={{ marginBottom: 56 }}>
        <div
          style={{
            font: '500 10px var(--mono)',
            color: 'var(--lime)',
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            marginBottom: 14,
          }}
        >
          {'// 05 — EXPERIENCE'}
        </div>
        <h2
          style={{
            font: '700 clamp(2.6rem, 5.4vw, 5rem)/0.9 var(--serif)',
            letterSpacing: '-0.05em',
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          Where I&apos;ve <span style={{ color: 'var(--lime)' }}>Worked</span>
        </h2>
      </div>

      {/* Vertical Glowing Timeline */}
      <div
        className="exp-timeline-wrap"
        style={{
          position: 'relative',
          paddingLeft: 38,
          display: 'grid',
          gap: 26,
          maxWidth: 1080,
        }}
      >
        {/* Background track */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 11,
            top: 8,
            bottom: 8,
            width: 2,
            background: 'rgba(240,243,248,0.1)',
          }}
        />
        {/* Animated glowing fill */}
        <div
          aria-hidden="true"
          className="timeline-glow-line"
          style={{
            position: 'absolute',
            left: 11,
            top: 8,
            bottom: 8,
            width: 2,
            background: 'linear-gradient(180deg, var(--lime), var(--violet))',
            boxShadow: '0 0 14px rgba(199,243,107,0.5)',
          }}
        />

        {experience.map((job, idx) => (
          <article
            key={job.id}
            className="job-card glass-panel"
            style={{
              position: 'relative',
              borderRadius: 20,
              padding: '28px 30px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
            }}
          >
            {/* Timeline node dot */}
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                left: -34,
                top: 32,
                width: 14,
                height: 14,
                borderRadius: '50%',
                background: idx === 0 ? 'var(--lime)' : 'var(--violet)',
                border: '3px solid var(--bg-elevated)',
                boxShadow: `0 0 14px ${idx === 0 ? '#C7F36B' : '#8B5CF6'}`,
              }}
            />

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: 14,
                marginBottom: 18,
              }}
            >
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    font: '500 10px var(--mono)',
                    color: idx === 0 ? 'var(--lime)' : 'var(--violet)',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    marginBottom: 8,
                  }}
                >
                  <Briefcase size={13} />
                  {job.company}
                </div>
                <h3
                  style={{
                    font: '700 clamp(1.35rem, 2.4vw, 1.9rem) var(--serif)',
                    letterSpacing: '-0.03em',
                    margin: 0,
                  }}
                >
                  {job.role}
                </h3>
              </div>

              <span
                style={{
                  padding: '7px 13px',
                  borderRadius: 999,
                  border: '1px solid var(--line)',
                  background: 'rgba(8,11,18,0.6)',
                  font: '500 10px var(--mono)',
                  color: 'var(--ice)',
                  letterSpacing: '0.08em',
                }}
              >
                {job.start} — {job.end}
              </span>
            </div>

            <ul
              style={{
                margin: 0,
                paddingLeft: 18,
                display: 'grid',
                gap: 9,
                color: 'var(--slate)',
                fontSize: 14,
                lineHeight: 1.65,
              }}
            >
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Compact Education Section */}
      <div
        id="education"
        className="edu-section-wrap"
        style={{
          marginTop: 72,
          paddingTop: 52,
          borderTop: '1px solid var(--line)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            font: '500 10px var(--mono)',
            color: 'var(--violet)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: 24,
          }}
        >
          <GraduationCap size={15} />
          EDUCATION
        </div>

        <div
          className="edu-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 18,
          }}
        >
          {EDUCATION.map((edu) => (
            <div
              key={edu.short}
              className="edu-item glass-panel"
              style={{
                borderRadius: 16,
                padding: 22,
              }}
            >
              <div
                style={{
                  font: '700 11px var(--mono)',
                  color: 'var(--lime)',
                  letterSpacing: '0.12em',
                  marginBottom: 8,
                }}
              >
                {edu.short}
              </div>
              <h4 style={{ font: '600 16px var(--serif)', margin: '0 0 6px', color: 'var(--ice)' }}>
                {edu.degree}
              </h4>
              <p style={{ fontSize: 13, color: 'var(--slate)', margin: 0 }}>{edu.institution}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .edu-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .exp-timeline-wrap { padding-left: 26px !important; }
          .job-card { padding: 22px 20px !important; }
        }
      `}</style>
    </section>
  );
};
