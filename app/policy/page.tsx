import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/PolicyPage";
import { schoolPolicySections, websiteTermsSections } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "Policy for Students Parents and Website in Siem Reap",
  description: "SNP International School policy in Siem Reap, Cambodia: school enrollment, fees, refund, attendance, safety and website terms of use.",
  path: "/policy",
  keywords: ["school policy Cambodia", "enrollment policy Siem Reap", "website terms school"],
  image: "/images/campus/campus-welcome.webp",
});

export default function PolicyPageRoute() {
  return (
    <PolicyPage
      kicker="Policy"
      heroTitle="Clear policy. Safe, trusted learning."
      heroText="School policy for families, and terms for using this website, in one place."
      heading="Policy"
      intro="One policy page, two clear parts. Part one is school policy: enrollment, placement, fees, refund, attendance, conduct, health and authorized collection. Part two is website terms: using this website, its forms and demo content."
      groups={[
        { heading: "School Policy", sections: schoolPolicySections },
        { heading: "Website Terms", sections: websiteTermsSections },
      ]}
      currentPath="/policy"
      promiseKicker="Parent Partnership"
      promiseTitle="School and family, working together."
      promiseText="Clear policy protects learning time, student safety and honest communication between home and school."
    />
  );
}
