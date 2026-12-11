import { Check } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { cn } from '@/lib/cn';
import { FEATURES, PACKAGES, wa } from '@/lib/home-sky';
import { Glass } from './glass';
import { Reveal, SectionHead } from './reveal';

export function Packages({ className }: { className?: string }) {
  return (
    <section id="packages" aria-labelledby="packages-title" className={cn('relative scroll-mt-28 px-5 py-28 md:px-8 md:py-40', className)}>
      <div className="mx-auto max-w-[1240px]">
        <SectionHead
          id="packages-title"
          eyebrow="Packages"
          title="Pick a starting point."
          intro="Every project is quoted for your business, based on what you need. Message us for a quote."
          center
        />
        <div className="mt-16 grid items-stretch gap-6 lg:mt-24 lg:grid-cols-3">
          {PACKAGES.map((pack, column) => (
            <Reveal key={pack.id} delay={column * 0.08}>
              <Glass className={`flex h-full flex-col rounded-[28px] p-8 ${pack.featured ? 'glass-strong' : ''}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[28px] font-semibold tracking-[-0.04em] text-ink">{pack.name}</h3>
                  {pack.featured ? (
                    <span className="rounded-full bg-azure px-3 py-1 text-[12px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.4)]">
                      Most complete
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-[16px] text-ink-2">{pack.blurb}</p>
                <p className="mt-6 text-[15px] font-semibold text-ink">Quoted per project</p>
                <div className="my-6 h-px bg-gradient-to-r from-white/0 via-white to-white/0" />
                <ul className="space-y-3">
                  {FEATURES.filter((feature) => feature.in[column as 0 | 1 | 2]).map((feature) => (
                    <li key={feature.label} className="flex items-start gap-3 text-[15.5px] text-ink/90">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/70 text-azure shadow-[inset_0_1px_0_#fff]">
                        <Check className="size-3" strokeWidth={3} aria-hidden />
                      </span>
                      {feature.label}
                    </li>
                  ))}
                </ul>
                <a
                  href={wa(`Hi Thanda, I'd like a quote for the ${pack.name} package.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn-glass mt-8 w-full ${pack.featured ? 'bg-ink text-white' : 'bg-white/60 text-ink shadow-[inset_0_1px_0_#fff]'}`}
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
