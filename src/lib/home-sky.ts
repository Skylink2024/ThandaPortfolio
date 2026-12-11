/**
 * Copy for the sky homepage, below the existing hero.
 * Contact facts come from data/site.ts. Hours are the studio's stated SAST hours.
 * No client work, stats, testimonials or prices.
 * Package contents are a proposal (PLACEHOLDER) until Brike confirms them.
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
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export type ServiceIcon = 'site' | 'menu' | 'map' | 'chat' | 'booking' | 'social';

export type Service = {
  id: string;
  title: string;
  text: string;
  includes: string[];
  icon: ServiceIcon;
};

export const SERVICES: Service[] = [
  {
    id: 'websites',
    title: 'Business websites',
    text: 'A clean, fast website that presents your business properly on every screen, starting with the phone.',
    includes: ['Custom design', 'Mobile-first', 'Your domain'],
    icon: 'site',
  },
  {
    id: 'menus',
    title: 'Menus & opening hours',
    text: 'Menus, services and price lists laid out clearly, with hours customers can find in seconds.',
    includes: ['Menus', 'Services', 'Hours'],
    icon: 'menu',
  },
  {
    id: 'maps',
    title: 'Maps & directions',
    text: 'An embedded Google Map and one-tap directions, so new customers arrive without needing to call.',
    includes: ['Google Maps', 'Directions'],
    icon: 'map',
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp & contact',
    text: 'WhatsApp, call and email buttons placed exactly where customers decide to get in touch.',
    includes: ['WhatsApp', 'Click-to-call', 'Email'],
    icon: 'chat',
  },
  {
    id: 'booking',
    title: 'Booking links',
    text: 'Connect your booking tool so clients can reserve a table, a cut or an appointment from your site.',
    includes: ['Appointments', 'Reservations'],
    icon: 'booking',
  },
  {
    id: 'social',
    title: 'Social media',
    text: 'Profiles and posts that match your website, so your business looks the same wherever people find it.',
    includes: ['Profile setup', 'Post design'],
    icon: 'social',
  },
];

/** PLACEHOLDER: contents are a proposed split. No prices. "Most complete" is a label, not a claim. */
export const PACKAGES = [
  { id: 'essential', name: 'Essential', blurb: 'A professional one-page website.', featured: false },
  { id: 'business', name: 'Business', blurb: 'A complete multi-page website.', featured: true },
  { id: 'social', name: 'Social', blurb: 'Social media to match your site.', featured: false },
] as const;

export const FEATURES: { label: string; in: [boolean, boolean, boolean] }[] = [
  { label: 'Mobile-first design', in: [true, true, false] },
  { label: 'Menu, services & opening hours', in: [true, true, false] },
  { label: 'Google Maps & directions', in: [true, true, false] },
  { label: 'WhatsApp, call & email buttons', in: [true, true, false] },
  { label: 'Multiple pages', in: [false, true, false] },
  { label: 'Booking links', in: [false, true, false] },
  { label: 'Google Business setup', in: [false, true, false] },
  { label: 'Social profile setup & post design', in: [false, false, true] },
];
