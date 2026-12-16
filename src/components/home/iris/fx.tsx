'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { cn } from '@/lib/cn';

type Heading = 'h1' | 'h2' | 'h3' | 'p';

/** Words rise out of a mask. On a page title it plays at once; elsewhere when it scrolls in. */
export function SplitTitle({
  text,
  accent,
  as: Tag = 'h2',
  id,
  className,
  now = false,
  delay = 0,
}: {
  text: string;
  accent?: string;
  as?: Heading;
  id?: string;
  className?: string;
  now?: boolean;
  delay?: number;
}) {
  const root = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.sw-i', {
          yPercent: 115,
          rotate: 5,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.06,
          delay,
          scrollTrigger: now ? undefined : { trigger: root.current, start: 'top 88%', once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const words = text.split(' ');
  return (
    <Tag ref={root} id={id} className={className}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span className="sw">
            <span className={cn('sw-i', accent && word.replace(/[.,]/g, '') === accent && 'font-serif font-normal italic')}>
              {word}
            </span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  );
}

export type Inline = string | { img: string; alt: string };

/** Each word brightens as the paragraph passes through the screen. Images sit between words as pills. */
export function ScrubWords({ parts, className }: { parts: Inline[]; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top 78%', end: 'bottom 42%', scrub: 0.8 },
        });
        tl.fromTo('.scrub-w', { opacity: 0.14 }, { opacity: 1, stagger: 0.05, ease: 'none' }, 0);
        tl.fromTo('.scrub-pill', { scale: 0, rotate: -12 }, { scale: 1, rotate: 0, stagger: 0.3, ease: 'back.out(2)' }, 0.1);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <p ref={root} className={className}>
      {parts.map((part, i) =>
        typeof part === 'string' ? (
          part.split(' ').map((word, j) => (
            <span key={`${i}-${j}`} className="scrub-w">
              {word}{' '}
            </span>
          ))
        ) : (
          <span key={i} role="img" aria-label={part.alt} className="scrub-pill" style={{ backgroundImage: `url(${part.img})` }} />
        ),
      )}
    </p>
  );
}

/** Pulls its child toward the pointer, then springs back. */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const root = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.45)' });
        const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.45)' });
        const move = (event: PointerEvent) => {
          const b = el.getBoundingClientRect();
          x((event.clientX - (b.left + b.width / 2)) * strength);
          y((event.clientY - (b.top + b.height / 2)) * strength);
        };
        const leave = () => {
          x(0);
          y(0);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => {
          el.removeEventListener('pointermove', move);
          el.removeEventListener('pointerleave', leave);
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <span ref={root} className={cn('inline-block will-change-transform', className)}>
      {children}
    </span>
  );
}

/** Two rows of words that run in opposite directions. Fast scrolling speeds them up and leans them. */
export function Marquee({ words, className }: { words: string[]; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const rows = gsap.utils.toArray<HTMLElement>('.mq-track');
        const tweens = rows.map((row, i) =>
          gsap.fromTo(
            row,
            { xPercent: i % 2 ? -50 : 0 },
            { xPercent: i % 2 ? 0 : -50, duration: 34, ease: 'none', repeat: -1 },
          ),
        );
        const skew = gsap.quickTo(rows, 'skewX', { duration: 0.5, ease: 'power3.out' });
        let boost = 0;
        let dir = 1;
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            dir = self.direction;
            boost = Math.min(6, Math.abs(self.getVelocity()) / 350);
          },
        });
        const tick = () => {
          boost *= 0.93;
          tweens.forEach((t) => t.timeScale(dir * (1 + boost)));
          skew(-dir * boost * 2.2);
        };
        gsap.ticker.add(tick);
        return () => {
          gsap.ticker.remove(tick);
          st.kill();
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const run = [...words, ...words];
  return (
    <div ref={root} className={cn('mq', className)} aria-hidden="true">
      {[0, 1].map((row) => (
        <div key={row} className="mq-row">
          <div className="mq-track">
            {run.map((word, i) => (
              <span key={`${row}-${i}`} className={row === 1 ? 'mq-word mq-outline' : 'mq-word'}>
                {word}
                <i className="mq-star">✦</i>
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Counts from one number to another when it scrolls into view. */
export function Counter({
  from = 0,
  to,
  prefix = '',
  suffix = '',
  className,
  style,
}: {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const root = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const state = { v: from };
        el.textContent = `${prefix}${Math.round(from).toLocaleString('en-ZA')}${suffix}`;
        gsap.to(state, {
          v: to,
          duration: 2.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = `${prefix}${Math.round(state.v).toLocaleString('en-ZA')}${suffix}`;
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <span ref={root} className={className} style={style}>
      {prefix}
      {to.toLocaleString('en-ZA')}
      {suffix}
    </span>
  );
}

/** Rises in as it scrolls into view. */
export function Rise({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from(root.current, {
          y: 60,
          opacity: 0,
          filter: 'blur(12px)',
          duration: 1.2,
          delay,
          ease: 'expo.out',
          scrollTrigger: { trigger: root.current, start: 'top 90%', once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
