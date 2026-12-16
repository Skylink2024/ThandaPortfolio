'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

const SITES = [
  { src: '/examples/restaurant.jpg', label: 'Restaurant' },
  { src: '/examples/salon.jpg', label: 'Salon' },
  { src: '/examples/shop.jpg', label: 'Shop' },
  { src: '/examples/barber.jpg', label: 'Barber' },
  { src: '/work/chega-qui/cover.jpg', label: 'Chega Qui' },
  { src: '/work/fahari-vida/cover.jpg', label: 'Fahari Vida' },
  { src: '/work/norte-outsourcing/cover.jpg', label: 'Norte' },
  { src: '/work/vppssa/cover-car.jpg', label: 'VPPSSA' },
] as const;

/** Soft crossfade of real website screens — sits beside the services hero copy. */
export function SiteCarousel() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const current = SITES[index]!;

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((n) => (n + 1) % SITES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <div className="site-carousel" aria-hidden="true">
      <div className="site-carousel__frame">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.src}
            src={current.src}
            alt=""
            className="site-carousel__img"
            initial={reduce ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <div className="site-carousel__chrome" />
      </div>
      <div className="site-carousel__dots" role="presentation">
        {SITES.map((site, i) => (
          <button
            key={site.src}
            type="button"
            aria-label={`Show ${site.label}`}
            className={i === index ? 'is-on' : undefined}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}
