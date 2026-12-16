import type { Metadata } from 'next';
import { Clock, Mail, MapPin } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';
import { PageHero } from '@/components/home/iris/PageHero';
import { Glass } from '@/components/home/sky/glass';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { HOURS, HOME, wa } from '@/lib/home-sky';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Brike Web in Cape Town. Tell us about your business. WhatsApp, email, or the form.',
  alternates: { canonical: '/contact' },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ d?: string; design?: string }>;
}) {
  const params = await searchParams;
  const designCode = params.design?.trim() || params.d?.trim() || undefined;

  return (
    <article className="text-white">
      <PageHero
        kicker="Contact"
        title="Let’s put your business online."
        accent="online"
        primaryHref="/build"
        primaryLabel="Design my website"
      >
        Tell me about your business on WhatsApp. I’ll recommend the right package and send a clear quote.
      </PageHero>

      <section className="px-5 pb-16 md:px-10 md:pb-24">
        <div className="mx-auto grid max-w-[1100px] gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Glass tilt={3} className="glass-studio rounded-[28px] p-6">
            <span className="grid size-10 place-items-center rounded-2xl border border-white/15 bg-white/5 text-white">
              <WhatsAppIcon className="size-5" />
            </span>
            <p className="mt-5 text-[12px] tracking-[0.14em] text-white/45 uppercase">WhatsApp</p>
            <a
              href={wa()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block text-[17px] font-semibold tracking-[-0.02em] text-white hover:text-[#b6abff]"
            >
              {HOME.whatsappDisplay}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Glass>
          <Glass tilt={3} className="glass-studio rounded-[28px] p-6">
            <span className="grid size-10 place-items-center rounded-2xl border border-white/15 bg-white/5 text-white">
              <Mail className="size-5" aria-hidden strokeWidth={1.8} />
            </span>
            <p className="mt-5 text-[12px] tracking-[0.14em] text-white/45 uppercase">Email</p>
            <a href={`mailto:${HOME.email}`} className="mt-2 block text-[16px] font-medium text-white hover:text-[#b6abff]">
              {HOME.email}
            </a>
          </Glass>
          <Glass tilt={3} className="glass-studio rounded-[28px] p-6">
            <span className="grid size-10 place-items-center rounded-2xl border border-white/15 bg-white/5 text-white">
              <MapPin className="size-5" aria-hidden strokeWidth={1.8} />
            </span>
            <p className="mt-5 text-[12px] tracking-[0.14em] text-white/45 uppercase">Studio</p>
            <p className="mt-2 text-[16px] font-medium text-white">{HOME.location}</p>
          </Glass>
          <Glass tilt={3} className="glass-studio rounded-[28px] p-6">
            <span className="grid size-10 place-items-center rounded-2xl border border-white/15 bg-white/5 text-white">
              <Clock className="size-5" aria-hidden strokeWidth={1.8} />
            </span>
            <p className="mt-5 text-[12px] tracking-[0.14em] text-white/45 uppercase">Hours (SAST)</p>
            <dl className="mt-2 space-y-1">
              {HOURS.map((row) => (
                <div key={row.day} className="flex justify-between gap-2 text-[13px]">
                  <dt className="text-white/60">{row.day}</dt>
                  <dd className="font-medium text-white tabular-nums">{row.time}</dd>
                </div>
              ))}
            </dl>
          </Glass>
        </div>
      </section>

      <section aria-labelledby="message-title" className="px-5 pb-28 md:px-10 md:pb-36">
        <div className="mx-auto max-w-[760px]">
          <h2 id="message-title" className="text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.04em] text-white">
            Or send a message
          </h2>
          <Glass tilt={3} className="glass-studio mt-6 rounded-[28px] p-3 md:p-5">
            <ContactForm designCode={designCode} />
          </Glass>
        </div>
      </section>
    </article>
  );
}
