'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import type { SiteConfig } from '@data/site';
import { Logo } from '@/components/layout/Logo';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { LiquidGlass } from '@/components/ui/LiquidGlass';
import { cn } from '@/lib/cn';

export interface NavbarProps {
  items: SiteConfig['nav'];
  className?: string;
}

function isActive(href: string, pathname: string) {
  const path = href.split('#')[0] || '/';
  if (href.includes('#')) return false;
  if (path === '/') return pathname === '/';
  return pathname === path || pathname.startsWith(`${path}/`);
}

export function Navbar({ items, className }: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function onScroll() {
      setSolid(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  return (
    <>
      <header className={cn('pointer-events-none fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-6 md:pt-5', className)}>
        <LiquidGlass
          float
          className={cn(
            'pointer-events-auto mx-auto flex h-14 max-w-3xl items-center gap-2 rounded-full pr-1.5 pl-4 md:h-[60px] md:pl-5',
            solid && 'is-solid',
          )}
        >
          <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Brike Web home">
            <Logo tone="light" priority className="text-[#16181c]" />
          </Link>

          <span aria-hidden="true" className="mx-1 hidden h-4 w-px bg-[#16181c]/15 lg:block" />

          <nav className="hidden min-w-0 flex-1 items-center justify-center lg:flex" aria-label="Primary">
            {items.map((item) => {
              const active = isActive(item.href, pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-3 py-1.5 text-[0.8125rem] transition-colors duration-300',
                    active ? 'bg-white/70 text-[#16181c]' : 'text-[#16181c]/65 hover:text-[#16181c]',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center">
            <Link
              href="/contact"
              className="hidden h-10 items-center rounded-full bg-white px-4 text-sm font-medium text-[#16181c] transition-transform duration-300 hover:scale-[1.03] md:inline-flex"
            >
              Start a Project
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-full text-[#16181c] lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </LiquidGlass>
      </header>

      <MobileMenu
        items={items}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        returnFocusRef={menuButtonRef}
      />
    </>
  );
}
