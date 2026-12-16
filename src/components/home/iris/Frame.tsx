'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { Backdrop } from './Backdrop';
import { Chrome } from './Chrome';
import { Cursor } from './Cursor';
import { FloatWa } from './FloatWa';
import { Footer } from './Footer';
import { Motion } from './Motion';
import { Progress } from './Progress';

export function IrisFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const home = pathname === '/';

  return (
    <div className={home ? 'home-sky iris-world iris-night' : 'home-sky iris-world iris-night iris-page'}>
      <Motion />
      <Backdrop />
      <Progress />
      <Chrome />
      <div className="relative z-[1]">{children}</div>
      <Footer />
      <FloatWa />
      <Cursor />
    </div>
  );
}
