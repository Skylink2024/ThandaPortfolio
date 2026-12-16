'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';

/** Photos only — no website mockups with headlines that fight the hero title. */
const SITES = [
  { src: '/work/vppssa/cover-car.jpg', label: 'Garage' },
  { src: '/work/fahari-vida/cover.jpg', label: 'Coast' },
  { src: '/services/shops.jpg', label: 'Shop' },
  { src: '/services/hosting.jpg', label: 'Hosting' },
  { src: '/services/maps.jpg', label: 'Maps' },
  { src: '/services/whatsapp.jpg', label: 'WhatsApp' },
  { src: '/services/google.jpg', label: 'Google' },
] as const;

/** Full-bleed cycling photos for the Services hero. */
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
    <div className="site-carousel site-carousel--hero" aria-hidden="true">
      <AnimatePresence mode="sync">
        <motion.img
          key={current.src}
          src={current.src}
          alt=""
          className="site-carousel__img"
          initial={reduce ? false : { opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </AnimatePresence>
      <div className="site-carousel__veil" />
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
