import type { Metadata, Viewport } from "next";
import { Inter_Tight, Syne } from "next/font/google";
import { Providers } from "@/components/providers";
import { SITE } from "@/lib/content";
import "./globals.css";

const inter = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", display: "swap" });
const logo = Syne({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-logo", display: "swap" });

const title = "Brike Web | Design. Build. Grow. Web design & growth studio in Cape Town";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_ZA",
    title,
    description: SITE.description,
    images: [{ url: "/images/work-dashboard.webp", width: 1600, height: 1200, alt: "Brike Web sample project" }],
  },
  twitter: { card: "summary_large_image", title, description: SITE.description },
};

export const viewport: Viewport = { themeColor: "#050505", colorScheme: "dark" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE.name,
  url: SITE.url,
  description: SITE.description,
  telephone: `+${SITE.whatsappNumber}`,
  email: SITE.email,
  address: { "@type": "PostalAddress", addressLocality: "Cape Town", addressRegion: "Western Cape", addressCountry: "ZA" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday"], opens: "09:00", closes: "13:00" },
  ],
  sameAs: SITE.socials.map((s) => s.href),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={`${inter.variable} ${logo.variable} antialiased`}>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#content" className="fixed left-4 top-4 z-[300] -translate-y-24 rounded-full bg-white px-5 py-3 text-sm font-medium text-black focus:translate-y-0">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
