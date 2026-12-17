'use client';
import { BrandLogo } from '@/components/BrandLogo';
import { contactInfo } from '@/data/contact';

export const Footer = () => (
  <footer
    style={{
      padding: '32px 4vw',
      background: 'var(--bg)',
      borderTop: '1px solid var(--line)',
      color: 'var(--slate)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 18,
      font: '500 10px var(--mono)',
      textTransform: 'uppercase',
      letterSpacing: '0.14em',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
      <BrandLogo size={30} showText />
      <span>© 2026 AKSHAY SHARMA · JAIPUR, INDIA</span>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap', color: 'var(--ice)' }}>
      <a href={contactInfo.phoneHref}>{contactInfo.phone}</a>
      <a href={contactInfo.whatsapp} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)' }}>
        WHATSAPP ↗
      </a>
    </div>
  </footer>
);
