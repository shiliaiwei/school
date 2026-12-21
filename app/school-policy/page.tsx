import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/PolicyPage";
import { schoolPolicySections } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "School Policy for Students and Parents in Siem Reap",
  description: "SNP International School school policy in Siem Reap, Cambodia: enrollment, fees, refund, attendance, conduct, health, safety and authorized collection.",
  path: "/school-policy",
  keywords: ["school policy Cambodia", "enrollment policy Siem Reap", "student conduct policy school"],
  image: "/images/campus/campus-welcome.webp",
});

export default function SchoolPolicyPage() {
  return (
    <PolicyPage
      kicker="School Policy"
      heroTitle="Clear school policy. Safe, trusted learning."
      heroText="Enrollment, fees, attendance, conduct, health and student safety for SNP families."
      heading="School Policy"
      intro="This School Policy explains the partnership between SNP International School, students, parents and guardians. It covers enrollment, placement, fees, refund, attendance, conduct, health and authorized collection. Website use is covered separately by the Website Terms."
      sections={schoolPolicySections}
      currentPath="/school-policy"
      promiseKicker="Parent Partnership"
      promiseTitle="School and family, working together."
      promiseText="Clear policy protects learning time, student safety and honest communication between home and school."
    />
  );
}
