import type { Metadata } from "next";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { LegalPage } from "@/components/sections/legal-page";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: `Policy | ${SITE.name}`,
  description: "Working policy for Brike projects — scope, payments, revisions and communication.",
  alternates: { canonical: "/policy" },
};

export default function PolicyPage() {
  return (
    <SiteFrame>
      <LegalPage
        eyebrow="Policy"
        title={["Working", "policy"]}
        updated="How we work with brands and companies."
        sections={[
          {
            heading: "Scope of work",
            body: [
              "Every project starts with a clear scope: what we will design or build, what is included, and what sits outside the agreement.",
              "Changes outside the agreed scope are quoted before work continues, so there are no silent extras.",
            ],
          },
          {
            heading: "Pricing & value",
            body: [
              "Starting prices on the Plans page show how investments mount as you add services. Final pricing is confirmed after a short consultation based on your goals and complexity.",
              "We price for quality, ownership and results — not the cheapest template race.",
            ],
          },
          {
            heading: "Payments",
            body: [
              "Payment terms are agreed in writing before work begins. Work may pause if an agreed invoice remains unpaid.",
              "Third-party costs (domains, hosting, ads, app store fees, licensed assets) are separate unless listed as included.",
            ],
          },
          {
            heading: "Revisions & feedback",
            body: [
              "Each phase includes a fair round of revisions. Extra rounds or new directions after approval may be billed as additional work.",
              "Clear, timely feedback keeps delivery on track. Delays in feedback can move the timeline.",
            ],
          },
          {
            heading: "Communication",
            body: [
              `Primary channels are WhatsApp (${SITE.whatsappDisplay}) and email (${SITE.email}). You speak with the person doing the work.`,
              "We aim to reply within one business day on active projects.",
            ],
          },
          {
            heading: "Ownership",
            body: [
              "After full payment, you own the agreed deliverables for your business use. We may show the work in our portfolio unless you ask us not to in writing.",
              "Third-party tools, fonts, stock and open-source libraries keep their own licences.",
            ],
          },
        ]}
      />
    </SiteFrame>
  );
}
