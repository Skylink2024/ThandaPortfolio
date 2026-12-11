'use client';

import type { ReactNode } from 'react';
import { SkyFooter } from './footer';
import { SkyHeader } from './header';
import { LiquidCursor, RefractFlag } from './lens';
import { SkyProviders } from './providers';
import { SkyBackdrop } from './sky';

/** Glass navigation and footer on the black field with the orange light. */
export function SkyFrame({ children }: { children: ReactNode }) {
  return (
    <SkyProviders>
      <div id="top" className="home-sky">
        <RefractFlag />
        <SkyBackdrop />
        <div className="relative z-[1]">
          <SkyHeader />
          {children}
          <SkyFooter />
        </div>
        <LiquidCursor />
      </div>
    </SkyProviders>
  );
}
