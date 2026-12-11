'use client';

import type { ReactNode } from 'react';
import { ContactBand } from './contact';
import { SkyFooter } from './footer';
import { SkyHeader } from './header';
import { LiquidCursor, RefractFlag } from './lens';
import { Packages } from './packages';
import { SkyProviders } from './providers';
import { SkyServices } from './services';
import { SkyBackdrop } from './sky';

/** Black field, glass navigation, and the three sections under the hero. */
export function SkyFrame({ children }: { children: ReactNode }) {
  return (
    <SkyProviders>
      <div id="top" className="home-sky">
        <RefractFlag />
        <SkyBackdrop />
        <SkyHeader />
        {children}
        <SkyServices />
        <Packages />
        <ContactBand />
        <SkyFooter />
        <LiquidCursor />
      </div>
    </SkyProviders>
  );
}
