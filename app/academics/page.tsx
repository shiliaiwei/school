import type { Metadata } from "next";
import { CardGrid, CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";
import { academicPrograms, classTimes, englishLevels } from "@/data/content";

export const metadata: Metadata = { title: "Academics" };

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        kicker="Academics"
        title="Learning is the secret of our life."
        text="Three clear pathways. Right level, caring teachers, real life skills."
        image="/images/academics/academics-children.webp"
        alt="Children Program"
      />
      <Section>
        <SectionHeading kicker="Our Programs" title="Choose by age and goal." text="Free placement check for every learner." />
        <CardGrid cards={academicPrograms} imageCards />
      </Section>
      <Section tone="ice">
        <SectionHeading kicker="Class Times" title="Morning, afternoon, evening and weekend options." />
        <CardGrid cards={classTimes} />
      </Section>
      <Section>
        <SectionHeading kicker="English Levels" title="One pathway, step by step." />
        <CardGrid cards={englishLevels} />
      </Section>
      <CtaBand />
    </>
  );
}
