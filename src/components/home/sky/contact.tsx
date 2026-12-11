import { Clock, Mail, MapPin } from 'lucide-react';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { cn } from '@/lib/cn';
import { HOURS, HOME, wa } from '@/lib/home-sky';
import { Glass } from './glass';
import { Reveal } from './reveal';

export function ContactBand({ className }: { className?: string }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className={cn('relative scroll-mt-28 px-5 py-28 md:px-8 md:py-40', className)}>
      <div className="mx-auto grid max-w-[1240px] items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="eyebrow">Start your project</p>
            <h2 id="contact-title" className="mt-3 text-[clamp(40px,5.6vw,78px)] leading-[1] font-semibold tracking-[-0.05em] text-ink">
              Let&apos;s put your
              <br />
              business online.
            </h2>
            <p className="mt-5 max-w-[38ch] text-[18px] leading-relaxed text-ink-2">
              Tell us about your business on WhatsApp. We&apos;ll recommend the right package and send you a quote.
            </p>
            <a
              href={wa()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass mt-8 min-h-[58px] bg-white px-7 text-[17px] text-[#12141a]"
            >
              <WhatsAppIcon className="size-5" />
              Chat on WhatsApp
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Reveal>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <Reveal delay={0.1}>
            <Glass tilt={4} className="glass-strong rounded-[32px] p-7 md:p-8">
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/70 text-ink shadow-[inset_0_1px_0_#fff]">
                    <WhatsAppIcon className="size-5" />
                  </span>
                  <div>
                    <p className="text-[13px] text-ink-3">WhatsApp</p>
                    <a href={wa()} target="_blank" rel="noopener noreferrer" className="text-[19px] font-semibold tracking-[-0.02em] text-ink hover:text-azure">
                      {HOME.whatsappDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/70 text-ink shadow-[inset_0_1px_0_#fff]">
                    <Mail className="size-5" aria-hidden strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[13px] text-ink-3">Email</p>
                    <a href={`mailto:${HOME.email}`} className="text-[17px] font-medium text-ink hover:text-azure">
                      {HOME.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/70 text-ink shadow-[inset_0_1px_0_#fff]">
                    <MapPin className="size-5" aria-hidden strokeWidth={1.8} />
                  </span>
                  <div>
                    <p className="text-[13px] text-ink-3">Studio</p>
                    <p className="text-[17px] font-medium text-ink">{HOME.location}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/70 text-ink shadow-[inset_0_1px_0_#fff]">
                    <Clock className="size-5" aria-hidden strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] text-ink-3">Hours (SAST)</p>
                    <dl className="mt-1 space-y-1">
                      {HOURS.map((row) => (
                        <div key={row.day} className="flex justify-between gap-3 text-[14px] sm:text-[15.5px]">
                          <dt className="text-ink/80">{row.day}</dt>
                          <dd className="font-medium text-ink tabular-nums">{row.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </li>
              </ul>
            </Glass>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
