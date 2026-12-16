'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { wa } from '@/lib/home-sky';
import { cn } from '@/lib/cn';
import { Rise, SplitTitle } from './fx';
import { NeonHero } from './NeonHero';
import { SiteCarousel } from './SiteCarousel';

/** Opening of an inner page — neon field under the header; services get a cycling site gallery. */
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
  after?: ReactNode;
  compact?: boolean;
}) {
  const showCarousel = tone === 'services';

  return (
    <header
      className={cn(
        'page-hero relative overflow-hidden px-5 md:px-10',
        compact ? 'pb-10 md:pb-14' : 'pb-16 md:pb-24',
        after ? 'min-h-0' : 'min-h-[min(72svh,700px)]',
      )}
    >
      <NeonHero tone={tone} />
      <div
        className={cn(
          'relative z-[1] mx-auto grid max-w-[1240px] gap-10 pt-[7.5rem] md:items-center md:gap-14 md:pt-36',
          showCarousel && 'md:grid-cols-12',
        )}
      >
        <div className={cn(showCarousel ? 'md:col-span-5 lg:col-span-5' : 'max-w-[42rem]')}>
          <p className="kicker">{kicker}</p>
          <SplitTitle
            as="h1"
            now
            delay={0.12}
            text={title}
            accent={accent}
            className="mt-5 max-w-[14ch] text-[clamp(2.6rem,7vw,5.6rem)] leading-[0.94] font-semibold tracking-[-0.05em] text-white [text-shadow:0_2px_40px_rgba(5,4,14,0.75)]"
          />
          {children ? (
            <Rise delay={0.35} className="mt-6 max-w-[42ch] text-[16px] leading-relaxed text-white/78 md:text-[17px]">
              {children}
            </Rise>
          ) : null}
          {showCtas ? (
            <Rise delay={0.5} className="mt-8 flex flex-wrap items-center gap-3">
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
        </div>

        {showCarousel ? (
          <Rise delay={0.25} className="md:col-span-7">
            <SiteCarousel />
          </Rise>
        ) : null}
      </div>
      {after ? <div className="relative z-[1] mx-auto mt-12 max-w-[1240px] md:mt-16">{after}</div> : null}
    </header>
  );
}
