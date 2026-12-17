import type { Metadata } from "next";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { LegalPage } from "@/components/sections/legal-page";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: `Privacy | ${SITE.name}`,
  description: "How Brike collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <SiteFrame>
      <LegalPage
        eyebrow="Privacy"
        title={["Privacy", "notice"]}
        updated="Updated for clients and visitors in South Africa."
        sections={[
          {
            heading: "Who we are",
            body: [
              `Brike (“we”, “us”) is an independent web design and growth studio based in ${SITE.city}, South Africa. Contact: ${SITE.email} · WhatsApp ${SITE.whatsappDisplay}.`,
            ],
          },
          {
            heading: "What we collect",
            body: [
              "When you message us, request a quote or use this website, we may collect your name, business name, email, phone number, project details and any files you send.",
              "We may also collect basic technical data such as browser type, device and approximate location through standard hosting and analytics tools.",
            ],
          },
          {
            heading: "How we use it",
            body: [
              "We use your information to reply to enquiries, prepare proposals, deliver projects, send project updates and improve our services.",
              "We do not sell your personal information. We only share it with tools or partners needed to run the project (for example hosting, email or payment providers), under appropriate agreements.",
            ],
          },
          {
            heading: "Your rights",
            body: [
              "You may ask us what personal information we hold, request a correction, or ask us to delete it where we no longer need it for a project or legal reason.",
              `Email ${SITE.email} or WhatsApp ${SITE.whatsappDisplay} and we will respond within a reasonable time.`,
            ],
          },
          {
            heading: "Security & retention",
            body: [
              "We take reasonable steps to keep your information secure. Project files and messages are kept only as long as needed for delivery, support and legal record-keeping.",
            ],
          },
        ]}
      />
    </SiteFrame>
  );
}
