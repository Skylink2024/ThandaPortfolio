import type { Metadata } from 'next';
import { Suspense } from 'react';
import { FinalCta } from '@/components/home/FinalCta';
import { PageHeader } from '@/components/ui/PageHeader';
import { WorkPageClient } from '@/components/work/WorkPageClient';
import { getPublicCmsProjects } from '@/lib/public-content';

export const metadata: Metadata = {
  title: 'Selected work',
  description:
    'Selected work from Brike Web. Projects are published as the photography and the case study are ready.',
  alternates: { canonical: '/work' },
};

export default async function WorkPage() {
  const cmsProjects = await getPublicCmsProjects();

  return (
    <>
      <PageHeader
        eyebrow="Work"
        title="Selected work"
        subtitle="Projects we can show. Photography and the full case study are added as they are ready."
      />
      <Suspense fallback={<div className="container-brike py-20 text-gray-500">Loading work…</div>}>
        <WorkPageClient cmsProjects={cmsProjects} />
      </Suspense>
      <FinalCta />
    </>
  );
}
