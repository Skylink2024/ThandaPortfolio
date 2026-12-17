/**
 * Shared services + plans catalogue.
 * Prices are starting points that mount up as clients add scope.
 */

export type OfferingId = "websites" | "webapps" | "social" | "growth" | "ai";

export type OfferingOption = {
  id: string;
  title: string;
  blurb: string;
  /** Starting once-off price in Rand (or monthly where noted). */
  from: number;
  billing?: "once" | "month";
  includes: string[];
};

export type Offering = {
  id: OfferingId;
  n: string;
  title: string;
  short: string;
  lead: string;
  body: string[];
  tags: string[];
  options: OfferingOption[];
};

export const OFFERINGS: Offering[] = [
  {
    id: "websites",
    n: "01",
    title: "Websites",
    short: "Presence that earns trust",
    lead: "From a clean brand site to a fully automated system with admin — pick the level that matches how you want to work online.",
    body: [
      "We design and build custom websites that look premium, load fast and turn visitors into enquiries.",
      "Every site is structured around your offer, your clients and the actions you want them to take — never a recycled template.",
      "Start with a Normal site if you need a sharp presence. Move up to Interactive or Landscape when the brand needs motion and atmosphere. Choose Full automation when leads should route themselves. Choose Admin / CRM when your team needs a private system behind the public site.",
      "You get clear structure, WhatsApp and contact paths, mobile-first layout, and a foundation ready for SEO and growth.",
    ],
    tags: ["Normal", "Interactive", "Landscape", "Full automation", "Admin / CRM"],
    options: [
      {
        id: "normal",
        title: "Normal website",
        blurb: "A clear, beautiful site for your brand — pages, contact, WhatsApp and mobile-first design.",
        from: 4500,
        includes: ["Custom design", "Up to 5 pages", "Mobile ready", "Contact + WhatsApp", "Basic SEO foundations"],
      },
      {
        id: "interactive",
        title: "Interactive website",
        blurb: "Motion, micro-interactions and richer storytelling so the site feels alive and memorable.",
        from: 7500,
        includes: ["Everything in Normal", "Scroll and hover motion", "Custom interactions", "Stronger visual direction"],
      },
      {
        id: "landscape",
        title: "Landscape website",
        blurb: "Cinematic, full-bleed layouts — image-led and immersive for hospitality, property, lifestyle and brands that sell atmosphere.",
        from: 9500,
        includes: ["Everything in Interactive", "Full-bleed visual system", "Gallery / story sections", "Premium typography"],
      },
      {
        id: "automation",
        title: "Full automation website",
        blurb: "Forms, workflows and lead routing that keep working after launch — less chasing, more follow-through.",
        from: 14000,
        includes: ["Everything in Interactive", "Lead capture flows", "Email / WhatsApp alerts", "CRM or sheet sync", "Tracking setup"],
      },
      {
        id: "admin",
        title: "Admin / CRM website",
        blurb: "A public site plus a private admin or CRM so your team can manage clients, content or jobs in one place.",
        from: 20000,
        includes: ["Custom public site", "Secure admin area", "Roles & permissions", "Client or job records", "Training handover"],
      },
    ],
  },
  {
    id: "webapps",
    n: "02",
    title: "Web apps",
    short: "Products people use daily",
    lead: "Dashboards, client portals, booking tools and internal systems — built around real workflows, not demos.",
    body: [
      "We plan the product with you, then build a web app that your team or customers can actually rely on.",
      "Think lead boards, booking systems, portals, inventory tools and SaaS-style dashboards with clean UI and solid foundations.",
      "We map the workflow first — who logs in, what they need to see, what happens next — then design screens that feel calm and fast.",
      "Auth, roles, database and deployment are part of the build, with a handover so your team knows how to use it.",
    ],
    tags: ["Dashboards", "Client portals", "Booking systems", "Internal tools", "SaaS MVPs"],
    options: [
      {
        id: "dashboard",
        title: "Business dashboard",
        blurb: "A focused dashboard for leads, jobs or metrics — clear screens, roles and the data you need.",
        from: 22000,
        includes: ["UX flows", "Auth & roles", "Core screens", "Database", "Deploy + handover"],
      },
      {
        id: "portal",
        title: "Client portal",
        blurb: "Clients log in to see status, files, invoices or bookings without flooding your inbox.",
        from: 28000,
        includes: ["Client login", "Status views", "File sharing", "Notifications", "Admin side"],
      },
      {
        id: "mvp",
        title: "Product / SaaS MVP",
        blurb: "The first version of your product — enough to launch, learn and take paying users.",
        from: 38000,
        includes: ["Product scoping", "Design system", "Core features", "Billing-ready hooks", "Launch support"],
      },
    ],
  },
  {
    id: "social",
    n: "03",
    title: "Social media",
    short: "We run it for you",
    lead: "We set up and manage LinkedIn, Instagram, TikTok and Facebook so your brand shows up consistently.",
    body: [
      "Profile setup, content direction, posting and light community care — handled for you, in your brand voice.",
      "You stay focused on the business. We keep the channels alive, tidy and aligned with the website.",
      "We work across LinkedIn, Instagram, TikTok and Facebook: clean profiles first, then a monthly rhythm of posts, stories and light engagement.",
      "Everything ties back to your site and WhatsApp so social is not noise — it is a path to real enquiries.",
    ],
    tags: ["LinkedIn", "Instagram", "TikTok", "Facebook", "Content & management"],
    options: [
      {
        id: "setup",
        title: "Profile setup pack",
        blurb: "Clean, professional profiles on the platforms you need — bio, visuals, highlights and link strategy.",
        from: 3500,
        includes: ["Up to 4 platforms", "Bio & highlights", "Visual kit basics", "Link strategy"],
      },
      {
        id: "manage-lite",
        title: "Monthly management",
        blurb: "We plan, create and post for you every month — consistent presence without you chasing content.",
        from: 5500,
        billing: "month",
        includes: ["Content plan", "Posts & stories", "Scheduling", "Light engagement", "Monthly report"],
      },
      {
        id: "manage-full",
        title: "Full brand social",
        blurb: "Higher volume and tighter brand direction across LinkedIn, Instagram, TikTok and Facebook.",
        from: 9000,
        billing: "month",
        includes: ["Multi-platform plan", "Higher post volume", "Reels / short video direction", "Reporting", "Priority support"],
      },
    ],
  },
  {
    id: "growth",
    n: "04",
    title: "Growth & SEO",
    short: "Found when it matters",
    lead: "Search, local visibility and conversion work so the right people find you — and take action.",
    body: [
      "Technical and on-page SEO, Google Business Profile, local search and conversion fixes on the pages that bring money.",
      "We measure what matters and improve the path from search to WhatsApp, call or booking.",
      "Foundation work covers structure, titles, speed and Search Console. Local packages focus on Maps and Cape Town–area discovery.",
      "A growth retainer keeps improving pages, content and tracking so visibility compounds instead of stalling after launch.",
    ],
    tags: ["SEO", "Google Business", "Local search", "Ads support", "Conversion"],
    options: [
      {
        id: "seo-foundation",
        title: "SEO foundation",
        blurb: "Structure, titles, speed and Search Console — the base every serious site needs.",
        from: 4500,
        includes: ["Keyword map", "On-page SEO", "Technical checks", "Sitemap & Search Console"],
      },
      {
        id: "local",
        title: "Local / Maps package",
        blurb: "Get found in Cape Town and surrounds — Google Business Profile, local pages and reviews strategy.",
        from: 6500,
        includes: ["GBP setup / cleanup", "Local pages", "NAP consistency", "Review prompts"],
      },
      {
        id: "growth-retainer",
        title: "Growth retainer",
        blurb: "Ongoing SEO, content and conversion improvements so results compound month after month.",
        from: 5500,
        billing: "month",
        includes: ["Monthly SEO work", "Content / page updates", "Tracking review", "Priority support"],
      },
    ],
  },
  {
    id: "ai",
    n: "05",
    title: "AI integration",
    short: "Systems that answer and qualify",
    lead: "AI bots on your site and WhatsApp, assistants that qualify leads, and automations that save hours.",
    body: [
      "We wire AI into the places your clients already message you — website chat, WhatsApp and internal tools.",
      "From a simple FAQ bot to lead qualification and custom agents connected to your knowledge and CRM.",
      "Website assistants answer common questions and capture leads around the clock. WhatsApp AI replies in your tone and routes serious interest to you.",
      "Custom agents go deeper: trained on your documents, connected to your tools, built for a workflow your team repeats every week.",
    ],
    tags: ["Website bots", "WhatsApp AI", "Lead qualification", "Custom agents", "Automation"],
    options: [
      {
        id: "site-bot",
        title: "Website AI assistant",
        blurb: "A trained bot on your site that answers common questions and captures leads 24/7.",
        from: 5500,
        includes: ["Bot design", "Knowledge setup", "Site embed", "Lead handoff", "Tuning"],
      },
      {
        id: "wa-bot",
        title: "WhatsApp AI",
        blurb: "AI that replies on WhatsApp, qualifies interest and routes serious leads to you.",
        from: 7500,
        includes: ["WhatsApp flow", "Qualification script", "Handoff rules", "Notifications", "Training"],
      },
      {
        id: "custom-agent",
        title: "Custom AI agent",
        blurb: "A deeper agent for your ops — trained on your docs, connected to tools, built for a real workflow.",
        from: 14000,
        includes: ["Workflow design", "Knowledge base", "Tool connections", "Testing", "Handover"],
      },
    ],
  },
];

