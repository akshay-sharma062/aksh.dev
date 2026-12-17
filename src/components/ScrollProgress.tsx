'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);

export const ScrollProgress = () => {
  useEffect(() => {
    const bar = document.getElementById('scroll-bar');
    if (!bar) return;

    const tween = gsap.to(bar, {
      height: '100vh',
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return <div id="scroll-bar" aria-hidden="true" />;
};
