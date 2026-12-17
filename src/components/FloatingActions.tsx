'use client';
import { Phone } from 'lucide-react';
import { contactInfo } from '@/data/contact';

export const FloatingActions = () => (
  <div
    style={{
      position: 'fixed',
      right: 22,
      bottom: 24,
      zIndex: 9500,
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
    }}
  >
    <a
      className="float-btn"
      href={contactInfo.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Akshay Sharma (+91 91161 65942)"
    >
      <svg viewBox="0 0 24 24" fill="none">
        <path
          d="M20 11.5a8.3 8.3 0 0 1-12.6 7.1L4 20l1.5-3.2A8.3 8.3 0 1 1 20 11.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M8.5 8.7c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.5c.1.2.1.4 0 .6l-.5.6c.5 1 1.3 1.7 2.3 2.2l.6-.5c.2-.1.4-.1.6 0l1.5.7c.3.1.4.3.4.5 0 .4-.2 1-.5 1.2-.4.3-1 .4-1.5.2-2.8-.8-5.4-3.4-6.2-6.2-.2-.5-.1-1.1.2-1.5.2-.3.8-.5 1.2-.5Z"
          fill="currentColor"
        />
      </svg>
      <span className="float-label">WhatsApp · {contactInfo.phone}</span>
    </a>

    <a
      className="float-btn"
      href={contactInfo.phoneHref}
      aria-label="Call Akshay Sharma"
      style={{
        background: 'var(--card-bg)',
        color: 'var(--ice)',
        border: '1px solid var(--line)',
      }}
    >
      <Phone size={17} color="var(--accent)" />
      <span className="float-label">Call {contactInfo.phone}</span>
    </a>

    <a
      className="float-btn"
      href="/Akshay_Sharma_Resume.pdf"
      download="Akshay-Sharma-Resume.pdf"
      aria-label="Download Resume"
      style={{
        background: 'var(--card-bg)',
        color: 'var(--ice)',
        border: '1px solid var(--line)',
      }}
    >
      <svg viewBox="0 0 24 24" fill="none">
        <path d="M12 3v11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="m8 10 4 4 4-4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 19h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
      <span className="float-label">Download Resume</span>
    </a>
  </div>
);
