import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/PolicyPage";
import { websiteTermsSections } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "Website Terms of Service in Siem Reap Cambodia",
  description: "SNP International School website terms of service: website use, demo content, online forms, future accounts, content ownership and external links.",
  path: "/website-terms",
  keywords: ["website terms school Cambodia", "school website terms Siem Reap"],
  image: "/images/campus/campus-welcome.webp",
});

export default function WebsiteTermsPage() {
  return (
    <PolicyPage
      kicker="Website Terms"
      heroTitle="Clear website terms. Honest information."
      heroText="Rules for using this website, its forms, demo content and school materials."
      heading="Website Terms"
      intro="These Website Terms cover use of the SNP International School website only. Enrollment, fees, student conduct and campus safety are covered separately by the School Policy."
      sections={websiteTermsSections}
      currentPath="/website-terms"
      promiseKicker="Website Promise"
      promiseTitle="Clear pages. Honest demo labels."
      promiseText="Families can trust what is real, what is demo, and what must be confirmed with the school office."
    />
  );
}
