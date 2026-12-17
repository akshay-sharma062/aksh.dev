'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { useTheme } from '@/components/ThemeProvider';

const CHAPTERS = [
  { href: '#chapter-01', num: '01', label: 'Beginning' },
  { href: '#chapter-02', num: '02', label: 'Mind' },
  { href: '#chapter-03', num: '03', label: 'Craft' },
  { href: '#chapter-04', num: '04', label: 'Proof' },
  { href: '#chapter-05', num: '05', label: 'System' },
  { href: '#chapter-06', num: '06', label: 'Person' },
  { href: '#chapter-07', num: '07', label: 'Next' },
];

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const els = CHAPTERS.map((c) => document.querySelector(c.href)).filter(Boolean) as Element[];
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = CHAPTERS.findIndex((c) => c.href === `#${entry.target.id}`);
            if (idx !== -1) setActiveIdx(idx);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: scrolled ? 12 : 0,
          left: scrolled ? '3vw' : 0,
          right: scrolled ? '3vw' : 0,
          height: scrolled ? 58 : 70,
          zIndex: 8000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: scrolled ? '0 18px' : '0 4vw',
          borderRadius: scrolled ? 999 : 0,
          border: scrolled ? '1px solid var(--line)' : '1px solid transparent',
          borderBottom: '1px solid var(--line)',
          background: scrolled ? 'var(--nav-bg)' : 'var(--nav-bg-top)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          boxShadow: scrolled ? 'var(--shadow-card)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <a href="#chapter-01" aria-label="AKSH.DEV — The Story of Creation">
          <BrandLogo size={34} showText />
        </a>

        {/* Chapter Jump Bar */}
        <nav className="desktop-nav" aria-label="Story Chapters" style={{ display: 'flex', gap: 3 }}>
          {CHAPTERS.map((ch, idx) => {
            const active = activeIdx === idx;
            return (
              <a
                key={ch.href}
                href={ch.href}
                className="studio-nav-link"
                style={{
                  padding: '6px 11px',
                  borderRadius: 999,
                  font: '500 9.5px var(--mono)',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: active ? '#FFFFFF' : 'var(--slate)',
                  background: active ? 'var(--accent)' : 'transparent',
                  transition: 'color 0.25s, background 0.25s',
                }}
              >
                <span style={{ opacity: 0.7, marginRight: 4 }}>{ch.num}</span>
                {ch.label}
              </a>
            );
          })}
        </nav>

        {/* Chapter Progress + Theme Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span
            className="chapter-readout"
            style={{
              font: '500 10px var(--mono)',
              letterSpacing: '0.14em',
              color: 'var(--accent)',
              paddingRight: 4,
            }}
          >
            CH {CHAPTERS[activeIdx]?.num || '01'} / 07
          </span>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: '1px solid var(--line)',
              background: 'var(--card-bg)',
              color: 'var(--ice)',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
            }}
          >
            {theme === 'dark' ? <Sun size={15} color="#FF6A32" /> : <Moon size={15} color="#E9471B" />}
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close chapters menu' : 'Open chapters menu'}
            onClick={() => setMobileOpen((v) => !v)}
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: '1px solid var(--line)',
              background: 'var(--card-bg)',
              color: 'var(--ice)',
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 7999,
              background: 'var(--bg)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '90px 8vw 40px',
              gap: 12,
            }}
          >
            {CHAPTERS.map((ch, i) => (
              <motion.a
                key={ch.href}
                href={ch.href}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.06 + i * 0.04 }}
                onClick={() => setMobileOpen(false)}
                style={{
                  font: '700 clamp(1.8rem, 7.5vw, 2.8rem)/1.1 var(--serif)',
                  letterSpacing: '-0.05em',
                  textTransform: 'uppercase',
                  color: activeIdx === i ? 'var(--accent)' : 'var(--ice)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--line)',
                }}
              >
                <span>{ch.label}</span>
                <span style={{ font: '10px var(--mono)', color: 'var(--slate)' }}>CH {ch.num}</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .studio-nav-link:hover {
          color: var(--accent) !important;
        }
        @media (max-width: 1080px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (max-width: 560px) {
          .chapter-readout { display: none !important; }
        }
      `}</style>
    </>
  );
};
