import type { Metadata } from "next";
import { Suspense } from "react";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { PlansPageView } from "@/components/sections/plans-page";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: `Plans | ${SITE.name}`,
  description: "Build your stack — websites, web apps, social media, growth & SEO and AI integration with clear starting prices.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <SiteFrame>
      <Suspense fallback={<div className="min-h-[60svh] bg-ink" />}>
        <PlansPageView />
      </Suspense>
    </SiteFrame>
  );
}
