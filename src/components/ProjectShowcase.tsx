'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, type Project, type ProjectFilter } from '@/data/projects';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const FILTERS: ProjectFilter[] = [
  'All',
  'E-Commerce',
  'Full Stack',
  'Interactive',
  'Frontend',
  'Automation',
];

const screenshotUrl = (url: string) =>
  `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&embed=screenshot.url`;

const canMicrolink = (link: string) =>
  link.startsWith('http') && !link.includes('github.com');

function ProjectPreview({ project }: { project: Project }) {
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
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          filter: 'saturate(0.85)',
          transition: 'transform 0.8s cubic-bezier(0.16,1,0.3,1), filter 0.5s',
        }}
      />
    );
  }

  // Stylized 3D interactive preview for GitHub / Automation / fallback
  const accent = project.accent || 'var(--accent)';
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: `radial-gradient(circle at 22% 20%, ${accent}33, #1d1b18 68%)`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 22,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating wireframe rings */}
      <div
        className="anim-orbit-1"
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: -40,
          bottom: -40,
          width: 180,
          height: 180,
          borderRadius: '50%',
          border: `1px dashed ${accent}66`,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          font: '9px var(--mono)',
          color: 'rgba(238,233,223,0.6)',
          letterSpacing: '0.12em',
        }}
      >
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: accent }} />
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(238,233,223,0.28)' }} />
        <span style={{ width: 7, height: 7, borderRadius: '50%', background: 'rgba(238,233,223,0.18)' }} />
        <span style={{ marginLeft: 8 }}>{project.filterGroup.toUpperCase()}</span>
      </div>

      <div
        style={{
          font: '700 clamp(1.5rem, 2.5vw, 2.2rem)/0.92 var(--serif)',
          letterSpacing: '-0.05em',
          textTransform: 'uppercase',
          color: 'var(--paper)',
          maxWidth: '90%',
        }}
      >
        {project.title}
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          font: '9px var(--mono)',
          color: 'rgba(238,233,223,0.55)',
          borderTop: '1px solid rgba(238,233,223,0.14)',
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
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');

  const featuredProjects = useMemo(() => projects.filter((p) => p.featured), []);
  const filteredProjects = useMemo(
    () => (activeFilter === 'All' ? projects : projects.filter((p) => p.filterGroup === activeFilter)),
    [activeFilter]
  );

  // Featured horizontal 3D scroll stage
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const reduce = prefersReducedMotion();
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    const stage = scroller.querySelector<HTMLElement>('.proj-stage');
    const track = scroller.querySelector<HTMLElement>('.proj-track');
    const cards = [...scroller.querySelectorAll<HTMLElement>('.proj-card')];

    if (!stage || !track || !cards.length) return;

    if (reduce) {
      track.style.transform = 'none';
      cards.forEach((c) => {
        c.style.opacity = '1';
        c.style.transform = 'none';
      });
      return;
    }

    const ctx = gsap.context(() => {
      const n = featuredProjects.length;

      const sliderTween = gsap.to(track, {
        xPercent: -(((n - 1) / n) * 100),
        ease: 'none',
        paused: true,
      });

      ScrollTrigger.create({
        animation: sliderTween,
        trigger: scroller,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        invalidateOnRefresh: true,
      });

      cards.forEach((card, i) => {
        gsap.set(card, { scale: 1, opacity: 1 });
        ScrollTrigger.create({
          trigger: scroller,
          start: () => `${i * window.innerHeight}px top`,
          end: () => `${(i + 1) * window.innerHeight}px top`,
          scrub: true,
          onUpdate(self) {
            const p = self.progress;
            gsap.set(card, {
              scale: i > 0 ? 0.95 + p * 0.05 : 1 - p * 0.05,
              opacity: i > 0 ? 0.78 + p * 0.22 : 1 - p * 0.22,
            });
          },
        });
      });

      if (!coarse) {
        const onMove = (e: MouseEvent) => {
          const rect = stage.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;

          const st = ScrollTrigger.getAll().find((s) => s.trigger === scroller);
          const idx = st
            ? Math.min(cards.length - 1, Math.round(st.progress * (cards.length - 1)))
            : 0;
          const active = cards[idx];
          if (!active) return;

          gsap.to(active, {
            rotationY: x * 5.5,
            rotationX: -y * 4.5,
            duration: 0.45,
            ease: 'power3.out',
            overwrite: 'auto',
          });
        };
        const onLeave = () => {
          cards.forEach((c) =>
            gsap.to(c, {
              rotationY: 0,
              rotationX: 0,
              duration: 0.55,
              ease: 'power3.out',
              overwrite: 'auto',
            })
          );
        };
        stage.addEventListener('mousemove', onMove);
        stage.addEventListener('mouseleave', onLeave);
      }
    }, scroller);

    return () => ctx.revert();
  }, [featuredProjects.length]);

  // 3D tilt & spotlight on All-Projects grid cards
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const reduce = prefersReducedMotion();
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const cards = [...grid.querySelectorAll<HTMLElement>('.vault-card')];

    if (!reduce) {
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0, rotateX: 8 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          stagger: 0.05,
          duration: 0.65,
          ease: 'expo.out',
          clearProps: 'transform',
        }
      );
    }

    if (reduce || coarse) return;

    const cleanups: (() => void)[] = [];
    cards.forEach((card) => {
      const onMove = (e: MouseEvent) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', `${px * 100}%`);
        card.style.setProperty('--my', `${py * 100}%`);
        gsap.to(card, {
          rotationY: (px - 0.5) * 10,
          rotationX: -(py - 0.5) * 10,
          y: -6,
          duration: 0.35,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      };
      const onLeave = () => {
        gsap.to(card, {
          rotationY: 0,
          rotationX: 0,
          y: 0,
          duration: 0.55,
          ease: 'elastic.out(1, 0.5)',
          overwrite: 'auto',
        });
      };
      card.addEventListener('mousemove', onMove);
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        card.removeEventListener('mousemove', onMove);
        card.removeEventListener('mouseleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, [activeFilter, filteredProjects.length]);

  const n = featuredProjects.length;
  const trackWidth = n * 100;

  const openProject = (url: string) => {
    if (url.startsWith('#')) {
      document.querySelector(url)?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="work"
      style={{
        padding: '10vw 4vw 10vw',
        background: 'var(--ink)',
        color: 'var(--paper)',
        position: 'relative',
      }}
    >
      {/* Section head */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 30,
          alignItems: 'flex-end',
          marginBottom: 65,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div
            style={{
              font: '9px var(--mono)',
              color: '#8e8982',
              textTransform: 'uppercase',
              letterSpacing: '0.17em',
              marginBottom: 20,
            }}
          >
            {'// featured & all projects ('}
            {projects.length}
            {')'}
          </div>
          <h2
            style={{
              font: '700 clamp(4rem, 11vw, 10rem)/0.75 var(--serif)',
              letterSpacing: '-0.105em',
              textTransform: 'uppercase',
              margin: 0,
              maxWidth: 1000,
            }}
          >
            Built to
            <br />
            be seen.
          </h2>
        </div>
        <p style={{ maxWidth: 430, color: '#9c968d', fontSize: 13, lineHeight: 1.7, flexShrink: 0 }}>
          Scroll through the 3D featured stage below, or jump to the full interactive project vault to filter all{' '}
          <strong style={{ color: 'var(--paper)' }}>{projects.length} projects</strong> across e‑commerce, full‑stack,
          interactive web, and automation.
        </p>
      </div>

      {/* Scroll-controlled 3D featured slider */}
      <div
        ref={scrollerRef}
        id="projectScroller"
        style={{
          position: 'relative',
          height: `${n * 100}vh`,
          borderTop: '1px solid rgba(238,233,223,0.18)',
        }}
      >
        <div className="proj-stage sticky-stage" style={{ display: 'block' }}>
          <div
            className="proj-track preserve-3d"
            style={{
              height: '100%',
              width: `${trackWidth}%`,
              display: 'flex',
              willChange: 'transform',
            }}
          >
            {featuredProjects.map((project, i) => (
              <article
                key={project.slug}
                className="proj-card preserve-3d"
                data-url={project.link}
                tabIndex={0}
                role="link"
                aria-label={`Open ${project.title} project`}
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
                  position: 'relative',
                  flexShrink: 0,
                  width: `${100 / n}%`,
                  height: 'min(70vh, 650px)',
                  alignSelf: 'center',
                  display: 'grid',
                  gridTemplateColumns: '90px 1fr 1fr',
                  border: '1px solid rgba(238,233,223,0.18)',
                  background: 'var(--ink)',
                  overflow: 'hidden',
                  transformOrigin: 'center center',
                  willChange: 'transform, opacity',
                  boxShadow: '0 30px 90px rgba(0,0,0,0.32)',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  const overlay = e.currentTarget.querySelector<HTMLElement>('.proj-hover-bg');
                  if (overlay) gsap.to(overlay, { scaleY: 1, duration: 0.65, ease: 'power3.inOut' });
                }}
                onMouseLeave={(e) => {
                  const overlay = e.currentTarget.querySelector<HTMLElement>('.proj-hover-bg');
                  if (overlay) gsap.to(overlay, { scaleY: 0, duration: 0.65, ease: 'power3.inOut' });
                }}
              >
                {/* Hover overlay */}
                <div
                  className="proj-hover-bg"
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'var(--accent)',
                    transform: 'scaleY(0)',
                    transformOrigin: 'bottom',
                    zIndex: 0,
                  }}
                />

                {/* Index */}
                <div
                  style={{
                    padding: '27px 20px',
                    font: '9px var(--mono)',
                    color: '#777',
                    position: 'relative',
                    zIndex: 1,
                    transform: 'translateZ(20px)',
                  }}
                >
                  0{i + 1}
                </div>

                {/* Image / Preview */}
                <div
                  style={{
                    margin: '24px 24px 24px 0',
                    overflow: 'hidden',
                    background: '#26231f',
                    minHeight: 370,
                    position: 'relative',
                    zIndex: 1,
                    transform: 'translateZ(28px)',
                    boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
                  }}
                >
                  <ProjectPreview project={project} />
                </div>

                {/* Info */}
                <div
                  style={{
                    padding: '50px 5vw 44px 2vw',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    position: 'relative',
                    zIndex: 1,
                    transform: 'translateZ(35px)',
                  }}
                >
                  <div
                    className="proj-type"
                    style={{
                      font: '8px var(--mono)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.14em',
                      color: '#8e8982',
                      marginBottom: 16,
                    }}
                  >
                    {project.category} · {project.year}
                  </div>

                  <h3
                    style={{
                      font: '700 clamp(2.8rem, 5.2vw, 5.8rem)/0.78 var(--serif)',
                      letterSpacing: '-0.09em',
                      textTransform: 'uppercase',
                      margin: '0 0 22px',
                    }}
                  >
                    {project.title.split(' ').map((word, wi) => (
                      <span key={wi}>
                        {word}
                        <br />
                      </span>
                    ))}
                  </h3>

                  <p style={{ maxWidth: 570, color: '#a59f96', fontSize: 13, lineHeight: 1.75, margin: 0 }}>
                    {project.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 22 }}>
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          font: '8px var(--mono)',
                          padding: '7px 9px',
                          border: '1px solid rgba(238,233,223,0.18)',
                          textTransform: 'uppercase',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div style={{ marginTop: 26, display: 'flex', gap: 12, alignItems: 'center' }}>
                    <a
                      href={project.link}
                      target={project.link.startsWith('#') ? undefined : '_blank'}
                      rel={project.link.startsWith('#') ? undefined : 'noopener noreferrer'}
                      aria-label={`Open ${project.title}`}
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 48,
                        height: 48,
                        border: '1px solid rgba(238,233,223,0.22)',
                        borderRadius: '50%',
                        fontSize: 20,
                        color: 'inherit',
                        transition: '0.35s cubic-bezier(0.16,1,0.3,1)',
                        textDecoration: 'none',
                      }}
                    >
                      ↗
                    </a>
                    {project.github && project.github !== project.link && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          font: '9px var(--mono)',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          padding: '10px 14px',
                          border: '1px solid rgba(238,233,223,0.22)',
                          color: 'inherit',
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
        </div>
      </div>

      {/* ─── All Projects 3D Interactive Vault ─── */}
      <div
        id="all-projects"
        style={{
          marginTop: '8vw',
          paddingTop: '6vw',
          borderTop: '1px solid rgba(238,233,223,0.18)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: 24,
            flexWrap: 'wrap',
            marginBottom: 40,
          }}
        >
          <div>
            <div
              style={{
                font: '9px var(--mono)',
                color: 'var(--accent)',
                textTransform: 'uppercase',
                letterSpacing: '0.17em',
                marginBottom: 12,
              }}
            >
              {'// complete archive'}
            </div>
            <h3
              style={{
                font: '700 clamp(2.4rem, 5vw, 4.5rem)/0.88 var(--serif)',
                letterSpacing: '-0.07em',
                textTransform: 'uppercase',
                margin: 0,
              }}
            >
              All Projects ({filteredProjects.length})
            </h3>
          </div>

          {/* Filter pills */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} role="tablist" aria-label="Filter projects">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              const count =
                filter === 'All'
                  ? projects.length
                  : projects.filter((p) => p.filterGroup === filter).length;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  style={{
                    padding: '10px 14px',
                    border: active ? '1px solid var(--accent)' : '1px solid rgba(238,233,223,0.2)',
                    background: active ? 'var(--accent)' : 'rgba(238,233,223,0.03)',
                    color: active ? '#fff' : 'var(--paper)',
                    font: '9px var(--mono)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                >
                  {filter} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Tilt Grid */}
        <div
          ref={gridRef}
          className="vault-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 24,
            perspective: 1200,
          }}
        >
          {filteredProjects.map((project, idx) => (
            <article
              key={project.slug}
              className="vault-card card-3d-tilt"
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
                position: 'relative',
                border: '1px solid rgba(238,233,223,0.16)',
                background: 'linear-gradient(155deg, rgba(255,255,255,0.05) 0%, rgba(21,20,18,0.96) 100%)',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                cursor: 'pointer',
                boxShadow: '0 22px 50px rgba(0,0,0,0.28)',
              }}
            >
              {/* Specular spotlight */}
              <div
                aria-hidden="true"
                className="vault-glare"
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  background:
                    'radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(241,91,42,0.18), transparent 55%)',
                  zIndex: 2,
                }}
              />

              {/* Preview frame */}
              <div
                style={{
                  height: 210,
                  overflow: 'hidden',
                  borderBottom: '1px solid rgba(238,233,223,0.12)',
                  position: 'relative',
                  transform: 'translateZ(14px)',
                }}
              >
                <ProjectPreview project={project} />
                <span
                  style={{
                    position: 'absolute',
                    top: 12,
                    right: 12,
                    font: '8px var(--mono)',
                    padding: '5px 8px',
                    background: 'rgba(21,20,18,0.85)',
                    border: '1px solid rgba(238,233,223,0.2)',
                    color: 'var(--paper)',
                    letterSpacing: '0.12em',
                  }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Card Body */}
              <div
                style={{
                  padding: '22px 22px 24px',
                  display: 'flex',
                  flexDirection: 'column',
                  flex: 1,
                  position: 'relative',
                  zIndex: 3,
                  transform: 'translateZ(26px)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    font: '8px var(--mono)',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--accent2)',
                    marginBottom: 10,
                  }}
                >
                  <span>{project.category}</span>
                  <span style={{ color: '#8e8982' }}>{project.year}</span>
                </div>

                <h4
                  style={{
                    font: '700 1.45rem/1.05 var(--serif)',
                    letterSpacing: '-0.04em',
                    textTransform: 'uppercase',
                    margin: '0 0 12px',
                    color: 'var(--paper)',
                  }}
                >
                  {project.title}
                </h4>

                <p
                  style={{
                    fontSize: 12.5,
                    lineHeight: 1.65,
                    color: '#a39d94',
                    margin: '0 0 18px',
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
                        font: '8px var(--mono)',
                        padding: '5px 8px',
                        border: '1px solid rgba(238,233,223,0.16)',
                        color: 'rgba(238,233,223,0.85)',
                        textTransform: 'uppercase',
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
                    borderTop: '1px solid rgba(238,233,223,0.1)',
                  }}
                >
                  <a
                    href={project.link}
                    target={project.link.startsWith('#') ? undefined : '_blank'}
                    rel={project.link.startsWith('#') ? undefined : 'noopener noreferrer'}
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      font: '9px var(--mono)',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      padding: '9px 12px',
                      background: 'var(--paper)',
                      color: 'var(--ink)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    {project.link.startsWith('#')
                      ? 'View Workflow ↓'
                      : project.link.includes('github.com')
                        ? 'View Repo ↗'
                        : 'Live Site ↗'}
                  </a>
                  {project.github && project.github !== project.link && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{
                        font: '9px var(--mono)',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        padding: '9px 12px',
                        border: '1px solid rgba(238,233,223,0.22)',
                        color: 'var(--paper)',
                      }}
                    >
                      Code ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .proj-card:focus-visible, .vault-card:focus-visible { outline: 2px solid var(--accent); outline-offset: 5px; }
        .proj-card:hover .proj-type { color: rgba(255,255,255,0.8) !important; }
        .vault-card:hover { border-color: rgba(241,91,42,0.6) !important; }
        .vault-card:hover img { transform: scale(1.06); filter: saturate(1.05); }
        @media (max-width: 1100px) {
          .vault-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
        }
        @media (max-width: 900px) {
          .proj-card { grid-template-columns: 55px 1fr !important; height: 78vh !important; }
          .proj-card > div:nth-child(3) { grid-column: 2; }
        }
        @media (max-width: 680px) {
          .vault-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 560px) {
          .proj-card { grid-template-columns: 38px 1fr !important; height: 72vh !important; }
        }
      `}</style>
    </section>
  );
};
