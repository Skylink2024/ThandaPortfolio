import type { Metadata } from 'next';
import { SkyServices } from '@/components/home/sky/services';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Business websites, menus, maps, WhatsApp, booking links and social media. Brike Web, Cape Town.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return (
    <SkyServices className="py-10 md:py-14" />
  );
}
