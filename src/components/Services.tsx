'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Compass, Layers, Box, ShoppingBag, Workflow } from 'lucide-react';

const CAPABILITIES = [
  {
    num: '01',
    title: 'FRONTEND ENGINEERING',
    icon: Compass,
    description: 'Crafting responsive, accessible interfaces with crisp typography and fluid layouts.',
    tags: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    num: '02',
    title: 'BACKEND ENGINEERING',
    icon: Layers,
    description: 'Building reliable APIs, authentication flows, and scalable data architectures.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs', 'JWT', 'MySQL'],
  },
  {
    num: '03',
    title: '3D & MOTION',
    icon: Box,
    description: 'Turning static pages into spatial, scroll-choreographed WebGL and GSAP experiences.',
    tags: ['Three.js', 'GSAP', 'ScrollTrigger', 'Framer Motion', 'Figma'],
  },
  {
    num: '04',
    title: 'SHOPIFY DEVELOPMENT',
    icon: ShoppingBag,
    description: 'Custom storefronts, Liquid sections, and conversion-focused e-commerce craft.',
    tags: ['Shopify', 'Shopify Liquid', 'Custom Sections', 'Performance'],
  },
  {
    num: '05',
    title: 'AUTOMATION ENGINEERING',
    icon: Workflow,
    description: 'Connecting APIs, webhooks, and scripts so business operations run autonomously.',
    tags: ['Google Apps Script', 'Pabbly Connect', 'Google Sheets', 'Meta Ads API', 'Webhooks'],
  },
];

export const Services = () => {
  const [hovered, setHovered] = useState<string>('01');

  return (
    <section
      id="chapter-03"
      style={{
        padding: '9vw 4vw',
        background: 'transparent',
        color: 'var(--ice)',
        position: 'relative',
        zIndex: 2,
        borderBottom: '1px solid var(--line)',
      }}
    >
      <div style={{ marginBottom: 52 }}>
        <div
          style={{
            font: '500 10px var(--mono)',
            color: 'var(--accent)',
            textTransform: 'uppercase',
            letterSpacing: '0.18em',
            marginBottom: 14,
          }}
        >
          {'// CHAPTER 03 — THE CRAFT'}
        </div>
        <h2
          style={{
            font: '700 clamp(2.8rem, 6.2vw, 5.8rem)/0.88 var(--serif)',
            letterSpacing: '-0.06em',
            textTransform: 'uppercase',
            margin: '0 0 18px',
          }}
        >
          IDEAS DESERVE
          <br />
          <span style={{ color: 'var(--accent)' }}>TO BE BUILT.</span>
        </h2>
        <p style={{ maxWidth: 560, fontSize: 15, lineHeight: 1.7, color: 'var(--slate)', margin: 0 }}>
          Over time, curiosity became craft — exploring how wireframes, code, 3D geometry, and
          automation lock together into real systems.
        </p>
      </div>

      <div style={{ display: 'grid', gap: 14, perspective: 1200 }}>
        {CAPABILITIES.map((cap) => {
          const Icon = cap.icon;
          const active = hovered === cap.num;
          return (
            <motion.article
              key={cap.num}
              onMouseEnter={() => setHovered(cap.num)}
              onClick={() => setHovered(cap.num)}
              whileHover={{ x: 8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="cap-row glass-panel"
              style={{
                borderRadius: 20,
                padding: '26px 30px',
                display: 'grid',
                gridTemplateColumns: '74px 1.2fr 1.4fr auto',
                alignItems: 'center',
                gap: 24,
                cursor: 'pointer',
                borderColor: active ? 'var(--accent)' : 'var(--line)',
                boxShadow: active ? '0 0 42px rgba(255, 77, 28, 0.14)' : 'var(--shadow-card)',
              }}
            >
              <span style={{ font: '700 1.6rem var(--serif)', color: active ? 'var(--accent)' : 'var(--slate)' }}>
                {cap.num}
              </span>

              <div>
                <h3
                  style={{
                    font: '700 clamp(1.2rem, 2.1vw, 1.75rem) var(--serif)',
                    letterSpacing: '-0.03em',
                    margin: '0 0 8px',
                    color: 'var(--ice)',
                  }}
                >
                  {cap.title}
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {cap.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        font: '400 9px var(--mono)',
                        padding: '4px 9px',
                        borderRadius: 999,
                        border: '1px solid var(--line)',
                        color: 'var(--slate)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--slate)', margin: 0 }}>
                {cap.description}
              </p>

              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: '50%',
                  display: 'grid',
                  placeItems: 'center',
                  border: active ? '1.5px solid var(--accent)' : '1px solid var(--line)',
                  background: active ? 'rgba(255, 77, 28, 0.14)' : 'transparent',
                  transform: active ? 'rotateY(18deg) scale(1.08)' : 'rotateY(0deg) scale(1)',
                  transition: 'all 0.35s ease',
                }}
              >
                <Icon size={20} color={active ? 'var(--accent)' : 'var(--slate)'} />
              </div>
            </motion.article>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 960px) {
          .cap-row { grid-template-columns: 48px 1fr auto !important; }
          .cap-row > p { grid-column: 1 / -1; }
        }
      `}</style>
    </section>
  );
};
