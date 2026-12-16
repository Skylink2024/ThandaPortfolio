'use client';

import Image from 'next/image';
import Link from 'next/link';
import { namedProjects } from '@data/projects';
import type { PublicCmsProject } from '@/lib/public-content';
import { Rise } from './fx';
import { PageHero } from './PageHero';
import { wa } from '@/lib/home-sky';

export function WorkView({ cmsProjects = [] }: { cmsProjects?: PublicCmsProject[] }) {
  const staticList = namedProjects().filter((p) => p.featured);
  const hasCms = cmsProjects.length > 0;

  return (
    <div>
      <PageHero kicker="Work" title="Selected work." accent="work" primaryHref="/contact" primaryLabel="Start a project">
        Real projects when photography and the case study are ready. Until then, the ones we can show live here.
      </PageHero>

      <div className="mx-auto max-w-[1240px] px-5 pb-28 md:px-10">
        {hasCms ? (
          <ul className="grid gap-8 md:grid-cols-2">
            {cmsProjects.map((p, i) => (
              <li key={p.id}>
                <Rise delay={(i % 2) * 0.06}>
                  <a
                    href={p.live_url || '/work'}
                    target={p.live_url ? '_blank' : undefined}
                    rel={p.live_url ? 'noopener noreferrer' : undefined}
                    className="group block"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-white/5">
                      {p.image_url ? (
                        <Image
                          src={p.image_url}
                          alt={`${p.title} website`}
                          fill
                          sizes="(min-width: 768px) 50vw, 100vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                          unoptimized={p.image_url.startsWith('http')}
                        />
                      ) : null}
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-white">{p.title}</h2>
                        <p className="mt-1 line-clamp-2 text-[14px] text-white/55">{p.description}</p>
                      </div>
                      <span className="shrink-0 text-[11px] tracking-[0.12em] text-white/35 uppercase">
                        {p.category || 'Website'}
                      </span>
                    </div>
                  </a>
                </Rise>
              </li>
            ))}
          </ul>
        ) : staticList.length ? (
          <ul className="grid gap-8 md:grid-cols-2">
            {staticList.map((p, i) => (
              <li key={p.slug}>
                <Rise delay={(i % 2) * 0.06}>
                  <a
                    href={p.liveUrl || `/work/${p.slug}`}
                    target={p.liveUrl ? '_blank' : undefined}
                    rel={p.liveUrl ? 'noopener noreferrer' : undefined}
                    className="group block"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-white/5">
                      <Image
                        src={p.cover}
                        alt={`${p.name} website`}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-white">{p.name}</h2>
                        <p className="mt-1 line-clamp-2 text-[14px] text-white/55">{p.summary}</p>
                      </div>
                      <span className="shrink-0 text-[11px] tracking-[0.12em] text-white/35 uppercase">
                        {p.category || 'Website'}
                      </span>
                    </div>
                  </a>
                </Rise>
              </li>
            ))}
          </ul>
        ) : (
          <p className="max-w-[42ch] text-[16px] text-white/60">
            Selected work will appear here as projects are ready to show.
          </p>
        )}

        <div className="mt-20 flex flex-wrap gap-3">
          <Link href="/packages" className="pill pill-light">
            See plans
          </Link>
          <a href={wa()} target="_blank" rel="noopener noreferrer" className="pill pill-volt">
            WhatsApp me
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
