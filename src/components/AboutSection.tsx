'use client';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { experience } from '@/data/experience';
import { BrandLogo } from '@/components/BrandLogo';

const EDUCATION = [
  { short: 'MCA', degree: 'Master of Computer Applications', institution: 'University of Rajasthan, Jaipur' },
  { short: 'BCA', degree: 'Bachelor of Computer Applications', institution: 'Rajasthan Technical University, Kota' },
  { short: 'XII', degree: 'Senior Secondary', institution: 'Board of Secondary Education, Rajasthan' },
];

export const AboutSection = () => {
  return (
    <section
      id="chapter-06"
      style={{
        padding: '9vw 4vw',
        position: 'relative',
        zIndex: 2,
        background: 'transparent',
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div
        className="about-studio-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: '5vw',
          alignItems: 'center',
          marginBottom: 56,
        }}
      >
        <div>
          <div
            style={{
              font: '500 10px var(--mono)',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              marginBottom: 16,
            }}
          >
            {'// CHAPTER 06 — THE PERSON'}
          </div>

          <h2
            style={{
              font: '700 clamp(2.5rem, 5.2vw, 4.8rem)/0.9 var(--serif)',
              letterSpacing: '-0.06em',
              textTransform: 'uppercase',
              margin: '0 0 26px',
              color: 'var(--ice)',
            }}
          >
            BEHIND EVERY CREATION,
            <br />
            <span style={{ color: 'var(--accent)' }}>THERE&apos;S A CURIOSITY.</span>
          </h2>

          <p style={{ fontSize: 16.5, lineHeight: 1.75, color: 'var(--ice)', maxWidth: 620, margin: '0 0 16px' }}>
            I started with curiosity about how digital things work. That curiosity turned into an
            interest in building websites and applications.
          </p>

          <p style={{ fontSize: 15, lineHeight: 1.75, color: 'var(--slate)', maxWidth: 620, margin: '0 0 26px' }}>
            Over time, I started exploring immersive 3D experiences, full-stack engineering, and
            automation systems. Today, I turn ideas into working digital experiences from Jaipur,
            India.
          </p>

          <span
            className="glass-panel"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 16px',
              borderRadius: 999,
              font: '500 10px var(--mono)',
              color: 'var(--ice)',
            }}
          >
            <MapPin size={13} color="var(--accent)" />
            AKSHAY SHARMA · JAIPUR, INDIA
          </span>
        </div>

        {/* Circular Architectural Frame */}
        <div
          style={{
            position: 'relative',
            minHeight: 300,
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <div
            className="anim-orbit-slow"
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: 280,
              height: 280,
              borderRadius: '50%',
              border: '1px dashed rgba(255, 77, 28, 0.45)',
            }}
          />
          <div
            className="glass-panel"
            style={{
              padding: '30px 28px',
              borderRadius: '50%',
              width: 220,
              height: 220,
              display: 'grid',
              placeItems: 'center',
              borderColor: 'rgba(255, 77, 28, 0.35)',
            }}
          >
            <BrandLogo size={110} showText={false} />
          </div>
        </div>
      </div>

      {/* Cinematic Journey Timeline (Experience & Education) */}
      <div
        className="exp-edu-split"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.35fr 0.85fr',
          gap: 24,
          paddingTop: 36,
          borderTop: '1px solid var(--line)',
        }}
      >
        <div style={{ display: 'grid', gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, font: '500 10px var(--mono)', color: 'var(--accent)', letterSpacing: '0.14em' }}>
            <Briefcase size={14} />
            JOURNEY & EXPERIENCE
          </div>
          {experience.map((job) => (
            <div key={job.id} className="glass-panel" style={{ borderRadius: 16, padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                <strong style={{ font: '700 15px var(--serif)', color: 'var(--ice)' }}>
                  {job.role} · <span style={{ color: 'var(--accent)' }}>{job.company}</span>
                </strong>
                <span style={{ font: '400 10px var(--mono)', color: 'var(--slate)' }}>
                  {job.start} — {job.end}
                </span>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, lineHeight: 1.6, color: 'var(--slate)' }}>
                {job.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, font: '500 10px var(--mono)', color: 'var(--accent2)', letterSpacing: '0.14em' }}>
            <GraduationCap size={14} />
            EDUCATION
          </div>
          {EDUCATION.map((edu) => (
            <div key={edu.short} className="glass-panel" style={{ borderRadius: 16, padding: 18 }}>
              <div style={{ font: '700 10px var(--mono)', color: 'var(--accent)', marginBottom: 4 }}>
                {edu.short}
              </div>
              <div style={{ font: '600 14.5px var(--serif)', color: 'var(--ice)', marginBottom: 4 }}>
                {edu.degree}
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--slate)' }}>{edu.institution}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .about-studio-grid, .exp-edu-split { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
