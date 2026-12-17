'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, Sparkles } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/motion';
import { projects, type Project, type ProjectFilter } from '@/data/projects';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const FILTER_TABS: { label: string; value: ProjectFilter }[] = [
  { label: 'All Projects', value: 'All' },
  { label: 'E-Commerce', value: 'E-Commerce' },
  { label: 'Full Stack', value: 'Full Stack' },
  { label: 'Interactive Web', value: 'Interactive' },
  { label: 'Frontend', value: 'Frontend' },
  { label: 'Automation', value: 'Automation' },
];

const screenshotUrl = (url: string) =>
  `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;

const canMicrolink = (link: string) =>
  link.startsWith('http') && !link.includes('github.com');

function ProjectVisual({ project, index }: { project: Project; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);

  const src = project.image
    ? project.image
    : canMicrolink(project.link)
      ? screenshotUrl(project.link)
      : null;

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={`${project.title} preview`}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className="proj-img-zoom"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), filter 0.5s',
        }}
      />
    );
  }

  const accent = index % 2 === 0 ? '#C7F36B' : '#8B5CF6';
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: `radial-gradient(circle at 20% 20%, ${accent}26, #0E1320 72%)`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        aria-hidden="true"
        className="anim-orbit-slow"
        style={{
          position: 'absolute',
          right: -50,
          bottom: -50,
          width: 210,
          height: 210,
          borderRadius: '50%',
          border: `1px dashed ${accent}55`,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          font: '500 9px var(--mono)',
          letterSpacing: '0.14em',
          color: 'var(--slate)',
        }}
      >
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: accent }} />
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(240,243,248,0.2)' }} />
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(240,243,248,0.12)' }} />
        <span style={{ marginLeft: 8 }}>{project.category.toUpperCase()}</span>
      </div>

      <div
        style={{
          font: '700 clamp(1.6rem, 2.8vw, 2.5rem)/0.95 var(--serif)',
          letterSpacing: '-0.05em',
          textTransform: 'uppercase',
          color: 'var(--ice)',
        }}
      >
        {project.title}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          font: '9px var(--mono)',
          color: 'var(--slate)',
          borderTop: '1px solid var(--line)',
          paddingTop: 12,
        }}
      >
        <span>{project.technologies.slice(0, 3).join(' · ')}</span>
        <span style={{ color: accent }}>{project.year}</span>
      </div>
    </div>
  );
}

