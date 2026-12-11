'use client';

import { usePathname } from 'next/navigation';
import { site } from '@data/site';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { MobileStickyCta } from '@/components/layout/MobileStickyCta';
import { Navbar } from '@/components/layout/Navbar';
import { PageTransition } from '@/components/layout/PageTransition';
import { ScrollProgress } from '@/components/layout/ScrollProgress';

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const home = ['/', '/services', '/packages', '/about', '/contact'].includes(pathname);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      {home ? null : <ScrollProgress />}
      {home ? null : <Navbar items={site.nav} />}
      <main
        id="main"
        className={
          home
            ? 'relative z-[1] flex min-w-0 flex-1 flex-col'
            : 'relative z-[1] flex min-w-0 flex-1 flex-col pb-20 md:pb-0'
        }
      >
        <PageTransition shift={!home}>{children}</PageTransition>
      </main>
      {home ? null : (
        <>
          <div className="relative z-[1]">
            <Footer />
          </div>
          <FloatingWhatsApp />
          <MobileStickyCta />
        </>
      )}
    </>
  );
}
