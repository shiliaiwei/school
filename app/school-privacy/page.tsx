import { pageMetadata } from "@/lib/seo";
import { PolicyPage } from "@/components/PolicyPage";
import { schoolPrivacySections } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "School Privacy Policy for Students and Parents in Siem Reap",
  description: "SNP International School school privacy policy in Siem Reap, Cambodia: student records, parent contact, safety, photos, sharing, security and parent rights.",
  path: "/school-privacy",
  keywords: ["school privacy policy Cambodia", "student records privacy Siem Reap", "parent data policy school"],
  image: "/images/campus/campus-welcome.webp",
});

export default function SchoolPrivacyPage() {
  return (
    <PolicyPage
      kicker="School Privacy"
      heroTitle="Student information, protected with care."
      heroText="A clear standard for student records, parent contact, safety, photos and school communication."
      heading="School Privacy"
      intro="SNP International School respects the privacy of students, parents, guardians and staff. This School Privacy Policy explains what student and family information the school collects, why it is needed, who may see it and how families can ask questions or correct a record. Website data is covered separately by the Website Privacy Policy."
      sections={schoolPrivacySections}
      currentPath="/school-privacy"
      promiseKicker="Parent Promise"
      promiseTitle="Clear records. Safe children. Honest communication."
      promiseText="Families can update emergency contacts, authorized pickup adults and media consent through the school office."
    />
  );
}
