'use client';

import { usePathname } from 'next/navigation';
import { site } from '@data/site';
import { SkyFrame } from '@/components/home/sky/frame';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { MobileStickyCta } from '@/components/layout/MobileStickyCta';
import { Navbar } from '@/components/layout/Navbar';
import { PageTransition } from '@/components/layout/PageTransition';
import { ScrollProgress } from '@/components/layout/ScrollProgress';

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const tool = pathname.startsWith('/build') || pathname.startsWith('/dev');

  if (!tool) {
    return (
      <>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SkyFrame>
          <main id="main" className="relative z-[1] flex min-w-0 flex-1 flex-col">
            <PageTransition shift={false}>{children}</PageTransition>
          </main>
        </SkyFrame>
      </>
    );
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar items={site.nav} />
      <main id="main" className="relative z-[1] flex min-w-0 flex-1 flex-col pb-20 md:pb-0">
        <PageTransition>{children}</PageTransition>
      </main>
      <div className="relative z-[1]">
        <Footer />
      </div>
      <FloatingWhatsApp />
      <MobileStickyCta />
    </>
  );
}
