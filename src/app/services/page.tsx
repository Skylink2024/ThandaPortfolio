import type { Metadata } from "next";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { ServicesPageView } from "@/components/sections/services-page";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: `Services | ${SITE.name}`,
  description: "Web design, development, growth and AI integration from Brike Web in Cape Town.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <SiteFrame>
      <ServicesPageView />
    </SiteFrame>
  );
}
