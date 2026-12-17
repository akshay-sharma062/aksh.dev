'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, ArrowRight, Cpu, Maximize2, X, CheckCircle2 } from 'lucide-react';

type WorkflowNode = {
  label: string;
  tech: string;
  responsibility: string;
};

type AutomationSystem = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  nodes: WorkflowNode[];
};

const AUTOMATIONS: AutomationSystem[] = [
  {
    id: 'meta-ads-reporter',
    code: 'AUTOMATION 01',
    title: 'Meta Ads Multi-Client Reporter',
    subtitle: '13 Client Accounts · Isolated Daily Reporting',
    description:
      'Automated daily reporting across multiple client Meta Ads accounts, with client-wise isolation and structured reporting.',
    accent: '#C7F36B',
    nodes: [
      {
        label: 'Meta Ads API',
        tech: 'Meta Marketing API',
        responsibility: 'Fetches campaign spend, impressions, clicks, and lead metrics per client account.',
      },
      {
        label: 'Data Processing',
        tech: 'Google Apps Script',
        responsibility: 'Normalizes metrics, isolates per-client datasets, and handles account-level retries.',
      },
      {
        label: 'Google Sheets',
        tech: 'Structured Ledger',
        responsibility: 'Appends daily snapshots into clean client-specific tabs with historical tracking.',
      },
      {
        label: 'Client Reports',
        tech: 'Automated Delivery',
        responsibility: 'Formats and delivers consistent, client-ready performance summaries automatically.',
      },
    ],
  },
  {
    id: 'meta-ads-balance',
    code: 'AUTOMATION 02',
    title: 'Meta Ads Balance Monitor',
    subtitle: '20 Client Accounts · Threshold Alert Engine',
    description:
      'Automated prepaid balance monitoring with configurable warning and critical thresholds and email notifications.',
    accent: '#8B5CF6',
    nodes: [
      {
        label: 'Client Accounts',
        tech: 'Ad Account Registry',
        responsibility: 'Maintains isolated configuration and threshold rules for up to 20 client accounts.',
      },
      {
        label: 'API',
        tech: 'Meta Marketing API',
        responsibility: 'Polls prepaid account balances on a recurring schedule with fault isolation.',
      },
      {
        label: 'Balance Monitoring',
        tech: 'Google Apps Script',
        responsibility: 'Evaluates remaining funds against configurable warning and critical thresholds.',
      },
      {
        label: 'Threshold Alerts',
        tech: 'Alert Router',
        responsibility: 'Flags low-balance accounts immediately without interrupting other account checks.',
      },
      {
        label: 'Email',
        tech: 'Automated Notification',
        responsibility: 'Sends structured warning/critical alerts so campaigns never pause unexpectedly.',
      },
    ],
  },
  {
    id: 'certificate-pipeline',
    code: 'AUTOMATION 03',
    title: 'Lead & Certificate Pipeline',
    subtitle: 'Zero-Touch Participant Processing',
    description:
      'An automated pipeline that processes participant information and generates and delivers personalized certificates.',
    accent: '#C7F36B',
    nodes: [
      {
        label: 'Google Forms',
        tech: 'Intake Trigger',
        responsibility: 'Captures verified participant submission details cleanly at entry.',
      },
      {
        label: 'Google Sheets',
        tech: 'Centralized Store',
        responsibility: 'Organizes participant records and tracks generation and delivery status.',
      },
      {
        label: 'Apps Script',
        tech: 'Document Engine',
        responsibility: 'Validates fields and dynamically populates personalized certificate templates.',
      },
      {
        label: 'Pabbly Connect',
        tech: 'Workflow Orchestrator',
        responsibility: 'Bridges sheet events and payload routing reliably between services.',
      },
      {
        label: 'Gmail',
        tech: 'Personalized Delivery',
        responsibility: 'Dispatches each participant’s personalized certificate straight to their inbox.',
      },
    ],
  },
  {
    id: 'lead-to-email',
    code: 'AUTOMATION 04',
    title: 'Lead to Email Workflow',
    subtitle: 'Real-Time Webhook Validation & Follow-Up',
    description:
      'Automated lead capture, validation, and personalized email delivery.',
    accent: '#8B5CF6',
    nodes: [
      {
        label: 'Flexi Leads',
        tech: 'Lead Source',
        responsibility: 'Captures incoming prospect inquiries in real time.',
      },
      {
        label: 'Webhook',
        tech: 'Pabbly Webhook',
        responsibility: 'Receives instant JSON payloads and triggers the downstream pipeline.',
      },
      {
        label: 'Google Sheets',
        tech: 'Lead Ledger',
        responsibility: 'Logs every incoming lead with timestamp and source metadata.',
      },
      {
        label: 'Apps Script',
        tech: 'Validation Logic',
        responsibility: 'Sanitizes contact fields and checks deduplication rules before sending.',
      },
      {
        label: 'Personalized Email',
        tech: 'Automated Follow-Up',
        responsibility: 'Sends tailored confirmation emails immediately without manual data transfer.',
      },
    ],
  },
];

