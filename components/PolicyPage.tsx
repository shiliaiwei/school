import Link from "next/link";
import { CtaBand, PageHero, Section, SectionHeading } from "./Sections";
import { site } from "@/data/site";

type PolicySection = {
  title: string;
  text: string;
  points: readonly string[];
};

const policyLinks = [
  ["School Policy", "/school-policy"],
  ["School Privacy", "/school-privacy"],
  ["Website Terms", "/website-terms"],
  ["Website Privacy", "/website-privacy"],
] as const;

export function PolicyPage({
  kicker,
  heroTitle,
  heroText,
  heading,
  intro,
  sections,
  currentPath,
  promiseKicker,
  promiseTitle,
  promiseText,
}: {
  kicker: string;
  heroTitle: string;
  heroText: string;
  heading: string;
  intro: string;
  sections: readonly PolicySection[];
  currentPath: string;
  promiseKicker: string;
  promiseTitle: string;
  promiseText: string;
}) {
  return (
    <>
      <PageHero kicker={kicker} title={heroTitle} text={heroText} />
      <Section>
        <div className="policy-intro">
          <small className="kicker">SNP International School Cambodia</small>
          <h2>{heading}</h2>
          <p>{intro}</p>
          <div className="policy-note">
            <strong>School office contact</strong>
            <span>{site.phone} · {site.email}</span>
            <span>{site.campus}, {site.address}</span>
          </div>
        </div>
        <div className="policy-list">
          {sections.map((section) => (
            <article className="policy-card" key={section.title}>
              <h3>{section.title}</h3>
              <p>{section.text}</p>
              <ul>
                {section.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="policy-actions">
          {policyLinks
            .filter(([, href]) => href !== currentPath)
            .map(([label, href]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          <Link href="/contact">Contact School Office</Link>
        </div>
      </Section>
      <Section tone="ice">
        <SectionHeading kicker={promiseKicker} title={promiseTitle} text={promiseText} />
      </Section>
      <CtaBand />
    </>
  );
}
