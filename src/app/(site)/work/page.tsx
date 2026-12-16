import type { Metadata } from 'next';
import { WorkView } from '@/components/home/iris/WorkView';
import { getPublicCmsProjects } from '@/lib/public-content';

export const metadata: Metadata = {
  title: 'Selected work',
  description:
    'Selected work from Brike Web. Projects are published as the photography and the case study are ready.',
  alternates: { canonical: '/work' },
};

export default async function WorkPage() {
  const cmsProjects = await getPublicCmsProjects();
  return <WorkView cmsProjects={cmsProjects} />;
}
