'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { site } from '@data/site';
import { HOURS, HOME, wa } from '@/lib/home-sky';
import { Chrome } from './Chrome';

export function IrisFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const home = pathname === '/';
  const year = new Date().getFullYear();

  return (
    <div className={home ? 'iris-world' : 'iris-world iris-page'}>
      <Chrome />
      {children}
      <footer className="border-t border-black/10 px-5 py-14 md:px-10">
        <div className="mx-auto grid max-w-[1100px] gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[15px] font-medium">( BRIKE WEB )</p>
            <p className="mt-3 text-[13px] text-[#1a1a1a]/65">{HOME.location}</p>
            <a href={wa()} className="mt-3 block text-[13px] hover:underline" target="_blank" rel="noopener noreferrer">
              {HOME.whatsappDisplay}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${HOME.email}`} className="mt-1 block text-[13px] hover:underline">
              {HOME.email}
            </a>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#1a1a1a]/50">[ pages ]</p>
            <ul className="mt-3 space-y-1.5 text-[13px]">
              <li><Link href="/services" className="hover:underline">Services</Link></li>
              <li><Link href="/packages" className="hover:underline">Plans</Link></li>
              <li><Link href="/work" className="hover:underline">Work</Link></li>
              <li><Link href="/about" className="hover:underline">About</Link></li>
              <li><Link href="/contact" className="hover:underline">Contact</Link></li>
              <li><Link href="/faq" className="hover:underline">FAQ</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#1a1a1a]/50">[ hours ]</p>
            <ul className="mt-3 space-y-1.5 text-[13px] text-[#1a1a1a]/75">
              {HOURS.map((row) => (
                <li key={row.day} className="flex justify-between gap-4">
                  <span>{row.day}</span>
                  <span>{row.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#1a1a1a]/50">[ social ]</p>
            <ul className="mt-3 space-y-1.5 text-[13px]">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="hover:underline">
                    {social.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-[1100px] text-[12px] text-[#1a1a1a]/45">© {year} Brike Web. Cape Town.</p>
      </footer>
    </div>
  );
}
