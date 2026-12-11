'use client';

import { useEffect, useRef } from 'react';

/**
 * Fixed sky behind everything below the hero: a blue gradient and two photographic
 * cloud plates that drift and parallax, so every glass panel has clouds to blur.
 */
export function SkyBackdrop() {
  const near = useRef<HTMLDivElement>(null);
  const far = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tileA = 843.75;
    const tileB = 731.25;
    let frame = 0;
    let running = true;

    const loop = () => {
      if (!running) return;
      if (!document.hidden) {
        const y = window.scrollY;
        if (near.current) near.current.style.transform = `translate3d(0, ${-((y * 0.22) % tileA)}px, 0)`;
        if (far.current) far.current.style.transform = `translate3d(0, ${-((y * 0.4) % tileB)}px, 0)`;
      }
      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#3d97ff_0%,#77b9ff_32%,#b9dcff_68%,#e6f3ff_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(1200px_700px_at_80%_-10%,rgba(255,255,255,.55),transparent_60%)]" />
      <div ref={near} className="absolute -top-[10%] left-0 h-[calc(120%+900px)] w-full will-change-transform">
        <div
          className="drift absolute inset-y-0 left-0 w-[calc(100%+1500px)] opacity-90"
          style={{
            ['--drift' as string]: '220s',
            ['--tile' as string]: '1500px',
            backgroundImage: 'url(/images/clouds-a.webp)',
            backgroundSize: '1500px auto',
            backgroundRepeat: 'repeat',
            backgroundPosition: '0 120px',
          }}
        />
      </div>
      <div ref={far} className="absolute -top-[10%] left-0 h-[calc(120%+800px)] w-full will-change-transform">
        <div
          className="drift absolute inset-y-0 left-0 w-[calc(100%+1300px)] opacity-75"
          style={{
            ['--drift' as string]: '150s',
            ['--tile' as string]: '1300px',
            backgroundImage: 'url(/images/clouds-b.webp)',
            backgroundSize: '1300px auto',
            backgroundRepeat: 'repeat',
            backgroundPosition: '400px 520px',
          }}
        />
      </div>
    </div>
  );
}
