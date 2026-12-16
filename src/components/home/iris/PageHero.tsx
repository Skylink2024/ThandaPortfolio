'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { wa } from '@/lib/home-sky';
import { Rise, SplitTitle } from './fx';

/** Opening of an inner page — same room as the home hero: big title, one line, glass CTAs. */
export function PageHero({
  kicker,
  title,
  accent,
  children,
  primaryHref = '/build',
  primaryLabel = 'Design my website',
  showCtas = true,
}: {
  kicker: string;
  title: string;
  accent?: string;
  children?: ReactNode;
  primaryHref?: string;
  primaryLabel?: string;
  showCtas?: boolean;
}) {
  return (
    <header className="page-hero relative min-h-[min(72svh,720px)] px-5 pt-28 pb-20 md:px-10 md:pt-36 md:pb-28">
      <div className="page-hero-arc" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-[1240px] flex-col justify-center">
        <p className="kicker">{kicker}</p>
        <SplitTitle
          as="h1"
          now
          delay={0.12}
          text={title}
          accent={accent}
          className="mt-6 max-w-[14ch] text-[clamp(3rem,8.4vw,7.2rem)] leading-[0.92] font-semibold tracking-[-0.05em] text-white"
        />
        {children ? (
          <Rise delay={0.4} className="mt-7 max-w-[48ch] text-[16px] leading-relaxed text-white/65 md:text-[17px]">
            {children}
          </Rise>
        ) : null}
        {showCtas ? (
          <Rise delay={0.55} className="mt-9 flex flex-wrap items-center gap-3">
            {primaryHref.startsWith('http') || primaryHref.startsWith('mailto:') ? (
              <a href={primaryHref} target="_blank" rel="noopener noreferrer" className="pill pill-glass">
                {primaryLabel}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <Link href={primaryHref} className="pill pill-glass">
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
      </div>
    </header>
  );
}
