import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CaseStudy } from '@/components/work/CaseStudy';
import { isUnresolvedCopy, namedProjects, projects } from '@data/projects';

export function generateStaticParams() {
  return namedProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project || isUnresolvedCopy(project.name)) return { title: 'Project' };
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
  };
}

export default async function WorkSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = namedProjects().find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return <CaseStudy project={project} />;
}