/** Cross-service add-ons — mount these onto a website (or any stack) to personalise the investment. */
export const ADDONS: OfferingOption[] = [
  {
    id: "addon-seo",
    title: "SEO foundation",
    blurb: "Titles, structure, speed and Search Console so the site can be found.",
    from: 3500,
    includes: ["Keyword map", "On-page SEO", "Technical checks"],
  },
  {
    id: "addon-local",
    title: "Local / Maps",
    blurb: "Google Business Profile and local visibility for Cape Town clients.",
    from: 4500,
    includes: ["GBP setup", "Local pages", "Review prompts"],
  },
  {
    id: "addon-ai-site",
    title: "Website AI assistant",
    blurb: "A trained bot on your site that answers questions and captures leads.",
    from: 4500,
    includes: ["Bot design", "Site embed", "Lead handoff"],
  },
  {
    id: "addon-ai-wa",
    title: "WhatsApp AI",
    blurb: "AI replies on WhatsApp and routes serious leads to you.",
    from: 5500,
    includes: ["WhatsApp flow", "Qualification", "Notifications"],
  },
  {
    id: "addon-social-setup",
    title: "Social profile setup",
    blurb: "LinkedIn, Instagram, TikTok and Facebook profiles cleaned and branded.",
    from: 3000,
    includes: ["Up to 4 platforms", "Bios & visuals"],
  },
  {
    id: "addon-social-month",
    title: "Social management",
    blurb: "We plan and post for you every month across your main channels.",
    from: 4500,
    billing: "month",
    includes: ["Content plan", "Scheduling", "Light engagement"],
  },
];

export function getOffering(id: OfferingId) {
  return OFFERINGS.find((o) => o.id === id) ?? OFFERINGS[0]!;
}
