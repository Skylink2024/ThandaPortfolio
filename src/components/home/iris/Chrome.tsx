'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { href: '/', label: 'home' },
  { href: '/packages', label: 'plans' },
  { href: '/services', label: 'services' },
  { href: '/contact', label: 'contact us' },
] as const;

export function Chrome() {
  const pathname = usePathname();

  return (
    <div className="relative z-10 flex items-start justify-between gap-6 px-5 pt-5 md:px-8 md:pt-7">
      <div>
        <Link href="/" className="text-[15px] font-medium tracking-[-0.03em] text-[#1a1a1a]">
          ( BRIKE WEB )
        </Link>
        <Link
          href="/about"
          className="mt-1 block font-mono text-[11px] tracking-[0.08em] text-[#1a1a1a]/70"
        >
          [ studio ]
        </Link>
      </div>
      <nav aria-label="Pages">
        <ul className="text-right text-[13px] leading-[1.65] text-[#1a1a1a]">
          {LINKS.map((item) => {
            const current = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={current ? 'page' : undefined}
                  className={current ? 'font-medium' : 'text-[#1a1a1a]/75 hover:text-[#1a1a1a]'}
                >
                  {item.label} <span aria-hidden="true">↗</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
