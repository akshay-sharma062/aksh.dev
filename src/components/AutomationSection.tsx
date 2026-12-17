'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

const CARDS = [
  {
    num: '01 / DAILY AD REPORTING',
    title: '13 accounts.\nOne reporting system.',
    copy: 'A centralized workflow pulls campaign data from multiple Meta Ads accounts, processes the numbers and turns them into consistent client-ready reports.',
    detail: 'Instead of checking every account and preparing reports manually, the same reporting pipeline handles the repetitive work and keeps the output structured across clients.',
    points: ['Meta Ads', 'Marketing API', 'Data Processing', 'Client Reports'],
    flow: ['Meta Ads', 'API', 'Processing', 'Client Report'],
  },
  {
    num: '02 / CERTIFICATE FLOW',
    title: 'From form\nto inbox.',
    copy: 'Participant details are captured once, organized in Google Sheets and processed automatically to create a personalized certificate delivery workflow.',
    detail: 'Apps Script handles the logic while Pabbly connects the workflow to email delivery, reducing repetitive certificate preparation and sending work.',
    points: ['Forms', 'Google Sheets', 'Apps Script', 'Pabbly', 'Gmail'],
    flow: ['Form', 'Sheets', 'Script', 'Pabbly', 'Gmail'],
  },
  {
    num: '03 / META ADS BALANCE MONITOR',
    title: 'Balance monitoring\nfor 20 clients.',
    copy: 'A centralized monitor checks prepaid balances across up to 20 Meta Ads accounts on a recurring schedule and records each account’s status.',
    detail: 'Configurable warning and critical thresholds trigger email alerts, while account-level failures are isolated so one failed account does not stop the monitoring cycle.',
    points: ['Meta Marketing API', 'Google Sheets', 'Apps Script', 'Email Alerts'],
    flow: ['Accounts', 'API', 'Monitor', 'Alert'],
  },
  {
    num: '04 / LEAD → EMAIL',
    title: 'Lead → automation\n→ email.',
    copy: 'New Flexi leads enter through a Pabbly webhook, are captured in Google Sheets and validated through Apps Script before the next action runs.',
    detail: 'The workflow then sends a personalized confirmation email automatically, creating a clean path from lead capture to follow-up without manual data transfer.',
    points: ['Flexi Leads', 'Pabbly Webhook', 'Google Sheets', 'Apps Script', 'Personalized Email'],
    flow: ['Flexi Lead', 'Webhook', 'Sheets', 'Script', 'Email'],
  },
];

