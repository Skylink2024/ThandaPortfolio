import {
  CalendarCheck,
  Camera,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  Search,
  ShoppingBag,
  UtensilsCrossed,
} from 'lucide-react';
import type { ServiceIcon } from '@/lib/home-sky';

export const SERVICE_ICONS: Record<ServiceIcon, typeof Camera> = {
  site: MonitorSmartphone,
  menu: UtensilsCrossed,
  map: MapPin,
  chat: MessageCircle,
  booking: CalendarCheck,
  social: Camera,
  shop: ShoppingBag,
  seo: Search,
};

export const STEPS = [
  {
    n: '01',
    title: 'Tell me about your business.',
    text: 'A quick WhatsApp chat or use the builder. Share your logo, photos and what you sell.',
  },
  {
    n: '02',
    title: 'I build your site. No deposit.',
    text: 'You get a working preview link, usually within days.',
  },
  {
    n: '03',
    title: 'You review and ask for changes.',
    text: 'Tell me what to tweak. We polish it together until it feels right.',
  },
  {
    n: '04',
    title: 'You pay only when you approve.',
    text: 'Happy? Pay, and your website goes live on your domain.',
  },
] as const;
