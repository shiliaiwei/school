import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { CtaBand, Section, Timeline } from "@/components/Sections";
import { schoolEvents } from "@/data/news";

export const metadata = pageMetadata({
  title: "School Events in Siem Reap",
  description: "SNP International School Siem Reap events, Cambodia Cultural Day, awards ceremony, open day and school tour.",
  path: "/news/events",
  keywords: ["school events Siem Reap", "open day school Cambodia"],
});

export default function NewsEventsPage() {
  return (
    <>
      <Section>
        <article className="news-detail news-events-detail">
          <Link className="news-back" href="/news">News</Link>
          <small>Events</small>
          <h1>Join Us on Campus</h1>
          <p className="news-detail-summary">Simple school events for students and parents.</p>
        </article>
        <div className="news-events-list"><Timeline items={schoolEvents} /></div>
        <p className="news-note">Please contact the school office to confirm event details.</p>
      </Section>
      <CtaBand />
    </>
  );
}
