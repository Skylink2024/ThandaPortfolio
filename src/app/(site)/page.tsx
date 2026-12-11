import type { Metadata } from 'next';
import { StudioHome } from '@/components/home/StudioHome';

const title = 'Digital experiences built to move businesses forward';
const description =
  'We design and develop exceptional websites that bring brands to life, connect with customers and help businesses grow.';

export const metadata: Metadata = {
  title: { absolute: `Brike Web | ${title}` },
  description,
  alternates: { canonical: '/' },
  openGraph: {
    title: `Brike Web | ${title}`,
    description,
    images: [{ url: '/hero-studio.jpg', alt: 'Glass meeting a concrete edge, in black and white.' }],
  },
};

export default function HomePage() {
  return <StudioHome />;
}
