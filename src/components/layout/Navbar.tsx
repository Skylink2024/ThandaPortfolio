'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import type { SiteConfig } from '@data/site';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/layout/Logo';
import { MobileMenu } from '@/components/layout/MobileMenu';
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
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <header className={cn('fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-6 md:pt-4', className)}>
        <div className="glass-nav mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-3 md:h-[62px] md:px-5">
          <Link href="/" className="inline-flex shrink-0 items-center pl-2" aria-label="Brike Web home">
            <Logo tone="dark" priority />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {items.map((item) => {
              const active = isActive(item.href, pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'px-3 py-2 text-[0.8125rem] tracking-[0.01em] transition-colors',
                    active ? 'text-white' : 'text-white/62 hover:text-white',
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button href="/contact" size="sm" className="hidden rounded-none px-4 md:inline-flex">
              Start a Project
            </Button>
            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex size-11 items-center justify-center border border-white/20 text-white lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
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
