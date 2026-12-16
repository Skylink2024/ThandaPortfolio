import type { Metadata } from 'next';
import { StudioHome } from '@/components/home/StudioHome';

const title = 'Websites for Small Businesses in Cape Town, Pay When You Love It';
const description =
  'Modern websites for Cape Town small businesses, designed and built in days, not months. No deposit. You pay only when you love it. From R2,500.';

export const metadata: Metadata = {
  title: { absolute: `Brike Web | ${title}` },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title: `Brike Web | ${title}`,
    description,
    images: [{ url: '/og-image.png', alt: 'Brike Web — websites for Cape Town small businesses.' }],
  },
};

export default function HomePage() {
  return <StudioHome />;
}
