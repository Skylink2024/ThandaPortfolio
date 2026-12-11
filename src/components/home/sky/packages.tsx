import { Check } from 'lucide-react';
import { packages } from '@data/pricing';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { cn } from '@/lib/cn';
import { formatZAR } from '@/lib/format';
import { wa } from '@/lib/home-sky';
import { Glass } from './glass';
import { Reveal, SectionHead } from './reveal';

export function Packages({ className }: { className?: string }) {
  return (
    <section id="packages" aria-labelledby="packages-title" className={cn('relative scroll-mt-28 px-5 py-28 md:px-8 md:py-40', className)}>
      <div className="mx-auto max-w-[1240px]">
        <SectionHead
          id="packages-title"
          eyebrow="Packages"
          title="Five ways to start."
          intro="Starter, Business, Get Found on Google, Edit It Yourself and Online Shop. You see the site before you pay."
        />
        <div className="mt-16 grid items-stretch gap-6 md:grid-cols-2 lg:mt-24 xl:grid-cols-3">
          {packages.map((pack, index) => (
            <Reveal key={pack.id} delay={(index % 3) * 0.06} className={index >= 3 ? 'xl:col-span-1' : undefined}>
              <Glass className="flex h-full flex-col rounded-[28px] p-8">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[28px] font-semibold tracking-[-0.04em] text-ink">{pack.name}</h3>
                  {pack.popular ? (
                    <span className="rounded-full bg-[#102033] px-3 py-1 text-[12px] font-semibold text-white">Most popular</span>
                  ) : null}
                </div>
                <p className="mt-2 text-[16px] text-ink-2">{pack.tagline}</p>
                <p className="mt-6 text-[32px] font-semibold tracking-[-0.04em] text-ink">
                  {formatZAR(pack.price)}
                  <span className="ml-2 text-[14px] font-medium tracking-normal text-ink-3">once-off</span>
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{pack.whoFor}</p>
                <div className="my-6 h-px bg-[#102033]/10" />
                <ul className="space-y-3">
                  {pack.included.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15.5px] text-ink/90">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white text-[#102033] shadow-[inset_0_1px_0_#fff]">
                        <Check className="size-3" strokeWidth={3} aria-hidden />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-[14px] font-medium text-ink-3">Delivery: {pack.deliveryTime}</p>
                <a
                  href={wa(`Hi Thanda, I'd like a quote for the ${pack.name} package.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass mt-8 w-full bg-[#102033] text-white"
                >
                  <WhatsAppIcon className="size-[18px]" />
                  Request a quote
                  <span className="sr-only">for {pack.name} on WhatsApp (opens in a new tab)</span>
                </a>
              </Glass>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
