import type { PackageId } from './pricing';

export type Industry =
  | 'salon'
  | 'barber'
  | 'restaurant'
  | 'tourism'
  | 'cleaning'
  | 'construction'
  | 'retail'
  | 'professional'
  | 'other';

export interface Project {
  slug: string;
  name: string;
  industry: Industry;
  liveUrl?: string;
  embeddable: boolean;
  cover: string;
  screenshots: { src: string; alt: string; device: 'desktop' | 'phone' }[];
  scrollPreview?: string;
  year: number;
  featured: boolean;
  placeholder: boolean;
  summary: string;
  problem: string;
  built: string;
  result: string;
  tech: string[];
  packageUsed?: PackageId;
  category?: string;
  testimonialId?: string;
}

/** Live work from brikeweb.co.za — real client projects only. */
export const projects: Project[] = [
  {
    slug: 'vppssa',
    name: 'VPPSSA',
    industry: 'retail',
    liveUrl: 'https://vppssa.co.za/',
    embeddable: false,
    cover: '/work/vppssa/cover-car.jpg',
    screenshots: [],
    year: 2025,
    featured: true,
    placeholder: false,
    summary: 'A platform that helps you find a good car.',
    problem: 'Needed a clear, fast site for browsing and finding vehicles.',
    built: 'Full-stack vehicle platform with search-focused browsing.',
    result: 'Live at vppssa.co.za.',
    tech: ['Next.js', 'TypeScript'],
    category: 'Full-Stack',
  },
  {
    slug: 'chega-qui',
    name: "Chega' Qui",
    industry: 'professional',
    liveUrl: 'https://chegaqui.com',
    embeddable: false,
    cover: '/work/chega-qui/cover.jpg',
    screenshots: [],
    year: 2025,
    featured: true,
    placeholder: false,
    summary:
      'B2B industrial procurement and sourcing platform enabling users to request products for sourcing, import, and delivery — serving mining, oil & gas, and laboratory equipment sectors.',
    problem: 'Industrial buyers needed a clear way to request sourcing and delivery.',
    built: 'Business website and procurement request flows for B2B buyers.',
    result: 'Live at chegaqui.com.',
    tech: ['TypeScript', 'React'],
    packageUsed: 'business',
    category: 'Business',
  },
  {
    slug: 'norte-outsourcing',
    name: 'Norte Outsourcing',
    industry: 'professional',
    liveUrl: 'https://norteoutsourcing.com/',
    embeddable: false,
    cover: '/work/norte-outsourcing/cover.jpg',
    screenshots: [],
    year: 2025,
    featured: true,
    placeholder: false,
    summary: 'A BPO company.',
    problem: 'Needed a professional presence for outsourcing services.',
    built: 'Full-stack company site with clear service positioning.',
    result: 'Live at norteoutsourcing.com.',
    tech: ['JavaScript'],
    category: 'Full-Stack',
  },
  {
    slug: 'fahari-vida',
    name: 'Fahari Vida',
    industry: 'tourism',
    liveUrl: 'https://faharivida.com/en',
    embeddable: false,
    cover: '/work/fahari-vida/cover.jpg',
    screenshots: [],
    year: 2025,
    featured: true,
    placeholder: false,
    summary: 'Tourism company website with packages and itineraries.',
    problem: 'Needed a modern site travellers could trust and book from.',
    built: 'Business website for tours and travel packages.',
    result: 'Live at faharivida.com.',
    tech: ['Next.js', 'Tailwind CSS'],
    packageUsed: 'business',
    category: 'Business',
  },
];

export function isUnresolvedCopy(value: string) {
  return value.includes('[[PLACEHOLDER');
}

/** Named work only. Unnamed slots stay out of the public site. */
export function namedProjects(): Project[] {
  return projects.filter((p) => !isUnresolvedCopy(p.name));
}

export function getVisibleProjects(): Project[] {
  const showPlaceholders =
    process.env.NODE_ENV !== 'production' || process.env.SHOW_PLACEHOLDERS === 'true';
  return projects.filter((p) => showPlaceholders || !p.placeholder);
}
