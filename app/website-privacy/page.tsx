import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/PolicyPage";
import { websitePrivacySections } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "Website Privacy Policy in Siem Reap Cambodia",
  description: "SNP International School website privacy policy: online forms, cookies, technical data, sharing, security, retention and visitor rights.",
  path: "/website-privacy",
  keywords: ["website privacy policy school Cambodia", "online form privacy Siem Reap"],
  image: "/images/campus/campus-welcome.webp",
});

export default function WebsitePrivacyPage() {
  return (
    <PolicyPage
      kicker="Website Privacy"
      heroTitle="Website privacy, clear and simple."
      heroText="What this website collects, why it is needed, and how families stay in control."
      heading="Website Privacy"
      intro="This Website Privacy Policy covers information collected through this website and its online forms only. Student records after enrollment are covered separately by the School Privacy Policy."
      sections={websitePrivacySections}
      currentPath="/website-privacy"
      promiseKicker="Privacy Promise"
      promiseTitle="Only what is needed. Nothing sold."
      promiseText="Website inquiries are used to help families, never for unrelated advertising."
    />
  );
}
