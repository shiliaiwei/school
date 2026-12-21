import { pageMetadata } from "@/lib/seo";
import { CardGrid, CtaBand, PageHero, Section, SectionHeading, Timeline } from "@/components/Sections";
import { achievements, lifeCards, outdoorCards } from "@/data/content";

export const metadata = pageMetadata({ title: "Student Life at Our Siem Reap School", description: "Student life at SNP International School Siem Reap: playground, garden, sport, achievements, library and school community.", path: "/student-life", keywords: ["school sport Siem Reap", "student activities Cambodia"], image: "/images/student-life/student-life-sport.webp" });

export default function StudentLifePage() {
  return (
    <>
      <PageHero
        kicker="Student Life"
        title="Little moments. Lasting growth."
        text="Learning beyond the classroom: confidence, teamwork, leadership."
        image="/images/student-life/student-life-sport.webp"
        alt="Student life"
      />
      <Section>
        <CardGrid cards={lifeCards} imageCards />
      </Section>
      <Section tone="ice" id="outdoor">
        <SectionHeading kicker="Playground, Garden and Sport" title="Fresh air, green garden, strong body, happy mind." />
        <CardGrid cards={outdoorCards} imageCards />
      </Section>
      <Section id="achievements">
        <SectionHeading kicker="Achievements" title="Proud moments from our students." />
        <Timeline items={achievements} />
      </Section>
      <CtaBand />
    </>
  );
}
