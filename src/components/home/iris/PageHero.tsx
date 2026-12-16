'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { wa } from '@/lib/home-sky';
import { cn } from '@/lib/cn';
import { Rise, SplitTitle } from './fx';
import { NeonHero } from './NeonHero';
import { SiteCarousel } from './SiteCarousel';

/** Opening of an inner page. Services uses a full-bleed site gallery; other tones keep NeonHero. */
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
  const photoHero = tone === 'services';

  return (
    <header
      className={cn(
        'page-hero relative overflow-hidden px-5 md:px-10',
        photoHero && 'page-hero--photo',
        compact ? 'pb-10 md:pb-14' : 'pb-16 md:pb-24',
        after ? 'min-h-0' : photoHero ? 'min-h-[min(88svh,820px)]' : 'min-h-[min(72svh,700px)]',
      )}
    >
      {photoHero ? <SiteCarousel /> : <NeonHero tone={tone} />}
      <div
        className={cn(
          'relative z-[1] mx-auto grid w-full max-w-[1240px] gap-10 pt-[7.5rem] md:gap-14 md:pt-36',
          photoHero ? 'md:items-end' : 'md:items-center',
        )}
      >
        <div className={cn('mr-auto text-left', photoHero ? 'max-w-[22rem] md:max-w-[28rem]' : 'max-w-[42rem]')}>
          <p className="kicker">{kicker}</p>
          <SplitTitle
            as="h1"
            now
            delay={0.12}
            text={title}
            accent={accent}
            className="mt-5 max-w-[14ch] text-[clamp(2.6rem,7vw,5.6rem)] leading-[0.94] font-semibold tracking-[-0.05em] text-white [text-shadow:0_2px_40px_rgba(5,4,14,0.85)]"
          />
          {children ? (
            <Rise delay={0.35} className="mt-6 max-w-[42ch] text-[16px] leading-relaxed text-white/85 md:text-[17px]">
              {children}
            </Rise>
          ) : null}
          {showCtas ? (
            <Rise delay={photoHero && !children ? 0.35 : 0.5} className="mt-8 flex flex-wrap items-center gap-3">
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
      </div>
      {after ? <div className="relative z-[1] mx-auto mt-12 max-w-[1240px] md:mt-16">{after}</div> : null}
    </header>
  );
}
