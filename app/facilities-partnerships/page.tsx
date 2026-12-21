import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";
import { facilities, partnerships } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "School Facilities Partnerships Safety and Insurance in Siem Reap",
  description: "SNP International School facilities and partnerships in Siem Reap: classrooms, library, computer learning, playground, garden, sport, attendant, helmet safety and demo student insurance.",
  path: "/facilities-partnerships",
  keywords: ["school facilities Siem Reap", "school partnership Cambodia", "student insurance school Cambodia"],
  image: "/images/campus/campus-main.webp",
});

export default function FacilitiesPartnershipsPage() {
  return (
    <>
      <PageHero
        kicker="Facilities and Partnerships"
        title="Safe campus. Strong community."
        text="Learning spaces, caring support, road safety and partnership with families and community."
        image="/images/campus/campus-main.webp"
        alt="SNP campus"
      />
      <Section id="facilities">
        <SectionHeading kicker="Facilities and Care" title="Everything a child needs to learn well." />
        <div className="info-grid">
          {facilities.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="demo-banner">
          <strong>Insurance demo</strong>
          <span>Student insurance is shown as a future option. Provider, cover, exclusions and price must be confirmed by the school office before a family joins.</span>
        </div>
      </Section>
      <Section tone="ice" id="partnerships">
        <SectionHeading
          kicker="Our Partnerships"
          title="School, family and community together."
          text="Partnership means shared responsibility for learning, safety, culture and student success."
        />
        <div className="info-grid">
          {partnerships.map((item) => (
            <article className="info-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="policy-actions">
          <Link href="/campus-view">Campus View</Link>
          <Link href="/book-tour">Book a Tour</Link>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
