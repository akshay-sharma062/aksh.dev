'use client';

interface BrandLogoProps {
  size?: number;
  showText?: boolean;
}

export const BrandLogo = ({ size = 38, showText = true }: BrandLogoProps) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 11 }}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="AKSH.DEV Logo"
      style={{
        filter: 'drop-shadow(0 0 12px rgba(255, 77, 28, 0.42))',
        flexShrink: 0,
      }}
    >
      <circle cx="32" cy="32" r="29" fill="#090909" stroke="var(--accent)" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24" stroke="var(--accent2)" strokeWidth="0.8" strokeOpacity="0.45" strokeDasharray="3 3" />
      <path
        d="M17 42L24.5 22H28.5L36 42H32L30.3 37.2H22.7L21 42H17ZM23.8 33.8H29.2L26.5 26.1L23.8 33.8Z"
        fill="#F5F1EB"
      />
      <path
        d="M38 42V22H41.6V30.8L48.4 22H52.8L45.1 31.6L53.2 42H48.6L41.6 32.8V42H38Z"
        fill="var(--accent)"
      />
    </svg>
    {showText && (
      <span
        style={{
          font: '700 13px var(--mono)',
          letterSpacing: '0.16em',
          color: 'var(--ice)',
          textTransform: 'uppercase',
        }}
      >
        AKSH<span style={{ color: 'var(--accent)' }}>.</span>DEV
      </span>
    )}
  </span>
);

