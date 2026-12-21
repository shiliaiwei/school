import Link from "next/link";
import { CtaBand, PageHero, Section, SectionHeading } from "./Sections";
import { site } from "@/data/site";

type PolicySection = {
  title: string;
  text: string;
  points: readonly string[];
};

const policyLinks = [
  ["Policy", "/policy"],
  ["Privacy", "/privacy"],
] as const;

type PolicyGroup = { heading: string; sections: readonly PolicySection[] };

export function PolicyPage({
  kicker,
  heroTitle,
  heroText,
  heading,
  intro,
  groups,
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
  groups: readonly PolicyGroup[];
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
            <span>{site.phone} · <a href={`mailto:${site.email}`}>{site.email}</a></span>
            <span>{site.campus}, {site.address}</span>
          </div>
        </div>
        {groups.map((group) => (
          <div className="policy-group" key={group.heading}>
            <h3 className="policy-group-title">{group.heading}</h3>
            <div className="policy-list">
              {group.sections.map((section) => (
                <article className="policy-card" key={`${group.heading}-${section.title}`}>
                  <h3>{section.title}</h3>
                  <p>{section.text}</p>
                  <ul>
                    {section.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        ))}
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
