'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MapPin, Briefcase, GraduationCap } from 'lucide-react';
import { experience } from '@/data/experience';
import { BrandLogo } from '@/components/BrandLogo';

const EDUCATION = [
  { short: 'MCA', degree: 'Master of Computer Applications', institution: 'University of Rajasthan, Jaipur' },
  { short: 'BCA', degree: 'Bachelor of Computer Applications', institution: 'Rajasthan Technical University, Kota' },
  { short: 'XII', degree: 'Senior Secondary', institution: 'Board of Secondary Education, Rajasthan' },
];

export const AboutSection = () => {
  const [showTimeline, setShowTimeline] = useState(false);

  return (
    <section
      id="about"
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
            {'// INDEPENDENT DEVELOPER · AKSH.DEV'}
          </div>

          <h2
            style={{
              font: '700 clamp(2.6rem, 5.4vw, 5rem)/0.9 var(--serif)',
              letterSpacing: '-0.06em',
              textTransform: 'uppercase',
              margin: '0 0 26px',
              color: 'var(--ice)',
            }}
          >
            THE MIND BEHIND
            <br />
            <span style={{ color: 'var(--accent)' }}>THE SYSTEMS.</span>
          </h2>

          <p style={{ fontSize: 16, lineHeight: 1.75, color: 'var(--ice)', maxWidth: 600, margin: '0 0 16px' }}>
            I&apos;m Akshay Sharma, an independent developer and automation engineer based in Jaipur,
            India. I combine full-stack architecture, creative 3D web engineering, Shopify craft,
            and intelligent workflow automation to build digital products that feel alive.
          </p>

          <p style={{ fontSize: 14.5, lineHeight: 1.75, color: 'var(--slate)', maxWidth: 600, margin: '0 0 28px' }}>
            From custom Shopify storefronts and full-stack Next.js platforms to multi-client Meta Ads
            reporting and Pabbly/Apps Script pipelines — every system is built for clarity, motion,
            and measurable reliability.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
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
              JAIPUR, INDIA
            </span>

            <button
              type="button"
              onClick={() => setShowTimeline((v) => !v)}
              className="glass-panel"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 16px',
                borderRadius: 999,
                font: '500 10px var(--mono)',
                color: 'var(--accent)',
                borderColor: 'var(--accent)',
                cursor: 'pointer',
                textTransform: 'uppercase',
              }}
            >
              {showTimeline ? 'Hide Background & Education' : 'View Experience & Education'}
              <ChevronDown
                size={14}
                style={{
                  transform: showTimeline ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.25s ease',
                }}
              />
            </button>
          </div>
        </div>

        {/* Abstract Circular Brand Composition */}
        <div
          style={{
            position: 'relative',
            minHeight: 340,
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <div
            className="anim-orbit-slow"
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: 300,
              height: 300,
              borderRadius: '50%',
              border: '1px dashed rgba(255, 77, 28, 0.4)',
            }}
          />
          <div
            className="glass-panel"
            style={{
              padding: '34px 30px',
              borderRadius: 24,
              display: 'grid',
              placeItems: 'center',
              gap: 18,
              textAlign: 'center',
              maxWidth: 320,
              borderColor: 'rgba(255, 77, 28, 0.3)',
            }}
          >
            <BrandLogo size={88} showText={false} />
            <div style={{ font: '700 16px var(--serif)', letterSpacing: '-0.02em', color: 'var(--ice)' }}>
              AKSH.DEV STUDIO
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 14,
                width: '100%',
                paddingTop: 14,
                borderTop: '1px solid var(--line)',
              }}
            >
              <div>
                <div style={{ font: '700 1.4rem var(--serif)', color: 'var(--accent)' }}>8</div>
                <div style={{ font: '400 8.5px var(--mono)', color: 'var(--slate)' }}>LIVE SITES</div>
              </div>
              <div>
                <div style={{ font: '700 1.4rem var(--serif)', color: 'var(--accent)' }}>13+</div>
                <div style={{ font: '400 8.5px var(--mono)', color: 'var(--slate)' }}>AUTOMATED</div>
              </div>
              <div>
                <div style={{ font: '700 1.4rem var(--serif)', color: 'var(--accent)' }}>3</div>
                <div style={{ font: '400 8.5px var(--mono)', color: 'var(--slate)' }}>ROLES</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable Compact Experience & Education */}
      <AnimatePresence>
        {showTimeline && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ overflow: 'hidden', marginTop: 36 }}
          >
            <div
              className="exp-edu-split"
              style={{
                display: 'grid',
                gridTemplateColumns: '1.35fr 0.85fr',
                gap: 24,
                paddingTop: 30,
                borderTop: '1px solid var(--line)',
              }}
            >
              <div style={{ display: 'grid', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, font: '500 10px var(--mono)', color: 'var(--accent)' }}>
                  <Briefcase size={14} />
                  VERIFIED EXPERIENCE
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
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, font: '500 10px var(--mono)', color: 'var(--accent2)' }}>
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
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .about-studio-grid, .exp-edu-split { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
