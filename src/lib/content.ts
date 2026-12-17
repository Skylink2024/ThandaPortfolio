/**
 * All copy for the Brike Web homepage (v11, recreation of the Fraxbit reel layout).
 *
 * Anything marked PLACEHOLDER is NOT a real fact yet. Brike must replace it with real
 * numbers, names and reviews before this goes live (see README "Placeholders").
 */

export const SITE = {
  name: "Brike Web",
  /** Logo wordmark, split so the second part can be styled like "fraxBIT". */
  logo: { a: "brike", b: "WEB" },
  url: "https://brikeweb.co.za",
  city: "Cape Town",
  description:
    "Brike Web is an independent web design and growth studio in Cape Town. Premium websites, web apps and AI-powered systems for ambitious brands and companies.",
  whatsappNumber: "27655299753",
  whatsappDisplay: "+27 65 529 9753",
  email: "brike.webdev@gmail.com",
  hours: [
    { days: "Mon to Fri", time: "08:00 to 17:00" },
    { days: "Saturday", time: "09:00 to 13:00" },
  ],
  hoursNote: "SAST (Cape Town)",
  socials: [
    { label: "Instagram", handle: "@thanda_manuel", href: "https://www.instagram.com/thanda_manuel" },
    { label: "LinkedIn", handle: "in/thanda-manuel", href: "https://www.linkedin.com/in/thanda-manuel" },
  ],
} as const;

export const wa = (text = "Hi Brike, I'd like to talk about a project.") =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const NAV = [
  { label: "Services", href: "/services" },
  { label: "Plans", href: "/packages" },
  { label: "About", href: "/about" },
] as const;

export const MENU = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Plans", href: "/packages" },
  { label: "About", href: "/about" },
  { label: "Portfolio", href: "/#work" },
  { label: "Contact", href: "/#contact" },
] as const;

/** Services page copy — expands the four disciplines. */
export const SERVICES_PAGE = {
  eyebrow: "Services",
  title: ["What we build.", "How we help"],
  sub: "Websites, web apps, growth and AI — built so your brand looks trusted and wins better clients.",
  cta: "See plans",
} as const;

/** Plans page — real once-off package prices. */
export const PLANS_PAGE = {
  eyebrow: "Plans",
  title: ["Simple prices.", "Once-off"],
  sub: "No deposit. You see the design first and pay when you love it.",
  note: "Domain and hosting are extras. WhatsApp us if you want a custom quote.",
} as const;

export const HERO = {
  eyebrow: "Digital design & growth studio",
  words: ["Design.", "Build.", "Grow"],
  sub: "Premium websites, web apps and AI-powered systems for brands and companies that want to look more trusted and win better clients.",
  primary: { label: "Book a consultation" },
  secondary: { label: "View our work", href: "#work" },
  /** PLACEHOLDER numbers: replace "00" with real figures. */
  stats: [
    { label: "Projects delivered", value: "00", suffix: "+" },
    { label: "Industries served", value: "00", suffix: "" },
    { label: "Years in business", value: "0", suffix: "+" },
  ],
  trusted: "Based in Cape Town. Working with brands across South Africa and beyond.",
} as const;

export const DISCIPLINES = {
  eyebrow: "What we do",
  title: ["Four disciplines.", "One studio"],
  aside: "Every project is built around one outcome: a digital presence that pays you back.",
  items: [
    {
      n: "01",
      title: "Web Design",
      sub: "Interfaces & UX",
      tags: ["Website Design", "UI/UX Design", "Landing Pages", "Dashboard & SaaS UI", "Design Systems", "Prototyping", "UX Audits"],
    },
    {
      n: "02",
      title: "Development",
      sub: "Websites, web apps & experiences",
      tags: ["Custom Websites", "Next.js & React", "E-commerce & Shopify", "Web Applications", "Custom Software", "SaaS Platforms", "Mobile Apps", "APIs & Integrations"],
    },
    {
      n: "03",
      title: "Growth",
      sub: "SEO, social media & marketing",
      tags: ["SEO", "AI Search (AEO & GEO)", "Social Media", "Google Ads", "Meta Ads", "Conversion Optimisation", "Email Automation", "Analytics & Tracking"],
    },
    {
      n: "04",
      title: "AI Integration",
      sub: "Intelligent systems & automation",
      tags: ["AI Assistants & Chatbots", "Custom AI Agents", "AI Lead Qualification", "Workflow Automation", "RAG & Knowledge Bases", "LLM Integration", "AI MVP Development"],
    },
  ],
} as const;

/** Sample projects: the images are concept renders made for this mockup, the names are PLACEHOLDERS. */
export const WORK = {
  title: "Selected work",
  aside: "A few concept builds that show the standard. Real case studies coming soon.",
  cta: "Start a project",
  items: [
    { title: "Wellness Clinic Website", kind: "UI/UX Design", sector: "Healthcare", image: "/images/work-clinic.webp", w: 1600, h: 1200, placeholder: true },
    { title: "Vehicle Assistant App", kind: "Product Design", sector: "Automotive", image: "/images/work-vehicle.webp", w: 1600, h: 2133, placeholder: true },
    { title: "Construction Group Website", kind: "Web Development", sector: "Construction", image: "/images/work-construction.webp", w: 1600, h: 2133, placeholder: true },
    { title: "AI Leads Management Dashboard", kind: "Web App", sector: "SaaS", image: "/images/work-dashboard.webp", w: 1600, h: 1200, placeholder: true },
  ],
} as const;

