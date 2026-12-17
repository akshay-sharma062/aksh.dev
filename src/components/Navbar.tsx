'use client';
import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight, Sun, Moon } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/motion';
import { BrandLogo } from '@/components/BrandLogo';
import { useTheme } from '@/components/ThemeProvider';

const NAV_LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Projects' },
  { href: '#automation', label: 'Automations' },
  { href: '#skills', label: 'Stack' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#top');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    if (coarse || prefersReducedMotion()) return;

    const btns = document.querySelectorAll<HTMLElement>('.magnetic');
    const cleanups: (() => void)[] = [];

    btns.forEach((el) => {
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - r.left - r.width / 2) * 0.22,
          y: (e.clientY - r.top - r.height / 2) * 0.22,
          duration: 0.3,
          ease: 'power2.out',
        });
      };
      const onLeave = () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.35)' });
      };
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: scrolled ? 14 : 0,
          left: scrolled ? '3vw' : 0,
          right: scrolled ? '3vw' : 0,
          height: scrolled ? 64 : 78,
          zIndex: 8000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: scrolled ? '0 22px' : '0 4vw',
          borderRadius: scrolled ? 999 : 0,
          border: scrolled ? '1px solid var(--line)' : '1px solid transparent',
          borderBottom: '1px solid var(--line)',
          background: scrolled ? 'var(--nav-bg)' : 'var(--nav-bg-top)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          boxShadow: scrolled ? 'var(--shadow-card)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <a href="#top" aria-label="AKSH.DEV Home">
          <BrandLogo size={36} showText />
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation" style={{ display: 'flex', gap: 4 }}>
          {NAV_LINKS.map((link) => {
            const active = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                style={{
                  padding: '8px 13px',
                  borderRadius: 999,
                  font: '500 10px var(--mono)',
                  letterSpacing: '0.11em',
                  textTransform: 'uppercase',
                  color: active ? '#FFFFFF' : 'var(--slate)',
                  background: active ? 'var(--accent)' : 'transparent',
                  transition: 'color 0.25s, background 0.25s',
                }}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Dark / Light Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            style={{
              width: 38,
              height: 38,
              borderRadius: '50%',
              border: '1px solid var(--line)',
              background: 'var(--card-bg)',
              color: 'var(--ice)',
              display: 'grid',
              placeItems: 'center',
              cursor: 'pointer',
              transition: 'border-color 0.25s, transform 0.25s',
            }}
          >
            {theme === 'dark' ? <Sun size={16} color="#FF6A32" /> : <Moon size={16} color="#E9471B" />}
          </button>

          <a
            href="#contact"
            className="magnetic nav-cta"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '10px 16px',
              borderRadius: 999,
              border: '1px solid var(--accent)',
              background: 'rgba(255, 77, 28, 0.12)',
              color: 'var(--accent)',
              font: '500 10px var(--mono)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Let&apos;s Collaborate
            <ArrowUpRight size={13} />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((v) => !v)}
            style={{
              display: 'none',
              alignItems: 'center',
              justifyContent: 'center',
              width: 40,
              height: 40,
              borderRadius: '50%',
              border: '1px solid var(--line)',
              background: 'var(--card-bg)',
              color: 'var(--ice)',
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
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
              backdropFilter: 'blur(24px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '90px 8vw 40px',
              gap: 14,
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + i * 0.04 }}
                onClick={() => setMobileOpen(false)}
                style={{
                  font: '700 clamp(2rem, 8vw, 3.2rem)/1.1 var(--serif)',
                  letterSpacing: '-0.05em',
                  textTransform: 'uppercase',
                  color: activeHref === link.href ? 'var(--accent)' : 'var(--ice)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--line)',
                }}
              >
                <span>{link.label}</span>
                <span style={{ font: '10px var(--mono)', color: 'var(--slate)' }}>0{i + 1}</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1080px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (max-width: 560px) {
          .nav-cta { display: none !important; }
        }
      `}</style>
    </>
  );
};
