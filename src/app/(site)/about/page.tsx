import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Glass } from '@/components/home/sky/glass';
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
      <PageHero kicker="About" title={`Meet ${name}.`} accent={name.split(' ')[0]} primaryHref="/contact" primaryLabel="Start a project">
        {about.headline?.trim() || 'Cape Town web developer. Websites first. You pay when you love it.'}
      </PageHero>

      <div className="mx-auto grid max-w-[1240px] items-center gap-10 px-5 pb-16 md:px-10 md:pb-24 lg:grid-cols-12 lg:gap-16">
        <Glass tilt={4} className="glass-studio overflow-hidden rounded-[32px] lg:col-span-5">
          <Image
            src={photoSrc}
            alt={name}
            width={900}
            height={1120}
            className="aspect-[4/5] w-full object-cover"
            priority
            unoptimized={remote}
          />
        </Glass>
        <div className="lg:col-span-7">
          <p className="max-w-[58ch] text-[17px] leading-relaxed whitespace-pre-wrap text-white/75">{bio}</p>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[15px]">
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-white">
                  {social.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ul className="mx-auto grid max-w-[1240px] gap-4 px-5 pb-24 md:grid-cols-3 md:px-10 md:pb-32">
        {beliefs.map((belief) => (
          <li key={belief.title}>
            <Glass tilt={3} className="glass-studio h-full rounded-[28px] p-7">
              <h2 className="text-[20px] font-semibold tracking-[-0.03em] text-white">{belief.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-white/65">{belief.body}</p>
            </Glass>
          </li>
        ))}
      </ul>

      <p className="mx-auto max-w-[1240px] px-5 pb-28 md:px-10">
        <Link href="/contact" className="text-[16px] text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white">
          Start a project
        </Link>
      </p>
    </article>
  );
}
