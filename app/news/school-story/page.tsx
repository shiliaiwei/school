import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { CtaBand, Section } from "@/components/Sections";

export const metadata = pageMetadata({
  title: "School Story",
  description: "A simple SNP International School Siem Reap story about quality education, confidence and character.",
  path: "/news/school-story",
  keywords: ["school story Siem Reap", "quality education Cambodia"],
});

export default function SchoolStoryPage() {
  return (
    <>
      <Section>
        <article className="news-detail">
          <Link className="news-back" href="/news">News</Link>
          <small>School Story</small>
          <h1>A Love of Learning</h1>
          <p className="news-detail-summary">Quality education helps every child grow with confidence.</p>
          <p>Since 2013, SNP has supported children and families in Siem Reap with English, Khmer, computer skills and caring teachers.</p>
          <p>Students learn discipline, kindness, curiosity and responsibility. They read, speak, create, play sport and help their community.</p>
          <p>Our simple goal is strong learning, good character and a brighter future for every child.</p>
        </article>
      </Section>
      <CtaBand />
    </>
  );
}
