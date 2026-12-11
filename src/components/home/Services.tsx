'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/cn';

const services = [
  {
    id: 'sites',
    title: 'Business websites',
    body: 'A clear site with your services, photos, a map and a way to message you. One page, or a full site when you need more room.',
    href: '/pricing#packages-section',
  },
  {
    id: 'shops',
    title: 'Online shops',
    body: 'Products, a cart and PayFast or Yoco. You can change prices and stock yourself after it goes live.',
    href: '/pricing#packages-section',
  },
  {
    id: 'google',
    title: 'Get found on Google',
    body: 'Your Google listing, the words people search, and the setup that helps nearby customers find you first.',
    href: '/pricing#google',
  },
  {
    id: 'care',
    title: 'Hosting and care',
    body: 'The site stays online, backed up and updated. Small edits are included so you are not stuck after launch.',
    href: '/pricing#care',
  },
] as const;

function Scene({ id }: { id: (typeof services)[number]['id'] }) {
  if (id === 'shops') {
    return (
      <div className="grid h-full grid-cols-2 gap-3 p-5">
        {['Linen shirt', 'Ceramic cup', 'Wool throw', 'Gift set'].map((item) => (
          <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="mb-3 aspect-[4/3] rounded-xl bg-gradient-to-br from-orange/70 to-navy-700" />
            <p className="text-sm text-white">{item}</p>
            <p className="mt-1 text-xs text-white/50">Add to cart</p>
          </div>
        ))}
      </div>
    );
  }

  if (id === 'google') {
    return (
      <div className="flex h-full flex-col justify-center gap-3 p-6">
        <p className="text-xs tracking-wide text-white/40 uppercase">Google</p>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm text-blue">yourbusiness.co.za</p>
          <p className="mt-1 text-lg text-white">Your business · Cape Town</p>
          <p className="mt-2 text-sm text-white/60">Open now · 4.9 · Services, photos, directions and WhatsApp.</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 opacity-60">
          <p className="text-sm text-white/70">Maps pin · Sea Point</p>
        </div>
      </div>
    );
  }

  if (id === 'care') {
    return (
      <div className="flex h-full flex-col justify-center gap-4 p-6">
        {['Hosting online', 'Nightly backup', 'Small edit this week'].map((line, i) => (
          <div key={line} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <span className={cn('size-2.5 rounded-full', i === 0 ? 'bg-orange' : 'bg-white/40')} />
            <p className="text-white">{line}</p>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col p-4">
      <div className="mb-3 flex gap-1.5">
        <span className="size-2 rounded-full bg-white/30" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/10" />
      </div>
      <div className="flex flex-1 flex-col justify-end rounded-2xl bg-gradient-to-br from-navy-700 to-black p-5">
        <p className="text-xs tracking-[0.16em] text-orange uppercase">Cape Town</p>
        <p className="mt-2 text-2xl leading-tight text-white">Your business, clearly.</p>
        <div className="mt-4 h-8 w-28 rounded-full bg-orange" />
      </div>
    </div>
  );
}

export function Services({ index }: { index?: string }) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const current = services[active] ?? services[0];

  return (
    <Section id="services" tone="default">
      <SectionHeading
        index={index}
        eyebrow="Services"
        title="What you get"
        action={
          <Link href="/pricing" className="text-small link-draw font-semibold text-link">
            See pricing
          </Link>
        }
      />

      <div className="grid items-stretch gap-6 lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {services.map((service, i) => {
            const on = i === active;
            return (
              <li key={service.id}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={cn(
                    'w-full border-t border-white/10 py-6 text-left transition-colors',
                    on ? 'text-white' : 'text-white/55 hover:text-white',
                  )}
                >
                  <span className="text-micro text-orange">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mt-2 block text-2xl font-medium tracking-[-0.03em] md:text-3xl">
                    {service.title}
                  </span>
                  {on ? <span className="mt-3 block max-w-xl text-base text-white/70">{service.body}</span> : null}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="glass relative min-h-[320px] overflow-hidden rounded-[var(--radius-xl)] lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              className="absolute inset-0"
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <Scene id={current.id} />
            </motion.div>
          </AnimatePresence>
          <Link
            href={current.href}
            className="absolute right-4 bottom-4 text-sm text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
          >
            Learn more
          </Link>
        </div>
      </div>
    </Section>
  );
}
