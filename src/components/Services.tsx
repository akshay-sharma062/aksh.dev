'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Sparkles, ShoppingBag, Workflow, Terminal } from 'lucide-react';

const TOOLBOX = [
  {
    id: 'frontend',
    num: '01',
    title: 'Frontend',
    icon: Code2,
    accent: '#C7F36B',
    tags: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    num: '02',
    title: 'Backend',
    icon: Database,
    accent: '#8B5CF6',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs', 'JWT', 'MySQL'],
  },
  {
    id: 'creative',
    num: '03',
    title: 'Creative Development',
    icon: Sparkles,
    accent: '#C7F36B',
    tags: ['GSAP', 'ScrollTrigger', 'Three.js', 'Framer Motion', 'Figma'],
  },
  {
    id: 'ecommerce',
    num: '04',
    title: 'E-Commerce',
    icon: ShoppingBag,
    accent: '#8B5CF6',
    tags: ['Shopify', 'Shopify Liquid'],
  },
  {
    id: 'automation',
    num: '05',
    title: 'Automation',
    icon: Workflow,
    accent: '#C7F36B',
    tags: ['Google Apps Script', 'Pabbly Connect', 'Google Sheets', 'Meta Ads API', 'Webhooks', 'Gmail workflows'],
  },
  {
    id: 'deployment',
    num: '06',
    title: 'Deployment & Tools',
    icon: Terminal,
    accent: '#8B5CF6',
    tags: ['Git', 'GitHub', 'Vercel', 'Netlify', 'Jira'],
  },
];

export const Services = () => {
  const [activeId, setActiveId] = useState<string>('all');

  const visibleCategories = activeId === 'all' ? TOOLBOX : TOOLBOX.filter((t) => t.id === activeId);

  return (
    <section
      id="skills"
      style={{
        padding: '9vw 4vw',
        background: 'var(--bg)',
        color: 'var(--ice)',
        position: 'relative',
        borderBottom: '1px solid var(--line)',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 30,
          flexWrap: 'wrap',
          marginBottom: 40,
        }}
      >
        <div>
          <div
            style={{
              font: '500 10px var(--mono)',
              color: 'var(--lime)',
              textTransform: 'uppercase',
              letterSpacing: '0.16em',
              marginBottom: 14,
            }}
          >
            {'// 04 — INTERACTIVE 3D TOOLBOX'}
          </div>
          <h2
            style={{
              font: '700 clamp(2.6rem, 5.5vw, 5.2rem)/0.9 var(--serif)',
              letterSpacing: '-0.05em',
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            My Digital <span style={{ color: 'var(--lime)' }}>Toolbox</span>
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            type="button"
            onClick={() => setActiveId('all')}
            style={{
              padding: '8px 14px',
              borderRadius: 999,
              border: activeId === 'all' ? '1px solid var(--lime)' : '1px solid var(--line)',
              background: activeId === 'all' ? 'var(--lime)' : 'rgba(14,19,32,0.7)',
              color: activeId === 'all' ? '#080B12' : 'var(--ice)',
              font: '500 10px var(--mono)',
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            All Stack
          </button>
          {TOOLBOX.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveId(cat.id)}
              style={{
                padding: '8px 14px',
                borderRadius: 999,
                border: activeId === cat.id ? `1px solid ${cat.accent}` : '1px solid var(--line)',
                background: activeId === cat.id ? cat.accent : 'rgba(14,19,32,0.7)',
                color: activeId === cat.id ? '#080B12' : 'var(--ice)',
                font: '500 10px var(--mono)',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Floating Skill Cards Grid */}
      <div
        className="toolbox-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: 20,
          perspective: 1200,
        }}
      >
        {visibleCategories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.article
              key={cat.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -8, rotateX: 3, rotateY: idx % 2 === 0 ? -3 : 3 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel preserve-3d"
              style={{
                borderRadius: 20,
                padding: 26,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: 245,
                boxShadow: '0 22px 50px rgba(0,0,0,0.4)',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 22,
                  }}
                >
                  <div
                    style={{
                      width: 42,
                      height: 42,
                      borderRadius: 12,
                      display: 'grid',
                      placeItems: 'center',
                      background: `${cat.accent}18`,
                      border: `1px solid ${cat.accent}44`,
                    }}
                  >
                    <Icon size={19} color={cat.accent} />
                  </div>
                  <span style={{ font: '500 10px var(--mono)', color: 'var(--slate)' }}>{cat.num}</span>
                </div>

                <h3
                  style={{
                    font: '700 1.4rem var(--serif)',
                    letterSpacing: '-0.03em',
                    margin: '0 0 18px',
                    color: 'var(--ice)',
                  }}
                >
                  {cat.title}
                </h3>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {cat.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: '6px 11px',
                      borderRadius: 999,
                      border: '1px solid var(--line)',
                      background: 'rgba(240,243,248,0.03)',
                      font: '400 10px var(--mono)',
                      color: 'var(--ice)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 980px) {
          .toolbox-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 620px) {
          .toolbox-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
