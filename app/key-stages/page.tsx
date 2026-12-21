import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";
import { keyStages } from "@/data/schoolInfo";

export const metadata = pageMetadata({
  title: "Key Stages Curriculum Kindergarten to Year 13 in Siem Reap",
  description: "SNP International School key stages curriculum pathway in Siem Reap: kindergarten, Years 1-11, demo Years 12-13 AS and A Level style pathway, age, full time and part time learning.",
  path: "/key-stages",
  keywords: ["key stages curriculum Cambodia", "Year 12 Year 13 Siem Reap", "kindergarten curriculum Siem Reap"],
  image: "/images/academics/academics-secondary.webp",
});

export default function KeyStagesPage() {
  return (
    <>
      <PageHero
        kicker="Key Stages"
        title="A clear pathway, age by age."
        text="Kindergarten to secondary learning, with a demo senior pathway for future planning."
        image="/images/academics/academics-secondary.webp"
        alt="SNP secondary students learning"
      />
      <Section>
        <SectionHeading
          kicker="Curriculum Pathway"
          title="Right stage. Right level. Strong future."
          text="Placement uses age, previous learning and checkpoint result, so each child learns with confidence."
        />
        <div className="info-table-wrap">
          <table className="info-table key-stage-table">
            <thead>
              <tr>
                <th>Key Stage</th>
                <th>Year Group</th>
                <th>Age Guide</th>
                <th>Study Mode</th>
                <th>Curriculum Focus</th>
              </tr>
            </thead>
            <tbody>
              {keyStages.map((stage) => (
                <tr key={stage.stage}>
                  <td data-label="Key Stage"><strong>{stage.stage}</strong></td>
                  <td data-label="Year Group">{stage.years}</td>
                  <td data-label="Age Guide">{stage.age}</td>
                  <td data-label="Study Mode">{stage.mode}</td>
                  <td data-label="Curriculum Focus">{stage.curriculum}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="demo-banner">
          <strong>License and approval note</strong>
          <span>
            Years 12-13 and AS / A Level style study are shown as a demo future pathway. Availability depends on school
            license, approved curriculum, qualified staffing and official confirmation. Current collected SNP programs are
            kindergarten, Grades 1-12, English and computer skills.
          </span>
        </div>
      </Section>
      <Section tone="ice">
        <SectionHeading kicker="Full Time and Part Time" title="Learning that fits family life." />
        <div className="info-grid">
          <article className="info-card"><h3>Full Time School</h3><p>Complete school day with core subjects, English, Khmer, computer, sport, art and character learning.</p></article>
          <article className="info-card"><h3>Part Time English</h3><p>Children English and General English A1-C1 in morning, afternoon, evening or weekend classes.</p></article>
          <article className="info-card"><h3>Computer Skills</h3><p>Typing, office, coding basics and internet safety for age 10 and above.</p></article>
        </div>
        <div className="policy-actions">
          <Link href="/academics">View Academics</Link>
          <Link href="/admissions#fees">Demo Fees by Key Stage</Link>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
