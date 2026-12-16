'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const LINKS = [
  { href: '/', label: 'home' },
  { href: '/services', label: 'services' },
  { href: '/packages', label: 'plans' },
  { href: '/work', label: 'work' },
  { href: '/about', label: 'about' },
  { href: '/contact', label: 'contact us' },
] as const;

function current(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

export function Chrome() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const onDark = pathname === '/' && !solid && !open;
  const tucked = pathname === '/' && !solid && !open;

  return (
    <header className={tucked ? 'iris-bar is-hidden' : solid || open ? 'iris-bar is-solid' : onDark ? 'iris-bar is-light' : 'iris-bar'}>
      <Link href="/" className="text-[15px] font-medium tracking-[-0.03em]">
        ( BRIKE WEB )
      </Link>

      <nav aria-label="Pages" className="hidden md:block">
        <ul className="flex items-center gap-5 text-[13px]">
          {LINKS.map((item) => {
            const on = current(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={on ? 'page' : undefined}
                  className={on ? 'font-medium' : 'opacity-70 hover:opacity-100'}
                  onClick={() => setOpen(false)}
                >
                  {item.label} <span aria-hidden="true">↗</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        className="text-[13px] md:hidden"
        aria-expanded={open}
        aria-controls="iris-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'close' : 'menu'} <span aria-hidden="true">↗</span>
      </button>

      {open ? (
        <nav id="iris-menu" aria-label="Pages" className="iris-menu md:hidden">
          {LINKS.map((item) => (
            <Link key={item.href} href={item.href} aria-current={current(pathname, item.href) ? 'page' : undefined} onClick={() => setOpen(false)}>
              {item.label} <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
