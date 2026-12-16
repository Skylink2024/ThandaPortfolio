'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { Backdrop } from './Backdrop';
import { Chrome } from './Chrome';
import { FloatWa } from './FloatWa';
import { FollowLight } from './FollowLight';
import { Footer } from './Footer';
import { Motion } from './Motion';

export function IrisFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const home = pathname === '/';

  return (
    <div className={home ? 'home-sky iris-world iris-night' : 'home-sky iris-world iris-night iris-page'}>
      <Motion />
      <Backdrop />
      <FollowLight />
      <Chrome />
      <div className="relative z-[1]">{children}</div>
      <Footer />
      <FloatWa />
    </div>
  );
}
