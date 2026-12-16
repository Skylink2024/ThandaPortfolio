'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

const TARGETS = 'a, button, [data-cursor], summary, label, select';

/** A glass ring that trails the pointer. Over a link it swells; [data-cursor] adds a word inside it. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const r = ring.current;
    const d = dot.current;
    const l = label.current;
    if (!fine || reduce || !r || !d || !l) return;

    document.documentElement.classList.add('has-cursor');
    const rx = gsap.quickTo(r, 'x', { duration: 0.55, ease: 'power3.out' });
    const ry = gsap.quickTo(r, 'y', { duration: 0.55, ease: 'power3.out' });
    const dx = gsap.quickTo(d, 'x', { duration: 0.08 });
    const dy = gsap.quickTo(d, 'y', { duration: 0.08 });

    const move = (event: PointerEvent) => {
      rx(event.clientX);
      ry(event.clientY);
      dx(event.clientX);
      dy(event.clientY);
      gsap.to([r, d], { opacity: 1, duration: 0.3, overwrite: 'auto' });
    };
    const over = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest(TARGETS) as HTMLElement | null;
      const word = target?.dataset.cursor ?? '';
      l.textContent = word;
      r.dataset.state = target ? (word ? 'label' : 'hover') : '';
    };
    const hide = () => gsap.to([r, d], { opacity: 0, duration: 0.3 });
    const press = () => gsap.to(r, { scale: 0.82, duration: 0.15 });
    const release = () => gsap.to(r, { scale: 1, duration: 0.35, ease: 'back.out(3)' });

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('pointerleave', hide);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);
    return () => {
      document.documentElement.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('pointerleave', hide);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
    };
  }, []);

  useEffect(() => {
    if (ring.current) ring.current.dataset.state = '';
  }, [pathname]);

  return (
    <>
      <div ref={ring} className="cur-ring" aria-hidden="true">
        <span ref={label} />
      </div>
      <div ref={dot} className="cur-dot" aria-hidden="true" />
    </>
  );
}
