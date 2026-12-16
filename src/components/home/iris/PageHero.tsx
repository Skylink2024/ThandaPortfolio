'use client';

import type { ReactNode } from 'react';
import { Rise, SplitTitle } from './fx';

/** The opening of an inner page: a small label, a big title that rises in, and a short line under it. */
export function PageHero({
  kicker,
  title,
  accent,
  children,
}: {
  kicker: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <header className="page-hero relative px-5 pt-20 pb-16 md:px-10 md:pt-28 md:pb-24">
      <div className="page-hero-arc" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1240px]">
        <p className="kicker">{kicker}</p>
        <SplitTitle
          as="h1"
          now
          delay={0.15}
          text={title}
          accent={accent}
          className="mt-6 max-w-[14ch] text-[clamp(3rem,8.4vw,7.6rem)] leading-[0.92] font-semibold tracking-[-0.05em] text-white"
        />
        {children ? (
          <Rise delay={0.5} className="mt-8 max-w-[52ch] text-[16px] leading-relaxed text-white/65">
            {children}
          </Rise>
        ) : null}
      </div>
    </header>
  );
}
