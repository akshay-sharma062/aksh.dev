'use client';
import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/motion';
import { useTheme } from '@/components/ThemeProvider';

const GLYPHS = '01AKSHDEV<>/{}[]アイウエオカキクケコサシスセソ01';

export const MatrixRainBg = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const fontSize = 15;
    let columns = 0;
    let drops: number[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.max(1, Math.floor(canvas.width / fontSize));
      drops = Array.from({ length: columns }, () => Math.floor(Math.random() * -40));
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let lastTime = 0;
    const frameInterval = 52; // ~19fps classic Matrix cadence, super light on CPU/GPU

    const draw = (time: number) => {
      rafId = requestAnimationFrame(draw);
      if (time - lastTime < frameInterval) return;
      lastTime = time;

      const isLight = themeRef.current === 'light';
      ctx.fillStyle = isLight ? 'rgba(245, 243, 239, 0.14)' : 'rgba(5, 5, 5, 0.12)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Occasional bright white/orange head glyph, rest subtle electric orange
        const isHead = Math.random() > 0.88;
        if (isLight) {
          ctx.fillStyle = isHead ? 'rgba(233, 71, 27, 0.55)' : 'rgba(21, 21, 21, 0.16)';
        } else {
          ctx.fillStyle = isHead ? 'rgba(245, 241, 235, 0.68)' : 'rgba(255, 77, 28, 0.32)';
        }

        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        opacity: 0.75,
      }}
    />
  );
};

