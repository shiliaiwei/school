import { pageMetadata } from "@/lib/seo";
import { CardGrid, CtaBand, PageHero, Section, SectionHeading, Timeline } from "@/components/Sections";
import { events, newsStories } from "@/data/content";

export const metadata = pageMetadata({ title: "School News and Events in Siem Reap", description: "SNP International School Siem Reap news, school stories, events, achievements and community announcements for parents.", path: "/news", keywords: ["school news Siem Reap", "school events Cambodia"], image: "/images/news/news-academic-year.webp" });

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