export const ProjectShowcase = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProg, setScrollProg] = useState(0);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const featuredProjects = useMemo(() => projects.filter((p) => p.featured), []);
  // Reverse order in DOM so animating xPercent from -(n-1)/n*100 -> 0 moves cards LEFT TO RIGHT
  const reversedFeatured = useMemo(() => [...featuredProjects].reverse(), [featuredProjects]);

  const filteredProjects = useMemo(
    () => (activeFilter === 'All' ? projects : projects.filter((p) => p.filterGroup === activeFilter)),
    [activeFilter]
  );

  // Desktop Left-to-Right Pinned Horizontal ScrollTrigger
  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    const reduce = prefersReducedMotion();
    const isMobile = window.innerWidth <= 900;
    if (reduce || isMobile) return;

    const n = featuredProjects.length;
    const startPercent = -(((n - 1) / n) * 100);

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.proj-card');

      const tween = gsap.fromTo(
        track,
        { xPercent: startPercent },
        {
          xPercent: 0,
          ease: 'none',
          paused: true,
        }
      );

      ScrollTrigger.create({
        animation: tween,
        trigger: scroller,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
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
              scale: Math.max(0.88, 1 - Math.abs(dist) * 0.14),
              rotateY: dist * -10,
              opacity: Math.max(0.45, 1 - Math.abs(dist) * 0.5),
            });
          });
        },
      });
    }, scroller);

    return () => ctx.revert();
  }, [featuredProjects.length]);

  const openProject = (url: string) => {
    if (url.startsWith('#')) {
      document.querySelector(url)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const n = featuredProjects.length;

  return (
    <section
      id="work"
      style={{
        padding: '8vw 4vw',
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
          marginBottom: 48,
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
            {'// 02 — SIGNATURE SHOWCASE (LEFT → RIGHT)'}
          </div>
          <h2
            style={{
              font: '700 clamp(2.8rem, 6.2vw, 5.8rem)/0.88 var(--serif)',
              letterSpacing: '-0.06em',
              textTransform: 'uppercase',
              margin: 0,
            }}
          >
            Selected <span style={{ color: 'var(--lime)' }}>Works</span>
          </h2>
        </div>

        <p style={{ maxWidth: 420, color: 'var(--slate)', fontSize: 14.5, lineHeight: 1.7, margin: 0 }}>
          Experiments, products, and digital experiences built with purpose. Scroll down to glide
          cards from left to right.
        </p>
      </div>

      {/* Desktop Pinned Left-to-Right Horizontal Scroller */}
      <div
        ref={scrollerRef}
        className="desktop-proj-scroller"
        style={{
          position: 'relative',
          height: `${n * 85}vh`,
        }}
      >
        <div className="sticky-stage" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {/* Progress HUD */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
              padding: '0 4px',
              font: '500 10px var(--mono)',
              letterSpacing: '0.14em',
              color: 'var(--slate)',
            }}
          >
            <span>
              PROJECT{' '}
              <strong style={{ color: 'var(--lime)' }}>
                {String(activeIndex + 1).padStart(2, '0')}
              </strong>{' '}
              / {String(n).padStart(2, '0')}
            </span>
            <div
              style={{
                width: 200,
                height: 2,
                background: 'rgba(240,243,248,0.12)',
                overflow: 'hidden',
                borderRadius: 999,
              }}
            >
              <div
                style={{
                  width: `${Math.max(8, scrollProg * 100)}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--violet), var(--lime))',
                  transition: 'width 0.1s linear',
                }}
              />
            </div>
          </div>

          {/* Horizontal Track (cards arranged in reverse so xPercent negative -> 0 moves LEFT TO RIGHT) */}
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
                  key={project.slug}
                  style={{
                    width: `${100 / n}%`,
                    flexShrink: 0,
                    padding: '0 2vw',
                  }}
                >
                  <article
                    className="proj-card glass-panel preserve-3d"
                    tabIndex={0}
                    role="link"
                    aria-label={`Open ${project.title}`}
                    onClick={(e) => {
                      if ((e.target as HTMLElement).closest('a,button')) return;
                      openProject(project.link);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openProject(project.link);
                      }
                    }}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: isAlt ? '0.95fr 1.15fr' : '1.15fr 0.95fr',
                      minHeight: 'min(64vh, 560px)',
                      borderRadius: 24,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: '1px solid rgba(240,243,248,0.14)',
                      boxShadow: '0 32px 90px rgba(0,0,0,0.55)',
                      position: 'relative',
                    }}
                  >
                    {/* Visual Column */}
                    <div
                      style={{
                        order: isAlt ? 2 : 1,
                        position: 'relative',
                        overflow: 'hidden',
                        minHeight: 340,
                        background: '#0E1320',
                      }}
                    >
                      <ProjectVisual project={project} index={realIdx} />
                      <span
                        style={{
                          position: 'absolute',
                          top: 18,
                          left: 18,
                          padding: '6px 12px',
                          borderRadius: 999,
                          background: 'rgba(8,11,18,0.82)',
                          backdropFilter: 'blur(8px)',
                          border: '1px solid var(--line)',
                          font: '500 10px var(--mono)',
                          color: 'var(--lime)',
                        }}
                      >
                        {String(realIdx + 1).padStart(2, '0')} · {project.year}
                      </span>
                    </div>

                    {/* Content Column */}
                    <div
                      style={{
                        order: isAlt ? 1 : 2,
                        padding: '38px 36px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        background:
                          'linear-gradient(155deg, rgba(14,19,32,0.92), rgba(8,11,18,0.96))',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            font: '500 10px var(--mono)',
                            letterSpacing: '0.14em',
                            textTransform: 'uppercase',
                            color: isAlt ? 'var(--violet)' : 'var(--lime)',
                            marginBottom: 14,
                          }}
                        >
                          {project.category}
                        </div>

                        <h3
                          style={{
                            font: '700 clamp(2rem, 3.4vw, 3.3rem)/0.96 var(--serif)',
                            letterSpacing: '-0.05em',
                            textTransform: 'uppercase',
                            margin: '0 0 18px',
                            color: 'var(--ice)',
                          }}
                        >
                          {project.title}
                        </h3>

                        <p
                          style={{
                            fontSize: 14.5,
                            lineHeight: 1.7,
                            color: 'var(--slate)',
                            margin: '0 0 22px',
                          }}
                        >
                          {project.description}
                        </p>
                      </div>

                      <div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 24 }}>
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
                            href={project.link}
                            target={project.link.startsWith('#') ? undefined : '_blank'}
                            rel={project.link.startsWith('#') ? undefined : 'noopener noreferrer'}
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
                            {project.link.includes('github.com') ? 'View Repository' : 'Live Website'}
                            <ArrowUpRight size={14} />
                          </a>

                          {project.github && project.github !== project.link && (
                            <a
                              href={project.github}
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
      </div>

      {/* Mobile Touch-Friendly Horizontal Snap Carousel */}
      <div
        className="mobile-proj-carousel"
        style={{
          display: 'none',
          gap: 16,
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          paddingBottom: 16,
        }}
      >
        {featuredProjects.map((project, idx) => (
          <article
            key={project.slug}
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
            <div style={{ height: 210, position: 'relative', overflow: 'hidden' }}>
              <ProjectVisual project={project} index={idx} />
            </div>
            <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ font: '500 9px var(--mono)', color: 'var(--lime)', letterSpacing: '0.12em' }}>
                {String(idx + 1).padStart(2, '0')} · {project.category}
              </div>
              <h3 style={{ font: '700 1.45rem var(--serif)', margin: 0 }}>{project.title}</h3>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--slate)', margin: 0 }}>
                {project.description}
              </p>
              <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 10 }}>
                <a
                  href={project.link}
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
                  Open ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* ─── Explore All Projects Interactive Archive ─── */}
      <div
        id="all-projects"
        style={{
          marginTop: '7vw',
          paddingTop: '6vw',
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
            marginBottom: 38,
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
                marginBottom: 12,
              }}
            >
              <Sparkles size={13} />
              EXPLORE ALL PROJECTS
            </div>
            <h3
              style={{
                font: '700 clamp(2rem, 4.4vw, 3.8rem)/0.94 var(--serif)',
                letterSpacing: '-0.05em',
                textTransform: 'uppercase',
                margin: 0,
              }}
            >
              Complete Archive ({filteredProjects.length})
            </h3>
          </div>

          {/* Category Filter Pills */}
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

        {/* Animated Archive Grid */}
        <motion.div
          layout
          className="archive-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 22,
          }}
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="vault-card glass-panel"
                tabIndex={0}
                onClick={(e) => {
                  if ((e.target as HTMLElement).closest('a,button')) return;
                  openProject(project.link);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openProject(project.link);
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
                <div style={{ height: 200, position: 'relative', overflow: 'hidden' }}>
                  <ProjectVisual project={project} index={idx} />
                  <span
                    style={{
                      position: 'absolute',
                      top: 12,
                      right: 12,
                      padding: '4px 9px',
                      borderRadius: 999,
                      background: 'rgba(8,11,18,0.85)',
                      border: '1px solid var(--line)',
                      font: '500 9px var(--mono)',
                      color: 'var(--lime)',
                    }}
                  >
                    {project.year}
                  </span>
                </div>

                <div style={{ padding: 22, display: 'flex', flexDirection: 'column', flex: 1 }}>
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
                      font: '700 1.35rem/1.1 var(--serif)',
                      letterSpacing: '-0.03em',
                      margin: '0 0 10px',
                      color: 'var(--ice)',
                    }}
                  >
                    {project.title}
                  </h4>

                  <p
                    style={{
                      fontSize: 13,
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
                          font: '400 8.5px var(--mono)',
                          padding: '5px 8px',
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
                      gap: 8,
                      paddingTop: 14,
                      borderTop: '1px solid var(--line)',
                    }}
                  >
                    <a
                      href={project.link}
                      target={project.link.startsWith('#') ? undefined : '_blank'}
                      rel={project.link.startsWith('#') ? undefined : 'noopener noreferrer'}
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '8px 13px',
                        borderRadius: 999,
                        background: 'var(--ice)',
                        color: '#080B12',
                        font: '600 9px var(--mono)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {project.link.startsWith('#')
                        ? 'Inspect System'
                        : project.link.includes('github.com')
                          ? 'GitHub'
                          : 'Live Site'}
                      <ArrowUpRight size={12} />
                    </a>

                    {project.github && project.github !== project.link && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 5,
                          padding: '8px 12px',
                          borderRadius: 999,
                          border: '1px solid var(--line)',
                          color: 'var(--ice)',
                          font: '500 9px var(--mono)',
                          textTransform: 'uppercase',
                        }}
                      >
                        <Code2 size={12} />
                        Code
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
          transform: scale(1.06);
        }
        .vault-card:hover {
          transform: translateY(-6px);
          border-color: rgba(199, 243, 107, 0.45) !important;
        }
        @media (max-width: 1080px) {
          .archive-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 900px) {
          .desktop-proj-scroller { display: none !important; }
          .mobile-proj-carousel { display: flex !important; }
        }
        @media (max-width: 640px) {
          .archive-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
