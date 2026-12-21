import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { CardGrid, CtaBand, Facts, PageHero, Section, SectionHeading } from "@/components/Sections";
import { values } from "@/data/content";
import { staffList, teacherList } from "@/data/people";
const headOfSchool = "/images/structure/head-of-school.webp";
const principal = "/images/structure/principal.webp";
const schoolOffice = "/images/structure/school-office.webp";
const teachers = "/images/structure/teachers.webp";
const founderImage = "/images/about/about-founder-office-v2.webp";
const academicLead = "/images/structure/structure-academicLead.webp";
const studentSupport = "/images/structure/structure-studentSupport.webp";

export const metadata = pageMetadata({ title: "About Our School in Siem Reap, Cambodia", description: "About SNP International School Siem Reap since 2013: founder message, mission and values, school structure, teachers and all staff.", path: "/about", keywords: ["about international school Siem Reap", "school founder Cambodia"], image: "/images/about/about-classroom.webp" });

const structure = [
  ["Head of School", "School direction, quality and safety.", headOfSchool],
  ["Principal", "Daily learning, teachers and students.", principal],
  ["Academic Lead", "Curriculum, English and learning quality.", academicLead],
  ["Teachers", "Strong lessons, care and guidance.", teachers],
  ["Student Support", "Guidance, wellbeing and family support.", studentSupport],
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
        <p className="lead" style={{ maxWidth: 860, margin: "0 auto", textAlign: "left" }}>
          SNP began with first classrooms for English and computer literacy for local children. Today, graduates and active learners grow with bilingual fluency, computing skill and moral values.
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Facts items={["Established March 2013", "Prasat Bakong, Siem Reap", "English + Khmer"]} />
        </div>
      </Section>
      <Section tone="ice" id="mission">
        <SectionHeading kicker="Our Mission and Values" title="Quality bilingual education and sustainable community impact." />
        <div className="mission-flow">
          {values.map((card, index) => (
            <article key={card.kicker}>
              <span className="mission-step">{String(index + 1).padStart(2, "0")}</span>
              <small>{card.kicker}</small>
              <h3>{card.title}</h3>
              {card.text ? <p>{card.text}</p> : null}
              {card.points ? <ul>{card.points.map((point) => <li key={point}>{point}</li>)}</ul> : null}
            </article>
          ))}
        </div>
      </Section>
      <Section id="founder">
        <div className="split">
          <div className="split-image">
            <Image quality={90} src={founderImage} alt="SNP Founder and Managing Director" fill sizes="(max-width: 900px) 100vw, 50vw" />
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
        <div className="official-board" aria-label="Official school structure board">
          <article className="board-card board-head">
            <Image unoptimized quality={92} src={structure[0][2]} alt={structure[0][0]} width={640} height={800} sizes="(max-width: 900px) 70vw, 320px" />
            <div><small>Official Board</small><h3>{structure[0][0]}</h3><p>{structure[0][1]}</p></div>
          </article>
          <div className="board-line" aria-hidden="true" />
          <article className="board-card board-principal">
            <Image unoptimized quality={92} src={structure[1][2]} alt={structure[1][0]} width={640} height={800} sizes="(max-width: 900px) 70vw, 320px" />
            <div><small>School Leadership</small><h3>{structure[1][0]}</h3><p>{structure[1][1]}</p></div>
          </article>
          <div className="board-branch" aria-hidden="true"><span /><span /><span /><span /></div>
          <div className="board-grid">
            {structure.slice(2).map(([role, text, image]) => (
              <article className="board-card" key={role}>
                <Image unoptimized quality={92} src={image} alt={role} width={640} height={800} sizes="(max-width: 900px) 45vw, 260px" />
                <div><h3>{role}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </Section>
      <Section tone="ice" id="teachers">
        <SectionHeading kicker="Our Teachers" title="Strong learning, caring guidance." />
        <div className="people-grid teacher-grid">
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
