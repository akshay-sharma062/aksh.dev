'use client';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { contactInfo } from '@/data/contact';

const ContactCanvas3D = dynamic(
  () => import('./ContactCanvas3D').then((m) => m.ContactCanvas3D),
  { ssr: false }
);

export const ContactForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorMsg('Please fill out your name, email, and project details.');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to send message');
      }
      setStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMsg('Could not send message right now. Please email or call directly.');
    }
  };

  return (
    <section
      id="contact"
      style={{
        padding: '9vw 4vw',
        background:
          'radial-gradient(circle at 82% 35%, var(--glow-a), transparent 45%), radial-gradient(circle at 18% 75%, var(--glow-b), transparent 42%), var(--bg-elevated)',
        color: 'var(--ice)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        className="contact-main-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '4vw',
          alignItems: 'center',
        }}
      >
        <div>
          <div
            style={{
              font: '500 10px var(--mono)',
              color: 'var(--accent)',
              textTransform: 'uppercase',
              letterSpacing: '0.16em',
              marginBottom: 16,
            }}
          >
            {'// 07 — CONTACT'}
          </div>

          <h2
            style={{
              font: '700 clamp(2.8rem, 5.6vw, 5.2rem)/0.92 var(--serif)',
              letterSpacing: '-0.05em',
              textTransform: 'uppercase',
              margin: '0 0 18px',
            }}
          >
            Have an Idea?
            <br />
            <span style={{ color: 'var(--accent)' }}>Let&apos;s Make It Real.</span>
          </h2>

          <p style={{ fontSize: 15.5, lineHeight: 1.7, color: 'var(--slate)', maxWidth: 540, margin: '0 0 28px' }}>
            Open to exciting projects, freelance collaborations, and full-time opportunities.
          </p>

          {/* Direct Channels including Official Phone & WhatsApp */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 30 }}>
            <a
              href={contactInfo.phoneHref}
              className="glass-panel"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '10px 15px',
                borderRadius: 999,
                font: '500 10px var(--mono)',
                color: 'var(--ice)',
                letterSpacing: '0.06em',
              }}
            >
              <Phone size={13} color="var(--accent)" />
              {contactInfo.phone}
            </a>

            <a
              href={`mailto:${contactInfo.email}`}
              className="glass-panel"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '10px 15px',
                borderRadius: 999,
                font: '500 10px var(--mono)',
                color: 'var(--ice)',
                letterSpacing: '0.06em',
              }}
            >
              <Mail size={13} color="var(--accent)" />
              {contactInfo.email}
            </a>

            {[
              { label: 'WhatsApp', href: contactInfo.whatsapp },
              { label: 'LinkedIn', href: contactInfo.linkedIn },
              { label: 'GitHub', href: contactInfo.github },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '10px 15px',
                  borderRadius: 999,
                  font: '500 10px var(--mono)',
                  color: 'var(--ice)',
                  letterSpacing: '0.06em',
                }}
              >
                {item.label}
                <ArrowUpRight size={13} color="var(--accent)" />
              </a>
            ))}

            <span
              className="glass-panel"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '10px 15px',
                borderRadius: 999,
                font: '500 10px var(--mono)',
                color: 'var(--slate)',
              }}
            >
              <MapPin size={13} color="var(--accent2)" />
              Jaipur, India
            </span>
          </div>

          <form
            onSubmit={handleSubmit}
            className="glass-panel"
            style={{
              borderRadius: 22,
              padding: 26,
              display: 'grid',
              gap: 14,
              maxWidth: 580,
            }}
          >
            <div className="form-2col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <input
                type="text"
                placeholder="Your Name"
                aria-label="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  borderRadius: 12,
                  border: '1px solid var(--line)',
                  background: 'var(--bg)',
                  color: 'var(--ice)',
                  fontSize: 13.5,
                  outline: 'none',
                }}
              />
              <input
                type="email"
                placeholder="Your Email"
                aria-label="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  width: '100%',
                  padding: '13px 16px',
                  borderRadius: 12,
                  border: '1px solid var(--line)',
                  background: 'var(--bg)',
                  color: 'var(--ice)',
                  fontSize: 13.5,
                  outline: 'none',
                }}
              />
            </div>

            <textarea
              rows={4}
              placeholder="Tell me about your project, timeline, or role..."
              aria-label="Project message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{
                width: '100%',
                padding: '13px 16px',
                borderRadius: 12,
                border: '1px solid var(--line)',
                background: 'var(--bg)',
                color: 'var(--ice)',
                fontSize: 13.5,
                resize: 'vertical',
                outline: 'none',
              }}
            />

            {status === 'error' && <div style={{ fontSize: 12.5, color: '#ef4444' }}>{errorMsg}</div>}

            {status === 'sent' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--accent)' }}>
                <CheckCircle2 size={16} />
                Message received! I&apos;ll get back to you shortly.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="magnetic"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                padding: '15px 24px',
                borderRadius: 999,
                border: 'none',
                background: 'var(--accent)',
                color: '#FFFFFF',
                font: '600 11px var(--mono)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
                width: 'fit-content',
                boxShadow: '0 12px 30px rgba(255, 77, 28, 0.28)',
              }}
            >
              <Send size={14} />
              {status === 'sending' ? 'Sending...' : 'Start a Conversation'}
            </button>
          </form>
        </div>

        <div className="contact-3d-wrap" style={{ height: 440, position: 'relative' }}>
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: '14%',
              borderRadius: '50%',
              border: '1px solid rgba(255, 77, 28, 0.25)',
              boxShadow: '0 0 70px rgba(255, 77, 28, 0.14)',
              pointerEvents: 'none',
            }}
          />
          <ContactCanvas3D />
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .contact-main-grid { grid-template-columns: 1fr !important; }
          .contact-3d-wrap { height: 280px !important; }
        }
        @media (max-width: 560px) {
          .form-2col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
