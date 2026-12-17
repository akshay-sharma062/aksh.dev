'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, Sparkles } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/motion';
import { projects, type ProjectFilter } from '@/data/projects';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const FILTER_TABS: { label: string; value: ProjectFilter }[] = [
  { label: 'All Projects', value: 'All' },
  { label: 'E-Commerce', value: 'E-Commerce' },
  { label: 'Interactive Web', value: 'Interactive Web' },
  { label: 'Full Stack', value: 'Full Stack' },
];

export const ProjectShowcase = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProg, setScrollProg] = useState(0);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const featuredProjects = useMemo(() => projects.filter((p) => p.featured), []);
  // Reverse DOM order so animating xPercent from -(n-1)/n*100 -> 0 moves cards LEFT TO RIGHT
  const reversedFeatured = useMemo(() => [...featuredProjects].reverse(), [featuredProjects]);

  const filteredProjects = useMemo(
    () => (activeFilter === 'All' ? projects : projects.filter((p) => p.filterGroup === activeFilter)),
    [activeFilter]
  );

  // Desktop Pinned Left-to-Right GSAP ScrollTrigger using matchMedia for clean resize/mobile handling
  useEffect(() => {
    const stage = pinStageRef.current;
    const track = trackRef.current;
    if (!stage || !track || prefersReducedMotion()) return;

    const n = featuredProjects.length;
    if (n <= 1) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px)', () => {
      const startPercent = -(((n - 1) / n) * 100);
      const cards = gsap.utils.toArray<HTMLElement>('.proj-card', track);

      const tween = gsap.fromTo(
        track,
        { xPercent: startPercent },
        { xPercent: 0, ease: 'none', paused: true }
      );

      const st = ScrollTrigger.create({
        animation: tween,
        trigger: stage,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        start: 'top 78px',
        end: () => `+=${Math.max(1200, (n - 1) * Math.round(window.innerWidth * 0.65))}`,
        scrub: 0.85,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setScrollProg(self.progress);
          const idx = Math.min(n - 1, Math.round(self.progress * (n - 1)));
          setActiveIndex(idx);

          cards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            const center = rect.left + rect.width / 2;
            const dist = (center - window.innerWidth / 2) / window.innerWidth;
            gsap.set(card, {
              scale: Math.max(0.92, 1 - Math.abs(dist) * 0.08),
              rotateY: dist * -6,
              opacity: Math.max(0.55, 1 - Math.abs(dist) * 0.35),
            });
          });
        },
      });

      return () => {
        st.kill();
        tween.kill();
        gsap.set(cards, { clearProps: 'transform,opacity' });
        gsap.set(track, { clearProps: 'transform' });
      };
    });

    return () => mm.revert();
  }, [featuredProjects.length]);

  const openProject = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const n = featuredProjects.length;

  return (
    <section
      ref={sectionRef}
      id="work"
      style={{
        padding: '7vw 4vw 6vw',
        background: 'var(--bg)',
        color: 'var(--ice)',
        position: 'relative',
        borderBottom: '1px solid var(--line)',
      }}
    >
      {/* Section Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 30,
          flexWrap: 'wrap',
          marginBottom: 32,
        }}
      >
        <div>
          <div
            style={{
              font: '500 10px var(--mono)',
              color: 'var(--lime)',
              textTransform: 'uppercase',
              letterSpacing: '0.16em',
              marginBottom: 12,
            }}
          >
            {'// 02 — SIGNATURE SHOWCASE (LEFT → RIGHT)'}
          </div>
          <h2
            style={{
              font: '700 clamp(2.6rem, 5.8vw, 5.4rem)/0.88 var(--serif)',
              letterSpacing: '-0.06em',
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            Selected <span style={{ color: 'var(--lime)' }}>Works</span>
          </h2>
        </div>

        <p style={{ maxWidth: 420, color: 'var(--slate)', fontSize: 14.5, lineHeight: 1.7, margin: 0 }}>
          Experiments, products, and digital experiences built with purpose. Every project below is
          verified live in production.
        </p>
      </div>

      {/* Desktop Pinned Left-to-Right Horizontal Stage */}
      <div
        ref={pinStageRef}
        className="desktop-proj-stage"
        style={{
          height: 'calc(100vh - 96px)',
          minHeight: 540,
          maxHeight: 760,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          overflow: 'hidden',
          perspective: 1600,
        }}
      >
        {/* Progress HUD */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
            padding: '0 4px',
            font: '500 10px var(--mono)',
            letterSpacing: '0.14em',
            color: 'var(--slate)',
          }}
        >
          <span>
            LIVE PROJECT{' '}
            <strong style={{ color: 'var(--lime)' }}>
              {String(activeIndex + 1).padStart(2, '0')}
            </strong>{' '}
            / {String(n).padStart(2, '0')}
          </span>
          <div
            style={{
              width: 200,
              height: 3,
              background: 'rgba(240,243,248,0.12)',
              overflow: 'hidden',
              borderRadius: 999,
            }}
          >
            <div
              style={{
                width: `${Math.max(12, scrollProg * 100)}%`,
                height: '100%',
                background: 'linear-gradient(90deg, var(--violet), var(--lime))',
                transition: 'width 0.1s linear',
              }}
            />
          </div>
        </div>

        {/* Horizontal Track */}
        <div
          ref={trackRef}
          className="preserve-3d"
          style={{
            width: `${n * 100}%`,
            display: 'flex',
            alignItems: 'center',
            willChange: 'transform',
          }}
        >
          {reversedFeatured.map((project, revIdx) => {
            const realIdx = n - 1 - revIdx;
            const isAlt = realIdx % 2 === 1;
            return (
              <div
                key={project.id}
                style={{
                  width: `${100 / n}%`,
                  flexShrink: 0,
                  padding: '0 1.2vw',
                }}
              >
                <article
                  className="proj-card glass-panel preserve-3d"
                  tabIndex={0}
                  role="link"
                  aria-label={`Open ${project.title}`}
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest('a,button')) return;
                    openProject(project.liveUrl);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProject(project.liveUrl);
                    }
                  }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isAlt ? '0.92fr 1.28fr' : '1.28fr 0.92fr',
                    borderRadius: 24,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: '1px solid rgba(240,243,248,0.14)',
                    boxShadow: '0 28px 80px rgba(0,0,0,0.55)',
                    background: '#0B0F1A',
                    alignItems: 'stretch',
                  }}
                >
                  {/* Screenshot Column (1440:1000 aspect ratio) */}
                  <div
                    style={{
                      order: isAlt ? 2 : 1,
                      position: 'relative',
                      overflow: 'hidden',
                      aspectRatio: '1440 / 1000',
                      background: '#0E1320',
                    }}
                  >
                    <img
                      src={project.screenshot}
                      alt={`${project.title} live website screenshot`}
                      loading="eager"
                      className="proj-img-zoom"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'top center',
                        display: 'block',
                        transition: 'transform 0.75s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        padding: '6px 12px',
                        borderRadius: 999,
                        background: 'rgba(8,11,18,0.86)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid var(--line)',
                        font: '500 10px var(--mono)',
                        color: 'var(--lime)',
                      }}
                    >
                      {String(realIdx + 1).padStart(2, '0')} · LIVE
                    </span>
                  </div>

                  {/* Content Column */}
                  <div
                    style={{
                      order: isAlt ? 1 : 2,
                      padding: '32px 34px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      background: 'linear-gradient(155deg, rgba(14,19,32,0.94), rgba(8,11,18,0.98))',
                    }}
                  >
                    <div>
                      <div
                        style={{
                          font: '500 10px var(--mono)',
                          letterSpacing: '0.14em',
                          textTransform: 'uppercase',
                          color: isAlt ? 'var(--violet)' : 'var(--lime)',
                          marginBottom: 12,
                        }}
                      >
                        {project.category} · {project.year}
                      </div>

                      <h3
                        style={{
                          font: '700 clamp(1.85rem, 3vw, 2.8rem)/0.98 var(--serif)',
                          letterSpacing: '-0.04em',
                          textTransform: 'uppercase',
                          margin: '0 0 14px',
                          color: 'var(--ice)',
                        }}
                      >
                        {project.title}
                      </h3>

                      <p
                        style={{
                          fontSize: 14,
                          lineHeight: 1.68,
                          color: 'var(--slate)',
                          margin: '0 0 20px',
                        }}
                      >
                        {project.description}
                      </p>
                    </div>

                    <div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 22 }}>
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            style={{
                              padding: '6px 10px',
                              borderRadius: 999,
                              border: '1px solid var(--line)',
                              font: '400 9px var(--mono)',
                              textTransform: 'uppercase',
                              color: 'var(--ice)',
                              background: 'rgba(240,243,248,0.03)',
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 8,
                            padding: '11px 18px',
                            borderRadius: 999,
                            background: 'var(--lime)',
                            color: '#080B12',
                            font: '600 10px var(--mono)',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                          }}
                        >
                          Live Website
                          <ArrowUpRight size={14} />
                        </a>

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 7,
                              padding: '11px 16px',
                              borderRadius: 999,
                              border: '1px solid var(--line)',
                              color: 'var(--ice)',
                              font: '500 10px var(--mono)',
                              letterSpacing: '0.1em',
                              textTransform: 'uppercase',
                            }}
                          >
                            <Code2 size={13} />
                            GitHub
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Touch-Friendly Horizontal Snap Carousel */}
      <div
        className="mobile-proj-carousel"
        style={{
          display: 'none',
          gap: 16,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          paddingBottom: 14,
        }}
      >
        {featuredProjects.map((project, idx) => (
          <article
            key={project.id}
            className="glass-panel"
            style={{
              flex: '0 0 86vw',
              scrollSnapAlign: 'start',
              borderRadius: 20,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ aspectRatio: '1440 / 1000', position: 'relative', overflow: 'hidden' }}>
              <img
                src={project.screenshot}
                alt={`${project.title} live website screenshot`}
                loading="eager"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
              />
            </div>
            <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ font: '500 9px var(--mono)', color: 'var(--lime)', letterSpacing: '0.12em' }}>
                {String(idx + 1).padStart(2, '0')} · {project.category}
              </div>
              <h3 style={{ font: '700 1.4rem var(--serif)', margin: 0 }}>{project.title}</h3>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--slate)', margin: 0 }}>
                {project.description}
              </p>
              <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    padding: '9px 14px',
                    borderRadius: 999,
                    background: 'var(--lime)',
                    color: '#080B12',
                    font: '600 9px var(--mono)',
                    textTransform: 'uppercase',
                  }}
                >
                  Live Website ↗
                </a>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      padding: '9px 14px',
                      borderRadius: 999,
                      border: '1px solid var(--line)',
                      color: 'var(--ice)',
                      font: '500 9px var(--mono)',
                      textTransform: 'uppercase',
                    }}
                  >
                    GitHub ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* ─── Explore All Live Projects Grid ─── */}
      <div
        id="all-projects"
        style={{
          marginTop: 56,
          paddingTop: 48,
          borderTop: '1px solid var(--line)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 24,
            flexWrap: 'wrap',
            marginBottom: 32,
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                font: '500 10px var(--mono)',
                color: 'var(--violet)',
                textTransform: 'uppercase',
                letterSpacing: '0.16em',
                marginBottom: 10,
              }}
            >
              <Sparkles size={13} />
              VERIFIED LIVE DEPLOYMENTS
            </div>
            <h3
              style={{
                font: '700 clamp(1.9rem, 3.8vw, 3.2rem)/0.94 var(--serif)',
                letterSpacing: '-0.05em',
                textTransform: 'uppercase',
                margin: 0,
              }}
            >
              All Live Projects ({filteredProjects.length})
            </h3>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="tablist" aria-label="Filter projects">
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab.value;
              const count =
                tab.value === 'All'
                  ? projects.length
                  : projects.filter((p) => p.filterGroup === tab.value).length;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(tab.value)}
                  style={{
                    padding: '9px 15px',
                    borderRadius: 999,
                    border: active ? '1px solid var(--lime)' : '1px solid var(--line)',
                    background: active ? 'var(--lime)' : 'rgba(14,19,32,0.7)',
                    color: active ? '#080B12' : 'var(--ice)',
                    font: '500 10px var(--mono)',
                    letterSpacing: '0.09em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="archive-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 24,
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="vault-card glass-panel"
                tabIndex={0}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('a,button')) return;
                  openProject(project.liveUrl);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProject(project.liveUrl);
                  }
                }}
                style={{
                  borderRadius: 20,
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  transition: 'transform 0.35s ease, border-color 0.35s ease',
                }}
              >
                <div style={{ aspectRatio: '1440 / 1000', position: 'relative', overflow: 'hidden' }}>
                  <img
                    src={project.screenshot}
                    alt={`${project.title} live website screenshot`}
                    loading="eager"
                    className="proj-img-zoom"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      display: 'block',
                      transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: 14,
                      right: 14,
                      padding: '5px 10px',
                      borderRadius: 999,
                      background: 'rgba(8,11,18,0.85)',
                      border: '1px solid var(--line)',
                      font: '500 9px var(--mono)',
                      color: 'var(--lime)',
                    }}
                  >
                    LIVE · {project.year}
                  </span>
                </div>

                <div style={{ padding: 24, display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div
                    style={{
                      font: '500 9px var(--mono)',
                      letterSpacing: '0.13em',
                      textTransform: 'uppercase',
                      color: 'var(--violet)',
                      marginBottom: 8,
                    }}
                  >
                    {project.category}
                  </div>

                  <h4
                    style={{
                      font: '700 1.4rem/1.1 var(--serif)',
                      letterSpacing: '-0.03em',
                      margin: '0 0 10px',
                      color: 'var(--ice)',
                    }}
                  >
                    {project.title}
                  </h4>

                  <p
                    style={{
                      fontSize: 13.5,
                      lineHeight: 1.65,
                      color: 'var(--slate)',
                      margin: '0 0 16px',
                      flex: 1,
                    }}
                  >
                    {project.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          font: '400 9px var(--mono)',
                          padding: '5px 9px',
                          borderRadius: 999,
                          border: '1px solid var(--line)',
                          color: 'var(--ice)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      gap: 10,
                      paddingTop: 14,
                      borderTop: '1px solid var(--line)',
                    }}
                  >
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '9px 14px',
                        borderRadius: 999,
                        background: 'var(--lime)',
                        color: '#080B12',
                        font: '600 9.5px var(--mono)',
                        textTransform: 'uppercase',
                      }}
                    >
                      Live Website
                      <ArrowUpRight size={13} />
                    </a>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          padding: '9px 14px',
                          borderRadius: 999,
                          border: '1px solid var(--line)',
                          color: 'var(--ice)',
                          font: '500 9.5px var(--mono)',
                          textTransform: 'uppercase',
                        }}
                      >
                        <Code2 size={12} />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <style>{`
        .proj-card:hover .proj-img-zoom,
        .vault-card:hover .proj-img-zoom {
          transform: scale(1.05);
        }
        .proj-card:hover,
        .vault-card:hover {
          border-color: rgba(199, 243, 107, 0.45) !important;
        }
        .vault-card:hover {
          transform: translateY(-6px);
        }
        @media (max-width: 900px) {
          .desktop-proj-stage { display: none !important; }
          .mobile-proj-carousel { display: flex !important; }
          .archive-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
