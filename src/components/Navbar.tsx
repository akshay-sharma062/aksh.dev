'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { gsap } from 'gsap';
import { prefersReducedMotion } from '@/lib/motion';

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.mobile-nav', { y: '-100%', opacity: 0, duration: 0.6 });
    return () => { tl.kill(); };
  }, [mobileOpen]);

  // Magnetic effect for nav CTA button
  useEffect(() => {
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const reduce = prefersReducedMotion();
    if (coarse || reduce) return;

    const btns = document.querySelectorAll<HTMLElement>('.magnetic');
    btns.forEach(el => {
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - r.left - r.width / 2) * 0.14,
          y: (e.clientY - r.top - r.height / 2) * 0.14,
          duration: 0.35,
        });
      };
      const onLeave = () => gsap.to(el, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1,0.35)' });
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
    });
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        height: 78,
        zIndex: 8000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 4vw',
        borderBottom: '1px solid var(--line)',
        background: scrolled
          ? 'rgba(238,233,223,0.92)'
          : 'rgba(238,233,223,0.72)',
        backdropFilter: 'blur(14px)',
        transition: 'background 0.3s',
      }}
    >
      {/* Logo */}
      <Link
        href="#top"
        style={{
          font: '800 22px var(--serif)',
          letterSpacing: '-0.08em',
          color: 'var(--ink)',
          textDecoration: 'none',
        }}
      >
        AK<span style={{ color: 'var(--accent)' }}>.</span>
      </Link>

      {/* Desktop nav */}
      <nav
        style={{
          display: 'flex',
          gap: 28,
          alignItems: 'center',
        }}
        className="desktop-nav"
      >
        {['about', 'skills', 'experience', 'work', 'automation', 'contact'].map(link => (
          <Link
            key={link}
            href={`#${link}`}
            style={{
              font: '9px var(--mono)',
              textTransform: 'uppercase',
              letterSpacing: '0.13em',
              color: 'var(--ink)',
              position: 'relative',
              textDecoration: 'none',
            }}
            className="nav-link"
          >
            {link}
          </Link>
        ))}
        <Link
          href="#contact"
          className="magnetic"
          style={{
            padding: '10px 16px',
            border: '1px solid var(--ink)',
            font: '9px var(--mono)',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            background: 'var(--ink)',
            color: '#EEE9DF',
            transition: '0.4s',
            textDecoration: 'none',
          }}
        >
          Start a project ↗
        </Link>
      </nav>

      {/* Available status */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          font: '8px var(--mono)',
          textTransform: 'uppercase',
          color: 'var(--muted)',
        }}
        className="status-badge"
      >
        <span
          style={{
            width: 7, height: 7,
            background: '#42a35a',
            borderRadius: '50%',
            display: 'inline-block',
            animation: 'statusPulse 1.8s infinite',
          }}
        />
        available for opportunities
      </div>

      {/* Mobile menu toggle */}
      <button
        onClick={() => setMobileOpen(v => !v)}
        aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        style={{
          display: 'none',
          background: 'none',
          border: 0,
          font: '9px var(--mono)',
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          cursor: 'pointer',
          color: 'var(--ink)',
        }}
        className="menu-btn"
      >
        {mobileOpen ? 'CLOSE' : 'MENU'}
      </button>

      {/* Mobile full-screen nav */}
      {mobileOpen && (
        <div
          className="mobile-nav"
          style={{
            position: 'fixed',
            top: 78,
            left: 0, right: 0,
            background: 'rgba(238,233,223,0.97)',
            borderBottom: '1px solid var(--line)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 20,
            padding: '25px 5vw',
            zIndex: 7999,
          }}
        >
          {['about', 'skills', 'experience', 'work', 'automation', 'contact'].map(link => (
            <Link
              key={link}
              href={`#${link}`}
              onClick={() => setMobileOpen(false)}
              style={{
                font: '16px var(--mono)',
                textTransform: 'uppercase',
                letterSpacing: '0.13em',
                color: 'var(--ink)',
                textDecoration: 'none',
              }}
            >
              {link}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0; bottom: -7px;
          width: 100%; height: 1px;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: right;
          transition: 0.35s;
        }
        .nav-link:hover::after {
          transform: scaleX(1);
          transform-origin: left;
        }
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .status-badge { display: none !important; }
          .menu-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
};
