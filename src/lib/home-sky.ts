/**
 * Copy for the sky homepage, below the existing hero.
 * Contact facts come from data/site.ts. Hours are the studio's stated SAST hours.
 * No client work, stats or testimonials.
 * Packages and prices live in data/pricing.ts.
 * Email and social links are from site.ts and should be confirmed still current.
 */

import { site } from '@data/site';

export const HOME = {
  name: site.name,
  url: site.url,
  location: site.location,
  whatsappNumber: site.whatsappNumber,
  whatsappDisplay: site.whatsappDisplay,
  email: site.email,
  socials: site.socials,
} as const;

export function wa(message = "Hi Thanda, I'd like a website for my business.") {
  return `https://wa.me/${HOME.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const HOURS = [
  { day: 'Monday – Friday', time: '08:00 – 17:00' },
  { day: 'Saturday', time: '09:00 – 13:00' },
  { day: 'Sunday', time: 'Closed' },
] as const;

export const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Packages', href: '/packages' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export type ServiceIcon = 'site' | 'menu' | 'map' | 'chat' | 'booking' | 'social' | 'shop' | 'seo';

export type Service = {
  id: string;
  title: string;
  text: string;
  includes: string[];
  icon: ServiceIcon;
  fromPrice?: number;
};

/** Homepage services — matches live brikeweb.co.za. */
export const HOME_SERVICES: Service[] = [
  {
    id: 'websites',
    title: 'Business websites',
    text: 'One-page sites to full websites with services, gallery, Google Maps and a contact form.',
    includes: ['Custom design', 'Mobile-first', 'Contact form'],
    icon: 'site',
    fromPrice: 2500,
  },
  {
    id: 'shops',
    title: 'Online shops',
    text: 'Product pages, PayFast or Yoco payments and an editor so you can update stock yourself.',
    includes: ['Products', 'Payments', 'Editor'],
    icon: 'shop',
    fromPrice: 12900,
  },
  {
    id: 'google',
    title: 'Get found on Google',
    text: 'Google Business Profile, SEO setup and local SEO so nearby customers find you first.',
    includes: ['GBP', 'SEO', 'Local SEO'],
    icon: 'seo',
  },
];

/** Full services list for /services — detail plus live offerings. */
export const SERVICES: Service[] = [
  ...HOME_SERVICES,
  {
    id: 'care',
    title: 'Hosting & care',
    text: 'Hosting, backups, updates and small edits, so your site stays fast and safe.',
    includes: ['Hosting', 'Backups', 'Edits'],
    icon: 'chat',
    fromPrice: 199,
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp & contact',
    text: 'WhatsApp, call and email buttons placed exactly where customers decide to get in touch.',
    includes: ['WhatsApp', 'Click-to-call', 'Email'],
    icon: 'chat',
  },
  {
    id: 'maps',
    title: 'Maps & directions',
    text: 'An embedded Google Map and one-tap directions, so new customers arrive without needing to call.',
    includes: ['Google Maps', 'Directions'],
    icon: 'map',
  },
];

export const HOME_STATS = [
  { label: 'Deposit', value: 'R0' },
  { label: 'Websites from', value: 'R2,500' },
  { label: 'Delivery', value: '3–10 days' },
] as const;
