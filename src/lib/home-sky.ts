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
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Packages', href: '#packages' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
] as const;

export const MARQUEE = [
  'Restaurants',
  'Mobile-first design',
  'Cafés',
  'WhatsApp buttons',
  'Salons',
  'Google Maps',
  'Barbers',
  'Menus & opening hours',
  'Retail',
  'Booking links',
  'Studios & clinics',
  'Social media',
];

export const STATEMENT =
  'Your menu, your hours, your location and a way to reach you. Everything your customers look for, in one clear, beautiful place.';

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

export const WHY = [
  {
    title: 'Mobile-first, always',
    text: "Designed for the phone in your customer's hand first, then refined for tablet and desktop.",
  },
  {
    title: 'Built to bring enquiries',
    text: 'WhatsApp, call and booking buttons placed where people are ready to act, not hidden in a footer.',
  },
  {
    title: 'Affordable and clear',
    text: 'Straightforward packages sized for small-business budgets, with a clear scope for every project.',
  },
  {
    title: 'Local and reachable',
    text: 'A Cape Town studio you can message on WhatsApp during business hours, before and after launch.',
  },
];

export const PROCESS = [
  {
    n: '01',
    title: 'Discover',
    text: 'A WhatsApp conversation about your business, your customers and what the site must do.',
  },
  {
    n: '02',
    title: 'Design',
    text: 'A clear, professional design for your brand, reviewed with you on a phone first.',
  },
  {
    n: '03',
    title: 'Build',
    text: 'We build it mobile-first with your menu or services, hours, map, buttons and booking links.',
  },
  {
    n: '04',
    title: 'Launch & support',
    text: 'Your website goes live and we stay available for updates and social media.',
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

export const FAQ = [
  {
    q: 'What kind of businesses do you work with?',
    a: 'Small businesses in Cape Town and across South Africa, such as restaurants, cafés, salons, barbers, shops, studios and clinics.',
  },
  {
    q: 'What does a website include?',
    a: 'Mobile-friendly pages with your menu or services, opening hours, a Google map, WhatsApp, call and email buttons, and booking links where you need them.',
  },
  {
    q: 'Will my website work on phones?',
    a: 'Yes. Every site is designed mobile-first, because that is where most customers will find you.',
  },
  {
    q: 'Do you also handle social media?',
    a: 'Yes. We can set up your profiles and design posts so they match your new website.',
  },
  {
    q: 'How much does it cost?',
    a: 'Our packages are affordable and quoted per project, based on what your business needs. Send us a WhatsApp message for a quote.',
  },
  {
    q: 'How do I get started?',
    a: 'Message +27 65 529 9753 on WhatsApp. We reply Monday to Friday 08:00–17:00 and Saturday 09:00–13:00 (SAST).',
  },
];
