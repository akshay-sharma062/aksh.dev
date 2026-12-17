'use client';

interface BrandLogoProps {
  size?: number;
  showText?: boolean;
}

export const BrandLogo = ({ size = 40, showText = true }: BrandLogoProps) => (
  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 11 }}>
    <img
      src="/brand/aksh-logo.jpg"
      alt="AKSH.DEV Official Logo"
      width={size}
      height={size}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        objectFit: 'cover',
        display: 'block',
        flexShrink: 0,
        border: '1px solid rgba(255, 77, 28, 0.5)',
        boxShadow: '0 0 18px rgba(255, 77, 28, 0.32)',
      }}
    />
    {showText && (
      <span
        style={{
          font: '700 12px var(--mono)',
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
