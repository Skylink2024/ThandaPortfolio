'use client';

import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { HOME, wa } from '@/lib/home-sky';
import { getLenis } from './Motion';

const PILLS = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/packages', label: 'Plans' },
  { href: '/about', label: 'About' },
] as const;

const MENU = [...PILLS, { href: '/contact', label: 'Contact' }, { href: '/faq', label: 'FAQ' }] as const;

function current(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

/** The same bar as the opening: the BRIKE mark, the pill nav and the grid button. */
export function Chrome() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      const delta = y - last.current;
      if (y <= 240 || delta < -6) setHidden(false);
      else if (delta > 6) setHidden(true);
      if (Math.abs(delta) > 6 || y <= 240) last.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpen(false);
  const home = pathname === '/';
  const photoHero = pathname.startsWith('/services');

  return (
    <>
      <header
        className={[
          'bar',
          solid || photoHero ? 'is-solid' : '',
          hidden && !open ? 'is-away' : '',
          home ? 'bar-intro' : '',
        ].join(' ')}
      >
        <Link href="/" onClick={close} className="bar-mark" data-cursor="Home">
          BRIKE
        </Link>

        <nav aria-label="Pages" className="bar-pills hidden md:flex">
          {PILLS.map((item) => {
            const on = current(pathname, item.href);
            return (
              <Link key={item.href} href={item.href} aria-current={on ? 'page' : undefined} className="bar-pill">
                {on ? (
                  <motion.span layoutId="bar-pill" className="bar-pill-on" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                ) : null}
                <span className="relative">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="bar-grid"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="bar-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <svg viewBox="0 0 16 16" className={open ? 'size-3.5 rotate-45 transition-transform' : 'size-3.5 transition-transform'} aria-hidden="true">
            <path fill="currentColor" d="M2 2h5v5H2V2zm7 0h5v5H9V2zM2 9h5v5H2V9zm7 0h5v5H9V9z" />
          </svg>
        </button>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="bar-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="bar-menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 36px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 36px)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Menu" className="flex flex-col">
              {MENU.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={current(pathname, item.href) ? 'page' : undefined}
                    className="bar-menu-link"
                  >
                    <span className="font-mono text-[11px] text-white/40">0{i + 1}</span>
                    <span>{item.label}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              className="mt-10 grid gap-1 text-[14px] text-white/70 md:mt-0 md:text-right"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <a href={wa()} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                WhatsApp {HOME.whatsappDisplay}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={`mailto:${HOME.email}`} className="hover:text-white">
                {HOME.email}
              </a>
              <span>{HOME.location}</span>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
