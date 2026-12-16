import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { site } from '@data/site';
import { whatsappLink } from '@/lib/whatsapp';

export function FinalCta() {
  const waHref = whatsappLink(
    site.whatsappNumber,
    "Hi Thanda, I found Brike Web and I'd like a website.",
  );

  return (
    <section id="final-cta" className="text-[#1a1a1a]">
      <div className="container-brike py-16 md:py-24">
        <Reveal>
          <p className="text-micro text-[#1a1a1a]/45">Start a project</p>
          <h2 className="mt-6 max-w-[12ch] text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.92] font-medium tracking-[-0.05em]">
            See it before you pay.
          </h2>
          <p className="text-lead mt-6 max-w-md text-[#1a1a1a]/70">
            Design it now, or send a message. I usually reply the same day.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Button
              href={waHref}
              size="lg"
              icon={<WhatsAppIcon className="size-5" />}
              className="w-full sm:w-auto"
            >
              WhatsApp me
            </Button>
            <a
              href="/build"
              className="text-small inline-flex h-12 items-center justify-center px-2 text-[#1a1a1a]/80 underline decoration-black/30 underline-offset-4 transition-colors hover:text-[#1a1a1a] sm:h-14"
            >
              Design my website
            </a>
          </div>
          <p className="text-small mt-8 text-[#1a1a1a]/55">
            Or email{' '}
            <a href={`mailto:${site.email}`} className="link-draw text-[#1a1a1a]">
              {site.email}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
