'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { getPackage } from '@/lib/pricing';
import { formatZAR } from '@/lib/format';
import { whatsappLink } from '@/lib/whatsapp';
import { site } from '@data/site';

const facts = [
  { label: 'Deposit', value: 'R0' },
  { label: 'From', value: formatZAR(getPackage('starter').price) },
  { label: 'Delivery', value: '3–10 days' },
];

export function Hero() {
  const waHref = whatsappLink(
    site.whatsappNumber,
    "Hi Thanda, I found Brike Web and I'd like a website.",
  );

  return (
    <section
      id="hero"
      className="bg-navy-900 relative -mt-[72px] flex min-h-[100svh] flex-col justify-end text-white"
    >
      <div className="container-brike flex flex-1 flex-col justify-end pt-32 pb-10 md:pt-36 md:pb-14">
        <p className="text-micro text-white/50">Cape Town</p>

        <h1 className="mt-6 max-w-[11ch] text-[clamp(3.15rem,8.6vw,7.4rem)] leading-[0.9] font-medium tracking-[-0.055em] text-white">
          Your website first.
        </h1>
        <p className="mt-4 max-w-[12em] text-[clamp(1.7rem,3.2vw,2.65rem)] leading-[1.08] font-medium tracking-[-0.04em] text-balance text-white/75">
          You pay when you <span className="accent-word on-dark">love</span> it.
        </p>

        <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 md:mt-16 md:grid-cols-12 md:items-end">
          <p className="text-lead max-w-md text-white/70 md:col-span-6">
            Modern websites for Cape Town small businesses. Designed and built in days. No deposit,
            no risk.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center md:col-span-6 md:justify-end">
            <Button
              href="/build"
              size="lg"
              icon={<ArrowRight className="size-4" />}
              iconPosition="right"
              className="w-full sm:w-auto"
            >
              Design my website
            </Button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-small inline-flex h-12 items-center justify-center px-2 text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white sm:h-14"
            >
              WhatsApp me
            </a>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-white/15 pt-6 md:mt-14">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-micro text-white/45">{fact.label}</dt>
              <dd className="mt-2 text-lg font-medium tracking-[-0.03em] text-white md:text-2xl">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
