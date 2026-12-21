import type { Metadata } from "next";
import { CardGrid, CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";
import { academicPrograms, classTimes, englishLevels, k12Pathways } from "@/data/content";

export const metadata: Metadata = {
  title: "Academics | Kindergarten, Grades 1-12, English and Computer",
  description: "SNP International School academics in Siem Reap: kindergarten, primary Grades 1-6, secondary Grades 7-12, English A1-C1 and computer skills.",
  keywords: ["kindergarten Siem Reap", "primary school Siem Reap", "secondary school Cambodia", "Grades 1 to 12", "English program Cambodia", "computer skills school"],
  alternates: { canonical: "/academics" },
};

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        kicker="Academics"
        title="Learning is the secret of our life."
        text="Kindergarten to Grade 12. English, Khmer, computer skills, right level, caring teachers."
        image="/images/academics/academics-children.webp"
        alt="Children Program"
      />
      <Section id="kindergarten">
        <SectionHeading kicker="Kindergarten to Grade 12" title="One learning journey, step by step." text="Kindergarten, primary and secondary pathways for confident, future-ready students." />
        <CardGrid cards={k12Pathways} imageCards />
        <div id="primary" />
        <div id="secondary" />
      </Section>
      <Section id="english">
        <SectionHeading kicker="English and Computer" title="Choose by age and goal." text="Free placement check for every learner." />
        <CardGrid cards={academicPrograms} imageCards />
        <div id="computer" />
      </Section>
      <Section tone="ice" id="class-times">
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
