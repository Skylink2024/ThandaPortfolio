'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { Chrome } from './Chrome';

export function IrisFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const home = pathname === '/';

  return (
    <div className="iris-world">
      <div className={home ? 'iris-card iris-card-home' : 'iris-card iris-card-page'}>
        <Chrome />
        {children}
        {home ? null : (
          <p className="relative z-10 flex flex-wrap gap-x-4 gap-y-2 px-5 pt-4 pb-7 text-[12px] text-[#1a1a1a]/55 md:px-8">
            <Link href="/about" className="hover:text-[#1a1a1a]">
              About
            </Link>
            <Link href="/work" className="hover:text-[#1a1a1a]">
              Work
            </Link>
            <Link href="/pricing" className="hover:text-[#1a1a1a]">
              Pricing
            </Link>
            <Link href="/faq" className="hover:text-[#1a1a1a]">
              FAQ
            </Link>
          </p>
        )}
        <div className="iris-glow" aria-hidden="true" />
      </div>
    </div>
  );
}
