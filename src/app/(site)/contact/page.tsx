import type { Metadata } from 'next';
import { ContactForm } from '@/components/contact/ContactForm';
import { ContactBand } from '@/components/home/sky/contact';
import { SkyFrame } from '@/components/home/sky/frame';
import { Glass } from '@/components/home/sky/glass';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Brike Web in Cape Town. Tell us about your business. WhatsApp, email, or the form.',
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
    <SkyFrame>
      <ContactBand className="pt-36 pb-10 md:pt-44 md:pb-12" />
      <section aria-labelledby="message-title" className="px-5 pb-28 md:px-8 md:pb-36">
        <div className="mx-auto max-w-[760px]">
          <h2 id="message-title" className="text-[28px] font-semibold tracking-[-0.04em]">
            Or send a message
          </h2>
          <Glass className="mt-6 rounded-[28px] p-3 md:p-5">
            <ContactForm designCode={designCode} />
          </Glass>
        </div>
      </section>
    </SkyFrame>
  );
}
