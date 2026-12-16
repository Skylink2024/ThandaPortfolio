'use client';

import Link from 'next/link';
import { wa } from '@/lib/home-sky';
import { Ion } from './Ion';

const PILLS = [
  { href: '/', label: 'home' },
  { href: '/services', label: 'services' },
  { href: '/packages', label: 'plans' },
] as const;

export function Stage() {
  return (
    <div className="hero-ion relative z-10 min-h-[100svh] overflow-hidden bg-[#05060f] text-white">
      <Ion className="absolute inset-0" />

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <div className="flex items-center justify-between gap-3 px-4 pt-5 md:px-8 md:pt-6">
          <Link href="/" className="text-[13px] font-medium tracking-[0.22em]">
            BRIKE
          </Link>
          <nav aria-label="Opening" className="flex items-center rounded-full border border-white/15 bg-white/10 p-1 text-[12px] backdrop-blur-md">
            {PILLS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={
                  item.href === '/'
                    ? 'rounded-full bg-white px-3 py-1 text-[#12131a]'
                    : 'rounded-full px-3 py-1 text-white/80 hover:text-white'
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link href="/contact" aria-label="Contact" className="grid size-8 place-items-center rounded-md border border-white/20 text-white/80 hover:text-white">
            <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
              <path fill="currentColor" d="M1 1h6v6H1V1zm8 0h6v6H9V1zM1 9h6v6H1V9zm8 0h6v6H9V9z" />
            </svg>
          </Link>
        </div>

        <div className="flex flex-1 flex-col items-center justify-center px-5 pb-16 text-center">
          <div className="flex flex-col items-center">
            <span className="mb-3 grid size-9 place-items-center rounded-full border border-white/25 bg-black/40 text-white/80">
              <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
                <path
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  d="M4 10v4h3l4 3V7L7 10H4zm11.5 1.5a3.5 3.5 0 0 1 0 5M17 8a6.5 6.5 0 0 1 0 8"
                />
              </svg>
              <span className="sr-only">Sound</span>
            </span>
            <a
              href={wa()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get started on WhatsApp (opens in a new tab)"
              className="mb-2 grid size-[clamp(3.4rem,6vw,4.6rem)] place-items-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#8eb6ff,#3a49f0_55%,#2416c9)] shadow-[0_0_32px_rgba(70,110,255,0.75)]"
            >
              <svg viewBox="0 0 24 24" className="ml-1 size-7" aria-hidden="true">
                <path fill="#fff" d="M8 5.5v13l11-6.5-11-6.5z" />
              </svg>
            </a>
            <h1 className="text-[clamp(4.2rem,12vw,8.4rem)] leading-none font-medium tracking-[0.18em] text-white">
              BRIKE
            </h1>
          </div>

          <p className="mt-8 text-[1.05rem] font-medium tracking-[-0.02em]">Built to move businesses forward.</p>
          <p className="mt-2 max-w-[34rem] text-[12.5px] leading-relaxed text-white/60">
            Websites for Cape Town businesses. You see the site before you pay. No deposit.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/packages"
              className="inline-flex h-9 items-center rounded-full border border-white/35 px-4 text-[13px] text-white hover:bg-white/10"
            >
              See plans
            </Link>
            <a
              href={wa()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center rounded-full bg-[#3a46f0] px-4 text-[13px] text-white hover:bg-[#4d5bff]"
            >
              Get started
              <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