export const CAPABILITIES = {
  eyebrow: "How we work",
  title: "From idea to launch",
  aside: "What we build, how we get there and the tools we trust along the way.",
  cta: "Book a strategy call",
  listEyebrow: "What we build",
  list: [
    "Landing pages",
    "Corporate websites",
    "E-commerce stores",
    "Personal brand sites",
    "Award-level showcases",
    "Web apps & dashboards",
    "SaaS platforms",
    "Mobile apps",
    "AI assistants",
    "Social media systems",
    "Custom platforms",
  ],
} as const;

export const PROCESS = {
  eyebrow: "Our process",
  steps: [
    { n: "01", title: "Strategy", text: "We learn your business, your offer, your ideal client and the goals behind the project." },
    { n: "02", title: "Build", text: "We design and develop a website or product built around performance and clarity." },
    { n: "03", title: "Launch", text: "We go live with the right structure, user journey and tracking foundations in place." },
    { n: "04", title: "Grow", text: "We keep improving results with optimisation, social media, traffic strategy and performance-focused changes." },
  ],
} as const;

export type TechKey =
  | "figma" | "framer" | "nextjs" | "react" | "typescript" | "tailwind" | "gsap" | "three" | "node" | "supabase" | "vercel"
  | "wordpress" | "elementor" | "webflow" | "shopify" | "woocommerce" | "openai" | "claude" | "n8n" | "make"
  | "analytics" | "googleads" | "meta" | "instagram";

export const STACK = {
  eyebrow: "How we build it",
  groups: [
    { label: "Design", items: [["figma", "Figma"], ["framer", "Framer"]] },
    {
      label: "Development",
      items: [["nextjs", "Next.js"], ["react", "React"], ["typescript", "TypeScript"], ["tailwind", "Tailwind CSS"], ["gsap", "GSAP"], ["three", "Three.js"], ["node", "Node.js"], ["supabase", "Supabase"], ["vercel", "Vercel"]],
    },
    { label: "Platforms", items: [["wordpress", "WordPress"], ["elementor", "Elementor"], ["webflow", "Webflow"], ["shopify", "Shopify"], ["woocommerce", "WooCommerce"]] },
    { label: "AI & automation", items: [["openai", "OpenAI"], ["claude", "Claude"], ["n8n", "n8n"], ["make", "Make"]] },
    { label: "Growth", items: [["analytics", "Google Analytics"], ["googleads", "Google Ads"], ["meta", "Meta Ads"], ["instagram", "Instagram"]] },
  ] as { label: string; items: [TechKey, string][] }[],
};

export const WHY = {
  eyebrow: "Why Brike Web",
  title: ["Why brands", "choose us"],
  left: { tag: "Without us", label: "Imperfect creation" },
  right: { tag: "With us", label: "Perfected creation" },
  points: [
    { n: "01", title: "Custom & human-crafted", text: "Custom solutions, never recycled templates." },
    { n: "02", title: "Modern & premium", text: "Clean, timeless design that is built to convert." },
    { n: "03", title: "Built to grow", text: "Made for business growth, not just aesthetics." },
    { n: "04", title: "Direct communication", text: "You talk to the person who actually does the work." },
  ],
} as const;

/** About page. */
export const ABOUT_PAGE = {
  eyebrow: "About",
  title: ["Independent studio.", "Cape Town"],
  sub: "Brike Web is a design and growth studio for ambitious brands and companies. Direct communication. Custom work. Built to grow.",
  points: [
    { n: "01", title: "Custom & human-crafted", text: "Custom solutions, never recycled templates." },
    { n: "02", title: "Modern & premium", text: "Clean, timeless design that is built to convert." },
    { n: "03", title: "Built to grow", text: "Made for business growth, not just aesthetics." },
    { n: "04", title: "Direct communication", text: "You talk to the person who actually does the work." },
  ],
} as const;

export const WALL = {
  eyebrow: "The work",
  /** Mirrors "240+ projects. One standard." without inventing a count. Swap in the real number when ready. */
  title: ["Every project.", "One standard"],
  text: "Websites, web apps and dashboards for ambitious brands. Every single one designed from scratch, never from a template.",
  cta: "View all work",
  columns: [
    ["/images/wall-shapes.webp", "/images/wall-saas.webp", "/images/wall-auto.webp", "/images/work-clinic.webp"],
    ["/images/wall-lodge.webp", "/images/wall-skincare.webp", "/images/work-dashboard.webp", "/images/wall-property.webp"],
    ["/images/wall-smarthome.webp", "/images/wall-fashion.webp", "/images/wall-saas.webp", "/images/wall-lodge.webp"],
  ],
} as const;

/** PLACEHOLDER testimonials: replace every entry with a real, approved client review. */
export const TESTIMONIALS = {
  eyebrow: "Client stories",
  title: "Don't take our word for it",
  badge: { top: "Google", bottom: "Reviews", note: "PLACEHOLDER badge" },
  items: [
    { name: "Client Name (placeholder)", source: "Google review", quote: "Placeholder review. From the very first call, Brike understood what we needed and turned our ideas into a website that finally looks like the company we are." },
    { name: "Client Name (placeholder)", source: "Google review", quote: "Placeholder review. Fast, clear and honest the whole way through. The new site loads in a blink and our enquiries went up." },
    { name: "Client Name (placeholder)", source: "Google review", quote: "Placeholder review. We got a premium web app, not a template. Every detail was thought through and the launch was smooth." },
    { name: "Client Name (placeholder)", source: "Google review", quote: "Placeholder review. Brike handled our website and social media together, so everything finally feels like one brand." },
  ],
} as const;

export const FOOTER = {
  eyebrow: "Start a project",
  title: ["Let's build", "what's next"],
  text: "Tell us about your brand, your goals and your timeline. You will hear back within one business day.",
  services: ["Websites", "Web apps & experiences", "Social media", "Growth & SEO", "AI integration"],
  legal: "Brike Web. Independent studio, Cape Town, South Africa.",
} as const;
