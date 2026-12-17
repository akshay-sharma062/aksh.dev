'use client';

export const Footer = () => (
  <footer
    style={{
      padding: '24px 4vw',
      background: 'var(--ink)',
      color: '#aaa',
      display: 'flex',
      justifyContent: 'space-between',
      font: '8px var(--mono)',
      textTransform: 'uppercase',
      letterSpacing: '0.12em',
    }}
    className="site-footer"
  >
    <span>AKSHAY SHARMA / 2026</span>
    <span>BUILT WITH CODE + GSAP</span>

    <style>{`
      @media (max-width: 560px) {
        .site-footer { display: block !important; line-height: 2.2; }
      }
    `}</style>
  </footer>
);
