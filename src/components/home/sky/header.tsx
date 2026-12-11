'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Logo } from '@/components/layout/Logo';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { HOURS, HOME, NAV, wa } from '@/lib/home-sky';
import { Glass } from './glass';
import { useSky } from './providers';

const EASE = [0.22, 1, 0.36, 1] as const;

export function SkyHeader() {
  const { setLocked } = useSky();
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 40));

  useEffect(() => {
    setLocked(open);
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setLocked]);

  return (
    <>
      <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-5">
        <motion.div
          initial={{ y: -30, opacity: 0, filter: 'blur(8px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
          className="w-full max-w-[1040px]"
        >
          <Glass className={`flex h-[62px] items-center justify-between gap-3 rounded-full pr-2 pl-5 ${scrolled ? 'glass-strong' : ''}`}>
            <Link href="/" aria-label="Brike Web, home" className="rounded-full">
              <Logo className="text-ink" />
            </Link>
            <nav aria-label="Main" className="hidden lg:block" onMouseLeave={() => setHovered(null)}>
              <ul className="flex items-center gap-1">
                {NAV.map((item) => (
                  <li key={item.href} className="relative">
                    {hovered === item.href ? (
                      <motion.span
                        layoutId="nav-bubble"
                        className="absolute inset-0 rounded-full bg-white/55 shadow-[inset_0_1px_0_#fff,0_6px_16px_-8px_rgba(8,52,120,.5)]"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? 'page' : undefined}
                      onMouseEnter={() => setHovered(item.href)}
                      onFocus={() => setHovered(item.href)}
                      className="relative block rounded-full px-3.5 py-2 text-[14.5px] font-medium text-ink/80 hover:text-ink aria-[current=page]:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-2">
              <a
                href={wa()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass hidden min-h-[46px] bg-ink text-[14.5px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_10px_24px_-10px_rgba(10,37,64,.7)] sm:inline-flex"
              >
                <WhatsAppIcon className="size-[18px]" />
                WhatsApp us
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <button
                type="button"
                onClick={() => setOpen((current) => !current)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="grid size-[46px] place-items-center rounded-full bg-white/50 text-ink shadow-[inset_0_1px_0_#fff] lg:hidden"
              >
                {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
              </button>
            </div>
          </Glass>
        </motion.div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/55 px-3 pt-[84px] backdrop-blur-[6px] lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ y: -16, scale: 0.96, opacity: 0, filter: 'blur(8px)' }}
              animate={{ y: 0, scale: 1, opacity: 1, filter: 'blur(0px)' }}
              exit={{ y: -10, scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.5, ease: EASE }}
              onClick={(event) => event.stopPropagation()}
            >
              <Glass className="glass-strong rounded-[32px] p-3">
                <ul>
                  {NAV.map((item, index) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + index * 0.04, ease: EASE }}
                    >
                      <Link
                        href={item.href}
                        aria-current={pathname === item.href ? 'page' : undefined}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[22px] font-semibold tracking-[-0.03em] text-ink active:bg-white/50"
                      >
                        {item.label}
                        <span aria-hidden="true" className="text-ink-3">
                          →
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
                <a href={wa()} target="_blank" rel="noopener noreferrer" className="btn-glass mt-2 min-h-[54px] w-full bg-ink text-white">
                  <WhatsAppIcon className="size-5" />
                  Chat on WhatsApp
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
                <p className="px-2 pt-3 pb-1 text-center text-[13px] text-ink-2">
                  {HOME.whatsappDisplay}
                  <br />
                  Mon–Fri {HOURS[0]?.time.replace(/ /g, '')} · Sat {HOURS[1]?.time.replace(/ /g, '')} · Sun closed
                </p>
              </Glass>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
