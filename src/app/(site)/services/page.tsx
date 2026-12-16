import type { Metadata } from 'next';
import { ServicesView } from '@/components/home/iris/ServicesView';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Business websites, menus, maps, WhatsApp, booking links and social media. Brike Web, Cape Town.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  return <ServicesView />;
}
