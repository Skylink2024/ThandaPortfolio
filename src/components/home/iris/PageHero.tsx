'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { wa } from '@/lib/home-sky';
import { cn } from '@/lib/cn';
import { Rise, SplitTitle } from './fx';
import { NeonHero } from './NeonHero';

/** Opening of an inner page — neon field runs under the header so it reads as one piece. */
export function PageHero({
  kicker,
  title,
  accent,
  children,
  primaryHref = '/build',
  primaryLabel = 'Design my website',
  showCtas = true,
  tone = 'default',
  after,
  compact = false,
}: {
  kicker: string;
  title: string;
  accent?: string;
  children?: ReactNode;
  primaryHref?: string;
  primaryLabel?: string;
  showCtas?: boolean;
  tone?: 'services' | 'plans' | 'about' | 'default';
  /** Extra content inside the same neon field (e.g. plan picker). */
  after?: ReactNode;
  compact?: boolean;
}) {
  return (
    <header
      className={cn(
        'page-hero relative overflow-hidden px-5 md:px-10',
        compact ? 'pb-10 md:pb-14' : 'pb-20 md:pb-28',
        after ? 'min-h-[min(92svh,920px)]' : 'min-h-[min(78svh,780px)]',
      )}
    >
      <NeonHero tone={tone} />
      <div className="relative z-[1] mx-auto flex max-w-[1240px] flex-col justify-center pt-[7.5rem] md:pt-40">
        <p className="kicker">{kicker}</p>
        <SplitTitle
          as="h1"
          now
          delay={0.12}
          text={title}
          accent={accent}
          className="mt-6 max-w-[14ch] text-[clamp(3rem,8.4vw,7.2rem)] leading-[0.92] font-semibold tracking-[-0.05em] text-white [text-shadow:0_2px_40px_rgba(5,4,14,0.65)]"
        />
        {children ? (
          <Rise delay={0.4} className="mt-7 max-w-[48ch] text-[17px] leading-relaxed text-white/75 md:text-[18px]">
            {children}
          </Rise>
        ) : null}
        {showCtas ? (
          <Rise delay={0.55} className="mt-10 flex flex-wrap items-center gap-3">
            {primaryHref.startsWith('http') || primaryHref.startsWith('mailto:') ? (
              <a href={primaryHref} target="_blank" rel="noopener noreferrer" className="pill pill-neon">
                {primaryLabel}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link href={primaryHref} className="pill pill-neon">
                {primaryLabel}
              </Link>
            )}
            {primaryHref.includes('wa.me') ? null : (
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="pill pill-volt">
                WhatsApp me
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </Rise>
        ) : null}
        {after ? <div className="mt-16 md:mt-20">{after}</div> : null}
      </div>
    </header>
  );
}
