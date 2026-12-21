import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CardGrid, CtaBand, Facts, PageHero, Section, SectionHeading } from "@/components/Sections";
import { values } from "@/data/content";
import { headOfSchool, principal, schoolOffice, teachers } from "@/data/structureImages";
import { staffList, teacherList } from "@/data/people";
import { founderImage } from "@/data/founderImage";

export const metadata: Metadata = {
  title: "About Us | Founder, Teachers and School Structure",
  description: "About SNP International School Siem Reap since 2013: founder message, mission and values, school structure, 24 teachers and all staff.",
  alternates: { canonical: "/about" },
};

const structure = [
  ["Head of School", "School direction, quality and safety.", headOfSchool],
  ["Principal", "Daily learning, teachers and students.", principal],
  ["Teachers", "Strong lessons, care and guidance.", teachers],
  ["School Office", "Admissions, parents and support.", schoolOffice],
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About Us · Since 2013"
        title="Growing together, every day."
        text="Founded in 2013 in Prasat Bakong, Siem Reap. Quality bilingual learning, practical skills, student excellence."
        image="/images/about/about-classroom.webp"
        alt="SNP classroom"
      />
      <Section>
        <SectionHeading kicker="Our Story" title="Build Yourselves Before Helping Others" />
        <p className="lead" style={{ maxWidth: 860, margin: "0 auto", textAlign: "center" }}>
          SNP began with first classrooms for English and computer literacy for local children. Today, over 500 graduates and active learners grow with bilingual fluency, computing skill and moral values.
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Facts items={["Established March 2013", "Prasat Bakong, Siem Reap", "English + Khmer"]} />
        </div>
      </Section>
      <Section tone="ice" id="mission">
        <SectionHeading kicker="Our Mission and Values" title="Quality bilingual education and sustainable community impact." />
        <CardGrid cards={values} />
      </Section>
      <Section id="founder">
        <div className="split">
          <div className="split-image">
            <Image unoptimized src={founderImage} alt="SNP Founder and Managing Director" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div>
            <small className="kicker">Founder</small>
            <h2>Sovanna Ean</h2>
            <p className="lead">Founder and Managing Director. A former Buddhist monk of 15 years, with a bachelor degree in tourism and a master degree in management.</p>
            <p className="lead">Leadership, teachers and family partners work together for student growth and campus safety.</p>
            <Link prefetch scroll className="button button-green" href="/book-tour">Meet Us on Campus</Link>
          </div>
        </div>
      </Section>
      <Section id="structure">
        <SectionHeading kicker="School Structure" title="Simple, official management." />
        <div className="structure-grid">
          {structure.map(([role, text, image]) => (
            <article key={role}>
              <Image quality={92} src={image} alt={role} width={1000} height={1250} sizes="(max-width: 900px) 50vw, 25vw" />
              <h3>{role}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section tone="ice" id="teachers">
        <SectionHeading kicker="Our Teachers" title="24 teachers. Strong learning, caring guidance." />
        <div className="people-grid">
          {teacherList.map((person) => (
            <article key={person.role + person.image.slice(-24)}>
              <Image unoptimized src={person.image} alt={person.role} width={560} height={700} sizes="(max-width: 900px) 33vw, 16vw" />
              <h3>{person.role.split(" · ")[0]}</h3>
              <p>{person.role.split(" · ")[1]}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section id="staff">
        <SectionHeading kicker="Our Staff" title="All staff. Safe, clean, supported campus." />
        <div className="people-grid">
          {staffList.map((person) => (
            <article key={person.role}>
              <Image unoptimized src={person.image} alt={person.role} width={560} height={700} sizes="(max-width: 900px) 33vw, 16vw" />
              <h3>{person.role.split(" · ")[0]}</h3>
              <p>{person.role.split(" · ")[1]}</p>
            </article>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
