import { CalendarCheck, Camera, MapPin, MessageCircle, MonitorSmartphone, UtensilsCrossed } from 'lucide-react';
import type { ServiceIcon } from '@/lib/home-sky';

export const SERVICE_ICONS: Record<ServiceIcon, typeof Camera> = {
  site: MonitorSmartphone,
  menu: UtensilsCrossed,
  map: MapPin,
  chat: MessageCircle,
  booking: CalendarCheck,
  social: Camera,
};

export const EXAMPLES = [
  { name: 'Harbour Table', kind: 'Restaurant', img: '/examples/restaurant.jpg' },
  { name: 'Atlantic Fade', kind: 'Barber', img: '/examples/barber.jpg' },
  { name: 'Maison Lumen', kind: 'Salon', img: '/examples/salon.jpg' },
  { name: 'Market & Co', kind: 'Shop', img: '/examples/shop.jpg' },
  { name: 'Cape Drift', kind: 'Coastal tours', img: '/examples/coast.jpg' },
] as const;

export const STEPS = [
  { n: '01', title: 'Talk', text: 'Tell us about the business on WhatsApp. What you sell, who you serve, and what you need.' },
  { n: '02', title: 'Design', text: 'You see the site before you pay anything. Ask for changes until it feels right.' },
  { n: '03', title: 'Build', text: 'Fast, clean and made for the phone first, with WhatsApp, maps and hours in place.' },
  { n: '04', title: 'Launch', text: 'You pay once you love it, and it goes live on your own domain.' },
] as const;
