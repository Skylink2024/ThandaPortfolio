'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { site } from '@data/site';
import { HOURS, HOME, wa } from '@/lib/home-sky';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

const PAGES = [
  { href: '/services', label: 'Services' },
  { href: '/packages', label: 'Plans' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/faq', label: 'FAQ' },
] as const;

/** Site footer. The large BRIKE wordmark stays. */
export function Footer() {
  const root = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '.ft-mirror > .ft-word span',
          { yPercent: 100 },
          {
            yPercent: 0,
            stagger: 0.06,
            ease: 'none',
            scrollTrigger: {
              trigger: '.ft-mirror > .ft-word',
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 1,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="ft relative z-[1] overflow-hidden px-5 pt-20 md:px-10 md:pt-28">
      <div className="mx-auto grid max-w-[1240px] gap-10 border-t border-white/10 pt-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-[13px] font-semibold tracking-[0.3em] text-white">BRIKE</p>
          <p className="mt-3 text-[13px] text-white/55">{HOME.location}</p>
          <a href={wa()} className="ft-link mt-3 block" target="_blank" rel="noopener noreferrer">
            {HOME.whatsappDisplay}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={`mailto:${HOME.email}`} className="ft-link mt-1 block">
            {HOME.email}
          </a>
        </div>
        <div>
          <p className="text-[12px] font-medium tracking-[0.14em] text-white/40 uppercase">Pages</p>
          <ul className="mt-4 space-y-1.5">
            {PAGES.map((page) => (
              <li key={page.href}>
                <Link href={page.href} className="ft-link">
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[12px] font-medium tracking-[0.14em] text-white/40 uppercase">Hours</p>
          <ul className="mt-4 space-y-1.5 text-[13px] text-white/65">
            {HOURS.map((row) => (
              <li key={row.day} className="flex justify-between gap-4">
                <span>{row.day}</span>
                <span>{row.time}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[12px] font-medium tracking-[0.14em] text-white/40 uppercase">Social</p>
          <ul className="mt-4 space-y-1.5">
            {site.socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="ft-link">
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-14 flex max-w-[1240px] justify-between text-[12px] text-white/40">
        <span>© {year} Brike Web</span>
        <span>Made in Cape Town</span>
      </p>

      <div className="ft-mirror" aria-hidden="true">
        <p className="ft-word">
          {'BRIKE'.split('').map((letter, i) => (
            <span key={i}>{letter}</span>
          ))}
        </p>
      </div>
    </footer>
  );
}
