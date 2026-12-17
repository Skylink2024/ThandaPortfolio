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
    lead: "From a clean brand site to a fully automated build — pick the level that matches how you want to work online. Need to edit pages yourself? Add the admin CMS.",
    body: [
      "We design and build custom websites that look premium, load fast and turn visitors into enquiries.",
      "Every site is structured around your offer, your clients and the actions you want them to take — never a recycled template.",
      "Start with a Normal site for a sharp presence. Add Admin if you want to edit and publish content yourself. Move up to Interactive or Landscape when the brand needs motion and atmosphere. Choose Full automation when leads should route themselves.",
      "You get clear structure, WhatsApp and contact paths, mobile-first layout, and a foundation ready for light SEO and growth.",
    ],
    tags: ["Normal", "Normal + admin", "Interactive", "Landscape", "Full automation"],
    options: [
      {
        id: "normal",
        title: "Normal website",
        blurb: "A clear, beautiful site for your brand — pages, contact, WhatsApp and mobile-first design.",
        from: 3500,
        includes: ["Custom design", "Up to 5 pages", "Mobile ready", "Contact + WhatsApp", "Light SEO foundations"],
      },
      {
        id: "normal-admin",
        title: "Normal website + admin",
        blurb: "Everything in Normal, plus a simple admin so you can edit pages, add content and keep the site fresh yourself.",
        from: 7500,
        includes: ["Everything in Normal", "CMS admin login", "Edit & add pages/content", "Media uploads", "Training handover"],
      },
      {
        id: "interactive",
        title: "Interactive website",
        blurb: "Motion, micro-interactions and richer storytelling so the site feels alive and memorable.",
        from: 10000,
        includes: ["Everything in Normal", "Scroll and hover motion", "Custom interactions", "Stronger visual direction"],
      },
      {
        id: "landscape",
        title: "Landscape website",
        blurb: "Cinematic, full-bleed layouts — image-led and immersive for hospitality, property, lifestyle and brands that sell atmosphere.",
        from: 14000,
        includes: ["Everything in Interactive", "Full-bleed visual system", "Gallery / story sections", "Premium typography"],
      },
      {
        id: "automation",
        title: "Full automation website",
        blurb: "Forms, workflows and lead routing that keep working after launch — less chasing, more follow-through.",
        from: 20000,
        includes: ["Everything in Interactive", "Lead capture flows", "Email / WhatsApp alerts", "CRM or sheet sync", "Tracking setup"],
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
        from: 18000,
        includes: ["UX flows", "Auth & roles", "Core screens", "Database", "Deploy + handover"],
      },
      {
        id: "portal",
        title: "Client portal",
        blurb: "Clients log in to see status, files, invoices or bookings without flooding your inbox.",
        from: 24000,
        includes: ["Client login", "Status views", "File sharing", "Notifications", "Admin side"],
      },
      {
        id: "mvp",
        title: "Product / SaaS MVP",
        blurb: "The first version of your product — enough to launch, learn and take paying users.",
        from: 32000,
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
      "Business setup, content direction, posting and light community care — handled for you, in your brand voice.",
      "You stay focused on the business. We keep the channels alive, tidy and aligned with the website.",
      "We work across LinkedIn, Instagram, TikTok and Facebook: clean profiles first, then a monthly rhythm of posts, stories and light engagement.",
      "Everything ties back to your site and WhatsApp so social is not noise — it is a path to real enquiries.",
    ],
    tags: ["Business setup", "LinkedIn", "Instagram", "TikTok", "Facebook"],
    options: [
      {
        id: "setup",
        title: "Business setup",
        blurb: "Get the business online properly — clean profiles on the platforms you need, bios, visuals, highlights and link strategy.",
        from: 4000,
        includes: ["Up to 4 platforms", "Bio & highlights", "Visual kit basics", "Link strategy"],
      },
      {
        id: "manage-lite",
        title: "Monthly management",
        blurb: "We plan, create and post for you every month — consistent presence without you chasing content.",
        from: 4500,
        billing: "month",
        includes: ["Content plan", "Posts & stories", "Scheduling", "Light engagement", "Monthly report"],
      },
      {
        id: "manage-full",
        title: "Full brand social",
        blurb: "Higher volume and tighter brand direction across LinkedIn, Instagram, TikTok and Facebook.",
        from: 7500,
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
    lead: "Light search and local visibility work so the right people can find you — priced sensibly, not padded.",
    body: [
      "Practical on-page SEO, Google Business Profile and local search — the basics that matter, without a heavy retainer tax.",
      "We measure what matters and improve the path from search to WhatsApp, call or booking.",
      "Foundation work covers structure, titles, speed and Search Console. Local packages focus on Maps and Cape Town–area discovery.",
      "A light growth retainer keeps the essentials moving month to month without locking you into a big agency fee.",
    ],
    tags: ["SEO", "Google Business", "Local search", "Conversion"],
    options: [
      {
        id: "seo-foundation",
        title: "SEO foundation",
        blurb: "Structure, titles, speed and Search Console — the light base every site needs.",
        from: 2000,
        includes: ["Keyword map", "On-page SEO", "Technical checks", "Sitemap & Search Console"],
      },
      {
        id: "local",
        title: "Local / Maps package",
        blurb: "Get found in Cape Town and surrounds — Google Business Profile, local pages and reviews strategy.",
        from: 3000,
        includes: ["GBP setup / cleanup", "Local pages", "NAP consistency", "Review prompts"],
      },
      {
        id: "growth-retainer",
        title: "Growth retainer",
        blurb: "Light ongoing SEO and page tweaks so visibility keeps moving without a heavy monthly bill.",
        from: 3000,
        billing: "month",
        includes: ["Monthly SEO work", "Content / page updates", "Tracking review"],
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
        from: 4000,
        includes: ["Bot design", "Knowledge setup", "Site embed", "Lead handoff", "Tuning"],
      },
      {
        id: "wa-bot",
        title: "WhatsApp AI",
        blurb: "AI that replies on WhatsApp, qualifies interest and routes serious leads to you.",
        from: 5500,
        includes: ["WhatsApp flow", "Qualification script", "Handoff rules", "Notifications", "Training"],
      },
      {
        id: "custom-agent",
        title: "Custom AI agent",
        blurb: "A deeper agent for your ops — trained on your docs, connected to tools, built for a real workflow.",
        from: 10000,
        includes: ["Workflow design", "Knowledge base", "Tool connections", "Testing", "Handover"],
      },
    ],
  },
];

/** Cross-service add-ons — mount these onto a website (or any stack) to personalise the investment. */
export const ADDONS: OfferingOption[] = [
  {
    id: "addon-admin",
    title: "Admin CMS",
    blurb: "Add a simple admin so you can edit pages, add content and upload media yourself.",
    from: 3000,
    includes: ["Admin login", "Edit & add content", "Media uploads", "Short training"],
  },
  {
    id: "addon-business-setup",
    title: "Business setup",
    blurb: "Profiles, bios and link strategy so the business shows up cleanly online.",
    from: 4000,
    includes: ["Up to 4 platforms", "Bios & visuals", "Link strategy"],
  },
  {
    id: "addon-seo",
    title: "SEO foundation",
    blurb: "Light titles, structure and Search Console so the site can be found.",
    from: 2000,
    includes: ["Keyword map", "On-page SEO", "Technical checks"],
  },
  {
    id: "addon-local",
    title: "Local / Maps",
    blurb: "Google Business Profile and local visibility for Cape Town clients.",
    from: 2500,
    includes: ["GBP setup", "Local pages", "Review prompts"],
  },
  {
    id: "addon-ai-site",
    title: "Website AI assistant",
    blurb: "A trained bot on your site that answers questions and captures leads.",
    from: 3500,
    includes: ["Bot design", "Site embed", "Lead handoff"],
  },
  {
    id: "addon-ai-wa",
    title: "WhatsApp AI",
    blurb: "AI replies on WhatsApp and routes serious leads to you.",
    from: 4500,
    includes: ["WhatsApp flow", "Qualification", "Notifications"],
  },
  {
    id: "addon-social-month",
    title: "Social management",
    blurb: "We plan and post for you every month across your main channels.",
    from: 4000,
    billing: "month",
    includes: ["Content plan", "Scheduling", "Light engagement"],
  },
];

export function getOffering(id: OfferingId) {
  return OFFERINGS.find((o) => o.id === id) ?? OFFERINGS[0]!;
}
