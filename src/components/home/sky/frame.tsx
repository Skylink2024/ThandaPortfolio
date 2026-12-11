'use client';

import type { ReactNode } from 'react';
import { ContactBand } from './contact';
import { Faq } from './faq';
import { SkyWhatsApp } from './floating-whatsapp';
import { SkyFooter } from './footer';
import { SkyHeader } from './header';
import { LiquidCursor, RefractFlag } from './lens';
import { SkyMarquee } from './marquee';
import { Packages } from './packages';
import { Process } from './process';
import { SkyProviders } from './providers';
import { SkyServices } from './services';
import { SkyBackdrop } from './sky';
import { Statement } from './statement';

/** Sky, glass navigation and the sections under the existing hero. */
export function SkyFrame({ children }: { children: ReactNode }) {
  return (
    <SkyProviders>
      <div id="top" className="home-sky text-[#10283c]">
        <RefractFlag />
        <SkyBackdrop />
        <SkyHeader />
        {children}
        <SkyMarquee />
        <Statement />
        <SkyServices />
        <Process />
        <Packages />
        <Faq />
        <ContactBand />
        <SkyFooter />
        <SkyWhatsApp />
        <LiquidCursor />
      </div>
    </SkyProviders>
  );
}
