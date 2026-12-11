'use client';

import { useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { Reveal } from '@/components/ui/Reveal';
import { Section } from '@/components/ui/Section';
import { ProjectCard, WorkCard } from '@/components/work/ProjectCard';
import { ProjectFilter } from '@/components/work/ProjectFilter';
import { namedProjects, type Industry } from '@data/projects';
import type { PublicCmsProject } from '@/lib/public-content';

export function WorkPageClient({ cmsProjects = [] }: { cmsProjects?: PublicCmsProject[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeParam = searchParams.get('industry');
  const staticProjects = namedProjects();
  const hasCms = cmsProjects.length > 0;

  const available = useMemo(
    () => Array.from(new Set(staticProjects.map((p) => p.industry))),
    [staticProjects],
  );

  const active: Industry | 'all' =
    activeParam && available.includes(activeParam as Industry)
      ? (activeParam as Industry)
      : 'all';

  const filtered =
    active === 'all' ? staticProjects : staticProjects.filter((p) => p.industry === active);

  function setIndustry(next: Industry | 'all') {
    const params = new URLSearchParams(searchParams.toString());
    if (next === 'all') params.delete('industry');
    else params.set('industry', next);
    const q = params.toString();
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  }

  return (
    <Section tone="default">
      {hasCms ? (
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {cmsProjects.map((p, i) => (
            <Reveal as="li" key={p.id} delay={(i % 2) * 0.08}>
              <WorkCard
                href={p.live_url || '#'}
                external={Boolean(p.live_url)}
                title={p.title}
                meta={p.category || 'Website'}
                description={p.description}
                image={p.image_url}
                priority={i < 2}
              />
            </Reveal>
          ))}
        </ul>
      ) : staticProjects.length === 0 ? (
        <p className="max-w-xl text-gray-700">
          Selected work will be published here. Nothing is shown until it is a real project.
        </p>
      ) : (
        <>
          <div className="mb-12">
            <ProjectFilter available={available} active={active} onChange={setIndustry} />
          </div>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <ProjectCard key={project.slug} project={project} priority={i < 2} />
              ))}
            </AnimatePresence>
          </div>
          {filtered.length === 0 ? (
            <p className="mt-10 text-gray-700">No projects in that industry yet.</p>
          ) : null}
        </>
      )}
    </Section>
  );
}