export const AutomationSection = () => {
  const [selected, setSelected] = useState<AutomationSystem | null>(null);
  const [hoveredNodeIdx, setHoveredNodeIdx] = useState<number | null>(null);

  return (
    <section
      id="automation"
      style={{
        padding: '9vw 4vw',
        background:
          'radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.14), transparent 45%), radial-gradient(circle at 15% 80%, rgba(199, 243, 107, 0.08), transparent 42%), #05070C',
        color: 'var(--ice)',
        position: 'relative',
        borderBottom: '1px solid var(--line)',
        overflow: 'hidden',
      }}
    >
      {/* Control Room Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: 30,
          flexWrap: 'wrap',
          marginBottom: 52,
        }}
      >
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 14px',
              borderRadius: 999,
              border: '1px solid rgba(199, 243, 107, 0.3)',
              background: 'rgba(199, 243, 107, 0.07)',
              font: '500 10px var(--mono)',
              letterSpacing: '0.15em',
              color: 'var(--lime)',
              marginBottom: 18,
            }}
          >
            <Activity size={13} />
            03 — AUTOMATION LAB // CONTROL ROOM
          </div>

          <h2
            style={{
              font: '700 clamp(2.5rem, 5.4vw, 4.9rem)/0.92 var(--serif)',
              letterSpacing: '-0.05em',
              textTransform: 'uppercase',
              margin: 0,
              maxWidth: 960,
            }}
          >
            I Don&apos;t Just Build Websites.
            <br />
            <span style={{ color: 'var(--lime)' }}>I Build Systems That Run.</span>
          </h2>
        </div>

        <p style={{ maxWidth: 400, color: 'var(--slate)', fontSize: 14, lineHeight: 1.7, margin: 0 }}>
          Click any system card to open the interactive pipeline inspector and trace every node,
          technology, and automated handoff.
        </p>
      </div>

      {/* Interactive Control Room Grid */}
      <div
        className="auto-lab-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 24,
        }}
      >
        {AUTOMATIONS.map((sys) => (
          <motion.article
            key={sys.id}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              setSelected(sys);
              setHoveredNodeIdx(0);
            }}
            tabIndex={0}
            role="button"
            aria-label={`Inspect ${sys.title} pipeline`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelected(sys);
                setHoveredNodeIdx(0);
              }
            }}
            className="glass-panel"
            style={{
              borderRadius: 22,
              padding: 28,
              cursor: 'pointer',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid rgba(240,243,248,0.12)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.45)',
            }}
          >
            {/* Top Status Bar */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 18,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: sys.accent,
                    boxShadow: `0 0 12px ${sys.accent}`,
                    animation: 'statusPulse 2.2s ease-in-out infinite',
                  }}
                />
                <span
                  style={{
                    font: '500 10px var(--mono)',
                    letterSpacing: '0.14em',
                    color: sys.accent,
                  }}
                >
                  {sys.code}
                </span>
              </div>

              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 10px',
                  borderRadius: 999,
                  border: '1px solid var(--line)',
                  font: '400 9px var(--mono)',
                  color: 'var(--slate)',
                }}
              >
                <Maximize2 size={11} />
                INSPECT PIPELINE
              </span>
            </div>

            <h3
              style={{
                font: '700 1.6rem/1.15 var(--serif)',
                letterSpacing: '-0.03em',
                margin: '0 0 6px',
                color: 'var(--ice)',
              }}
            >
              {sys.title}
            </h3>
            <div
              style={{
                font: '400 10px var(--mono)',
                color: 'var(--slate)',
                letterSpacing: '0.08em',
                marginBottom: 14,
              }}
            >
              {sys.subtitle}
            </div>

            <p style={{ fontSize: 13.5, lineHeight: 1.65, color: 'var(--slate)', margin: '0 0 24px' }}>
              {sys.description}
            </p>

            {/* Animated Workflow Diagram */}
            <div
              style={{
                padding: '16px 14px',
                borderRadius: 14,
                background: 'rgba(8, 11, 18, 0.78)',
                border: '1px solid var(--line)',
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                {sys.nodes.map((node, i) => (
                  <div key={node.label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div
                      style={{
                        padding: '8px 11px',
                        borderRadius: 10,
                        border: `1px solid ${sys.accent}44`,
                        background: `${sys.accent}12`,
                        font: '500 10px var(--mono)',
                        color: 'var(--ice)',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {node.label}
                    </div>
                    {i < sys.nodes.length - 1 && (
                      <div style={{ display: 'flex', alignItems: 'center', width: 24 }}>
                        <svg width="24" height="10" viewBox="0 0 24 10" fill="none">
                          <line
                            x1="0"
                            y1="5"
                            x2="20"
                            y2="5"
                            stroke={sys.accent}
                            strokeWidth="1.5"
                            strokeDasharray="4 4"
                            className="anim-flow-dash"
                          />
                          <path d="M18 2L22 5L18 8" stroke={sys.accent} strokeWidth="1.4" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Expanded Interactive Pipeline Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9900,
              background: 'rgba(5, 7, 12, 0.84)',
              backdropFilter: 'blur(16px)',
              display: 'grid',
              placeItems: 'center',
              padding: '24px',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel"
              style={{
                width: 'min(860px, 100%)',
                maxHeight: '88vh',
                overflowY: 'auto',
                borderRadius: 24,
                padding: '32px',
                border: `1px solid ${selected.accent}55`,
                background: '#0B0F1A',
                boxShadow: '0 40px 100px rgba(0,0,0,0.75)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 16 }}>
                <div>
                  <div style={{ font: '500 10px var(--mono)', color: selected.accent, letterSpacing: '0.14em', marginBottom: 8 }}>
                    {selected.code} · INTERACTIVE PIPELINE
                  </div>
                  <h3 style={{ font: '700 clamp(1.5rem, 3vw, 2.2rem) var(--serif)', margin: '0 0 8px' }}>
                    {selected.title}
                  </h3>
                  <p style={{ fontSize: 14, color: 'var(--slate)', margin: 0 }}>{selected.description}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close pipeline modal"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    border: '1px solid var(--line)',
                    background: 'rgba(240,243,248,0.06)',
                    color: 'var(--ice)',
                    display: 'grid',
                    placeItems: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              {/* Interactive Node Flow */}
              <div
                style={{
                  marginTop: 28,
                  padding: 20,
                  borderRadius: 16,
                  background: '#070A11',
                  border: '1px solid var(--line)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                {selected.nodes.map((node, i) => {
                  const active = hoveredNodeIdx === i;
                  return (
                    <div key={node.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredNodeIdx(i)}
                        onClick={() => setHoveredNodeIdx(i)}
                        style={{
                          padding: '10px 14px',
                          borderRadius: 12,
                          border: active ? `1px solid ${selected.accent}` : '1px solid var(--line)',
                          background: active ? `${selected.accent}24` : 'rgba(240,243,248,0.04)',
                          color: 'var(--ice)',
                          font: '500 11px var(--mono)',
                          cursor: 'pointer',
                          transition: 'all 0.2s',
                        }}
                      >
                        0{i + 1}. {node.label}
                      </button>
                      {i < selected.nodes.length - 1 && <ArrowRight size={15} color={selected.accent} />}
                    </div>
                  );
                })}
              </div>

              {/* Active Node Inspector */}
              {hoveredNodeIdx !== null && selected.nodes[hoveredNodeIdx] && (
                <div
                  style={{
                    marginTop: 18,
                    padding: 20,
                    borderRadius: 16,
                    border: `1px solid ${selected.accent}44`,
                    background: 'rgba(199,243,107,0.03)',
                    display: 'flex',
                    gap: 14,
                    alignItems: 'flex-start',
                  }}
                >
                  <Cpu size={20} color={selected.accent} style={{ marginTop: 2, flexShrink: 0 }} />
                  <div>
                    <div style={{ font: '500 10px var(--mono)', color: selected.accent, letterSpacing: '0.12em', marginBottom: 4 }}>
                      STAGE 0{hoveredNodeIdx + 1} · {selected.nodes[hoveredNodeIdx].tech.toUpperCase()}
                    </div>
                    <div style={{ font: '600 16px var(--serif)', marginBottom: 6 }}>
                      {selected.nodes[hoveredNodeIdx].label}
                    </div>
                    <div style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--slate)' }}>
                      {selected.nodes[hoveredNodeIdx].responsibility}
                    </div>
                  </div>
                </div>
              )}

              {/* Execution Timeline */}
              <div style={{ marginTop: 24 }}>
                <div style={{ font: '500 10px var(--mono)', color: 'var(--slate)', letterSpacing: '0.14em', marginBottom: 14 }}>
                  EXECUTION TIMELINE
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {selected.nodes.map((node, i) => (
                    <div
                      key={node.label}
                      onMouseEnter={() => setHoveredNodeIdx(i)}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '28px 160px 1fr',
                        gap: 12,
                        alignItems: 'center',
                        padding: '10px 14px',
                        borderRadius: 10,
                        background: hoveredNodeIdx === i ? 'rgba(240,243,248,0.05)' : 'transparent',
                        border: '1px solid var(--line)',
                        fontSize: 13,
                      }}
                    >
                      <CheckCircle2 size={15} color={selected.accent} />
                      <span style={{ font: '500 11px var(--mono)', color: 'var(--ice)' }}>{node.tech}</span>
                      <span style={{ color: 'var(--slate)' }}>{node.responsibility}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .auto-lab-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
