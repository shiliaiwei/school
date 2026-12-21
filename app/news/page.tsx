import type { Metadata } from "next";
import { CardGrid, CtaBand, PageHero, Section, SectionHeading, Timeline } from "@/components/Sections";
import { events, newsStories } from "@/data/content";

export const metadata: Metadata = { title: "News" };

export default function NewsPage() {
  return (
    <>
      <PageHero
        kicker="News and Events"
        title="The latest at SNP."
        text="Stories, announcements and gatherings from our community."
        image="/images/news/news-academic-year.webp"
        alt="SNP academic year opening"
      />
      <Section id="stories">
        <SectionHeading title="Stories from SNP" text="Simple news for parents. Real school life, events and achievements." />
        <CardGrid cards={newsStories} imageCards />
      </Section>
      <Section tone="ice" id="events">
        <SectionHeading kicker="Events" title="Join us on campus." />
        <Timeline items={events} />
      </Section>
      <CtaBand />
    </>
  );
}
