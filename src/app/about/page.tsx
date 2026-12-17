import type { Metadata } from "next";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { AboutPageView } from "@/components/sections/about-page";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: `About | ${SITE.name}`,
  description: SITE.description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <SiteFrame>
      <AboutPageView />
    </SiteFrame>
  );
}
