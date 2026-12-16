'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

/** A thin line across the top that fills as you read down the page. */
export function Progress() {
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      bar.current,
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.documentElement, start: 0, end: 'max', scrub: 0.3 } },
    );
  });

  return <div ref={bar} className="progress" aria-hidden="true" />;
}
