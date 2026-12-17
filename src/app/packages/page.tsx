import type { Metadata } from "next";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { PlansPageView } from "@/components/sections/plans-page";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: `Plans | ${SITE.name}`,
  description: "Once-off website plans from R2,500. No deposit. Pay when you love the design.",
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <SiteFrame>
      <PlansPageView />
    </SiteFrame>
  );
}
