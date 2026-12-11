'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { RevealPrice } from '@/components/ui/RevealPrice';
import { packages, type PackageId } from '@data/pricing';
import { cn } from '@/lib/cn';

const notes: Record<PackageId, string> = {
  starter:
    'Everything a new business needs sits on one scrolling page: who you are, what you offer, photos, a map and WhatsApp. Good when you want to be online this week.',
  business:
    'Separate pages for services, a gallery and contact. Customers can browse without losing the thread, and the site still feels like one place.',
  google:
    'The Business website, plus the Google listing and the search setup that tells Google what you do and where you are.',
  editor:
    'A larger site with a simple editor. Change a price, a photo or a paragraph yourself, without waiting on a developer.',
  shop:
    'A shop with products, a cart and PayFast or Yoco. Customers pay on the site. You update stock from the editor.',
};

function Frame({ id }: { id: PackageId }) {
  if (id === 'shop') {
    return (
      <div className="grid h-full grid-cols-2 gap-3 p-5">
        {['Soap bar', 'Room spray', 'Gift box', 'Refill'].map((name) => (
          <div key={name} className="rounded-2xl bg-white p-3 text-navy">
            <div className="mb-3 aspect-square rounded-xl bg-gradient-to-br from-orange to-navy" />
            <p className="text-sm font-medium">{name}</p>
            <p className="text-xs text-navy/60">Add to cart</p>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'google') {
    return (
      <div className="flex h-full flex-col justify-center gap-3 p-6">
        <div className="rounded-2xl bg-white p-4 text-navy">
          <p className="text-xs text-blue-600">yourbusiness.co.za</p>
          <p className="mt-1 text-lg font-medium">Your business · Cape Town</p>
          <p className="mt-1 text-sm text-navy/70">4.9 · Open · Directions · WhatsApp</p>
          <div className="mt-3 h-16 rounded-xl bg-gradient-to-r from-navy to-orange/80" />
        </div>
      </div>
    );
  }

  if (id === 'editor') {
    return (
      <div className="grid h-full grid-cols-[1.1fr_0.9fr] gap-3 p-5">
        <div className="rounded-2xl bg-white p-4 text-navy">
          <p className="text-xs tracking-wide uppercase opacity-50">Page</p>
          <p className="mt-2 text-xl font-medium">Summer hours</p>
          <p className="mt-2 text-sm opacity-70">Open until 7pm on Fridays. Book from the button below.</p>
        </div>
        <div className="rounded-2xl border border-white/15 bg-black/30 p-4 text-white">
          <p className="text-xs tracking-wide text-orange uppercase">Editor</p>
          <p className="mt-3 text-sm">Headline</p>
          <div className="mt-2 h-8 rounded-lg bg-white/10" />
          <p className="mt-3 text-sm">Photo</p>
          <div className="mt-2 h-16 rounded-lg bg-orange/30" />
        </div>
      </div>
    );
  }

  if (id === 'business') {
    return (
      <div className="flex h-full flex-col bg-white text-navy">
        <div className="flex items-center justify-between border-b border-navy/10 px-4 py-3 text-xs">
          <span className="font-medium">Your business</span>
          <span className="flex gap-3 opacity-60">
            <span>Services</span>
            <span>Gallery</span>
            <span>Contact</span>
          </span>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-2 p-4">
          {['Cuts', 'Colour', 'Book'].map((label) => (
            <div key={label} className="flex flex-col justify-end rounded-xl bg-navy p-3 text-sm text-white">
              {label}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col justify-end bg-gradient-to-br from-navy to-black p-6 text-white">
      <p className="text-xs tracking-[0.16em] text-orange uppercase">One page</p>
      <p className="mt-2 text-3xl leading-none font-medium">Services, photos, map, WhatsApp.</p>
      <div className="mt-5 h-9 w-32 rounded-full bg-orange" />
    </div>
  );
}

export function PackageScenes() {
  const [id, setId] = useState<PackageId>('business');
  const reduced = useReducedMotion();
  const current = packages.find((pkg) => pkg.id === id) ?? packages[0]!;

  return (
    <Section id="package-stories" tone="default">
      <p className="text-micro text-gray-500">Packages</p>
      <h2 className="text-h2 mt-3 max-w-3xl text-gray-900">See what each price is for.</h2>
      <p className="text-lead mt-4 max-w-2xl text-gray-700">
        Pick a package. The picture shows the kind of site it is. The rand amount stays hidden until you ask for it.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {packages.map((pkg) => (
          <button
            key={pkg.id}
            type="button"
            onClick={() => setId(pkg.id)}
            className={cn(
              'rounded-full border px-4 py-2 text-sm transition-colors',
              pkg.id === id
                ? 'border-orange bg-orange text-navy'
                : 'border-white/15 text-white/70 hover:text-white',
            )}
          >
            {pkg.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-2">
        <div className="glass relative min-h-[320px] overflow-hidden rounded-[var(--radius-xl)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="absolute inset-0"
              initial={reduced ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <Frame id={current.id} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex flex-col justify-center">
          <h3 className="text-h3 text-gray-900">{current.name}</h3>
          <p className="mt-3 text-gray-700">{notes[current.id]}</p>
          <p className="text-small mt-4 text-gray-500">Ready in {current.deliveryTime}.</p>
          <div className="mt-6">
            <RevealPrice amount={current.price} size="lg" />
          </div>
        </div>
      </div>
    </Section>
  );
}
