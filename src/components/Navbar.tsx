'use client';
import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { prefersReducedMotion } from '@/lib/motion';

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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean) as Element[];
    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Magnetic buttons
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
          padding: scrolled ? '0 24px' : '0 4vw',
          borderRadius: scrolled ? 999 : 0,
          border: scrolled ? '1px solid rgba(240,243,248,0.14)' : '1px solid transparent',
          borderBottom: scrolled ? '1px solid rgba(240,243,248,0.14)' : '1px solid var(--line)',
          background: scrolled ? 'rgba(8, 11, 18, 0.82)' : 'rgba(8, 11, 18, 0.45)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          boxShadow: scrolled ? '0 20px 50px rgba(0, 0, 0, 0.45)' : 'none',
          transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Logo */}
        <a
          href="#top"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            font: '700 18px var(--serif)',
            letterSpacing: '-0.05em',
            color: 'var(--ice)',
          }}
        >
          <span>
            AK<span style={{ color: 'var(--lime)' }}>.</span>
          </span>
          <span
            className="nav-brand-sub"
            style={{
              font: '500 9px var(--mono)',
              letterSpacing: '0.16em',
              color: 'var(--slate)',
              paddingLeft: 10,
              borderLeft: '1px solid var(--line)',
            }}
          >
            AKSH.DEV
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="desktop-nav" aria-label="Primary Navigation" style={{ display: 'flex', gap: 6 }}>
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
                  color: active ? '#080B12' : 'var(--slate)',
                  background: active ? 'var(--lime)' : 'transparent',
                  transition: 'color 0.25s, background 0.25s',
                }}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <a
            href="#contact"
            className="magnetic nav-cta"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '10px 16px',
              borderRadius: 999,
              border: '1px solid rgba(199,243,107,0.45)',
              background: 'rgba(199,243,107,0.1)',
              color: 'var(--lime)',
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
              background: 'rgba(14,19,32,0.8)',
              color: 'var(--ice)',
              cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Fullscreen Animated Mobile Menu */}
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
              background: 'rgba(8, 11, 18, 0.97)',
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
                  color: activeHref === link.href ? 'var(--lime)' : 'var(--ice)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 0',
                  borderBottom: '1px solid var(--line)',
                }}
              >
                <span>{link.label}</span>
                <span style={{ font: '10px var(--mono)', color: 'var(--slate)' }}>
                  0{i + 1}
                </span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 1024px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
        @media (max-width: 560px) {
          .nav-brand-sub, .nav-cta { display: none !important; }
        }
      `}</style>
    </>
  );
};
