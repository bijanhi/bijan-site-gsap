'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroAccent() {
  const wrap = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, yoyo: true, defaults: { ease: 'power2.inOut' } });
      tl.to('.orb', { y: -10, duration: 2, stagger: 0.15 })
        .to('.ring', { rotate: 15, duration: 3 }, 0)
        .to('.glow', { opacity: 0.25, duration: 2 }, 0);
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrap} className="relative flex items-center justify-center" aria-hidden>
      {/* soft glow */}
      <div
        className="glow absolute h-48 w-48 rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(closest-side, #ff6a00 40%, transparent)' }}
      />
      {/* ring */}
      <div className="ring relative h-40 w-40 rounded-full border border-slate-200" />
      {/* orbs */}
      <div className="orb absolute -top-2 left-8 h-3 w-3 rounded-full" style={{ background: '#ff6a00' }} />
      <div className="orb absolute top-10 -right-2 h-2.5 w-2.5 rounded-full" style={{ background: '#0a2540' }} />
      <div className="orb absolute bottom-2 left-4 h-2 w-2 rounded-full bg-slate-400" />
    </div>
  );
}
