import type { Metadata } from 'next';
import { SkyFrame } from '@/components/home/sky/frame';
import { SkyServices } from '@/components/home/sky/services';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Websites, WhatsApp and contact buttons, and social media for small businesses. Brike Web, Cape Town.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <SkyFrame>
      <SkyServices className="pt-36 md:pt-44" />
    </SkyFrame>
  );
}