export const AutomationSection = () => {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const reduce = prefersReducedMotion();
    const coarse = window.matchMedia('(pointer: coarse)').matches;

    const stage = scroller.querySelector<HTMLElement>('.auto-stage-inner');
    const track = scroller.querySelector<HTMLElement>('.auto-track-inner');
    const cards = [...scroller.querySelectorAll<HTMLElement>('.automation-card')];

    if (!stage || !track || !cards.length) return;

    if (reduce) {
      track.style.transform = 'none';
      cards.forEach(c => { c.style.opacity = '1'; c.style.transform = 'none'; });
      return;
    }

    const ctx = gsap.context(() => {
      // Automation slides right-to-left (reversed track)
      const tween = gsap.fromTo(track, { xPercent: -75 }, { xPercent: 0, ease: 'none', paused: true });

      ScrollTrigger.create({
        animation: tween,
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
              scale: i === 0 ? 1 - p * 0.04 : 0.96 + p * 0.04,
              opacity: i === 0 ? 1 - p * 0.22 : 0.78 + p * 0.22,
            });
          },
        });
      });

      // 3D tilt
      if (!coarse) {
        stage.addEventListener('mousemove', (e: MouseEvent) => {
          const r = stage.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          const st = ScrollTrigger.getAll().find(s => s.trigger === scroller);
          const idx = Math.min(cards.length - 1, Math.max(0, Math.round((st?.progress ?? 0) * (cards.length - 1))));
          const active = cards[idx];
          if (active) gsap.to(active, { rotationY: x * 3, rotationX: -y * 3, transformPerspective: 900, duration: 0.5, ease: 'power3.out' });
        });
        stage.addEventListener('mouseleave', () => {
          cards.forEach(c => gsap.to(c, { rotationY: 0, rotationX: 0, duration: 0.7, ease: 'power3.out' }));
        });
      }
    }, scroller);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="automation"
      style={{ padding: '12vw 4vw', background: 'var(--paper)', position: 'relative' }}
    >
      {/* Header */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.8fr', gap: '8vw', alignItems: 'flex-end', marginBottom: 70 }} className="auto-head-grid">
        <div>
          <div style={{ font: '9px var(--mono)', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.17em', marginBottom: 20 }}>
            {'// systems & automation'}
          </div>
          <div
            style={{
              font: '500 clamp(2.2rem, 4.5vw, 4.5rem)/0.92 var(--serif)',
              letterSpacing: '-0.07em',
            }}
          >
            I don’t only build pages.<br />
            I build <span style={{ color: 'var(--accent)' }}>systems that run.</span>
          </div>
        </div>
        <p style={{ color: '#817b73', fontSize: 13, lineHeight: 1.8, margin: 0 }}>
          From daily ad reporting across multiple client accounts to certificate delivery workflows,
          automation is where engineering starts saving real time.
        </p>
      </div>

      {/* Pinned horizontal slider */}
      <div
        ref={scrollerRef}
        style={{
          position: 'relative',
          height: `${CARDS.length * 100}vh`,
          borderTop: '1px solid var(--line)',
        }}
      >
        <div
          className="auto-stage-inner sticky-stage"
          style={{ display: 'block' }}
        >
          <div
            className="auto-track-inner"
            style={{
              height: '100%',
              width: `${CARDS.length * 100}%`,
              display: 'flex',
              flexDirection: 'row-reverse',
              willChange: 'transform',
            }}
          >
            {CARDS.map((card, i) => (
              <article
                key={i}
                className="automation-card"
                style={{
                  background: 'var(--paper)',
                  padding: 32,
                  minHeight: 450,
                  position: 'relative',
                  overflow: 'hidden',
                  transformStyle: 'preserve-3d',
                  flexShrink: 0,
                  width: `${100 / CARDS.length}%`,
                  height: 'min(70vh, 650px)',
                  alignSelf: 'center',
                  borderRight: '1px solid var(--line)',
                  borderTop: '1px solid var(--line)',
                  borderBottom: '1px solid var(--line)',
                  ...(i === 0 ? { borderLeft: '1px solid var(--line)' } : {}),
                }}
              >
                {/* Decorative circle */}
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    width: 190, height: 190,
                    borderRadius: '50%',
                    right: -70, bottom: -70,
                    background: 'var(--accent)',
                    opacity: 0.12,
                    transition: '0.5s',
                    pointerEvents: 'none',
                  }}
                  className="auto-circle"
                />

                <div style={{ font: '10px var(--mono)', color: 'var(--accent)' }}>{card.num}</div>

                <h3
                  style={{
                    font: '600 clamp(2rem, 4vw, 4.5rem)/0.83 var(--serif)',
                    letterSpacing: '-0.08em',
                    textTransform: 'uppercase',
                    maxWidth: 800,
                    margin: '60px 0 30px',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {card.title}
                </h3>

                {/* Flow */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: '18px 0', marginBottom: 20 }}>
                  {card.flow.map((step, j) => (
                    <span key={j} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ padding: '9px 10px', border: '1px solid var(--line)', font: '8px var(--mono)', textTransform: 'uppercase' }}>
                        {step}
                      </span>
                      {j < card.flow.length - 1 && (
                        <span style={{ color: 'var(--accent)', fontStyle: 'normal' }}>→</span>
                      )}
                    </span>
                  ))}
                </div>

                <p style={{ fontSize: 13, color: '#6c675f', lineHeight: 1.7, margin: '0 0 12px' }}>{card.copy}</p>
                <p style={{ fontSize: 11, color: '#8a857d', lineHeight: 1.7, margin: 0, borderLeft: '2px solid var(--accent)', paddingLeft: 12 }}>{card.detail}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 20 }}>
                  {card.points.map(p => (
                    <span key={p} style={{ padding: '8px 10px', border: '1px solid var(--line)', font: '8px var(--mono)', textTransform: 'uppercase' }}>{p}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 18, font: '9px var(--mono)', color: '#817b73', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        <span style={{ color: 'var(--accent)', fontSize: 15 }}>←</span>
        scroll to move through automation systems
        <span style={{ color: 'var(--accent)', fontSize: 15 }}>→</span>
      </div>

      <style>{`
        .automation-card:hover .auto-circle { transform: scale(2.1); opacity: 0.18 !important; }
        @media (max-width: 900px) {
          .auto-head-grid { grid-template-columns: 1fr !important; gap: 50px !important; }
          .automation-card { height: 78vh !important; min-height: 0 !important; padding: 24px !important; }
          .automation-card h3 { margin-top: 40px !important; }
        }
        @media (max-width: 560px) {
          .automation-card { padding: 24px !important; }
        }
      `}</style>
    </section>
  );
};
