'use client';

export const Footer = () => (
  <footer
    style={{
      padding: '32px 4vw',
      background: '#05070C',
      borderTop: '1px solid var(--line)',
      color: 'var(--slate)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: 16,
      font: '500 10px var(--mono)',
      textTransform: 'uppercase',
      letterSpacing: '0.14em',
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ font: '700 16px var(--serif)', color: 'var(--ice)', letterSpacing: '-0.04em' }}>
        AKSH<span style={{ color: 'var(--lime)' }}>.</span>DEV
      </span>
      <span>© 2026 AKSHAY SHARMA · JAIPUR, INDIA</span>
    </div>

    <span style={{ color: 'var(--ice)' }}>
      ENGINEERED WITH NEXT.JS · THREE.JS · GSAP
    </span>
  </footer>
);
