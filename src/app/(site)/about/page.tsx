import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { PageHero } from '@/components/home/iris/PageHero';
import { getPublicAbout, portraitSrc, socialsFromAbout } from '@/lib/public-content';

export const metadata: Metadata = {
  title: 'About',
  description: 'Meet Thanda Manuel, the web developer behind Brike Web in Cape Town.',
  alternates: { canonical: '/about' },
};

const beliefs = [
  { title: 'Keep my word.', body: "If I say it's done Friday, it's done Friday." },
  { title: 'Results over fluff.', body: 'Every website must bring you customers, not just look nice.' },
  { title: 'You come first.', body: 'You see your site before you pay. Always.' },
] as const;

export default async function AboutPage() {
  const about = await getPublicAbout();
  const socials = socialsFromAbout(about);
  const photoSrc = portraitSrc(about);
  const remote = photoSrc.startsWith('http');
  const bio = about.bio?.trim() || '';
  const name = about.name?.trim() || 'Thanda Manuel';

  return (
    <article className="text-white">
      <PageHero
        tone="about"
        kicker="About"
        title={`Meet ${name}.`}
        accent={name.split(' ')[0]}
        primaryHref="/contact"
        primaryLabel="Start a project"
      >
        {about.headline?.trim() || 'Cape Town web developer. Websites first. You pay when you love it.'}
      </PageHero>

      <div className="mx-auto grid max-w-[1240px] items-start gap-12 px-5 pb-20 md:px-10 md:pb-28 lg:grid-cols-12 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
          <Image
            src={photoSrc}
            alt={name}
            width={900}
            height={1120}
            className="size-full object-cover"
            priority
            unoptimized={remote}
          />
        </div>
        <div className="lg:col-span-7 lg:pt-6">
          <p className="max-w-[52ch] text-[17px] leading-relaxed whitespace-pre-wrap text-white/70">{bio}</p>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="text-link-neon">
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="mx-auto max-w-[1240px] px-5 pb-24 md:px-10 md:pb-32">
        <p className="sec-kicker">Principles</p>
        <ul className="mt-8 border-t border-white/10">
          {beliefs.map((belief, i) => (
            <li
              key={belief.title}
              className="grid gap-3 border-b border-white/10 py-8 md:grid-cols-[4rem_1fr_1.2fr] md:items-baseline md:gap-10"
            >
              <span className="font-mono text-[12px] tracking-[0.16em] text-[#b6abff]/80">0{i + 1}</span>
              <h2 className="text-[clamp(1.4rem,2.5vw,1.85rem)] font-semibold tracking-[-0.03em] text-white">
                {belief.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-white/60 md:text-[16px]">{belief.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="mx-auto max-w-[1240px] px-5 pb-28 md:px-10">
        <Link href="/contact" className="text-link-neon text-[16px]">
          Start a project →
        </Link>
      </p>
    </article>
  );
}
