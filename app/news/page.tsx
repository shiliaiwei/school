import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { CtaBand, Section, SectionHeading } from "@/components/Sections";
import { newsArticles } from "@/data/news";

export const metadata = pageMetadata({
  title: "School News and Events in Siem Reap",
  description: "Simple SNP International School Siem Reap news articles, school story and events for parents.",
  path: "/news",
  keywords: ["school news Siem Reap", "school events Cambodia"],
  image: "/images/news/news-academic-year.webp",
});

export default function NewsPage() {
  return (
    <>
      <section className="news-simple-hero">
        <small>News</small>
        <h1>Latest at SNP</h1>
        <p>Simple school news for parents.</p>
      </section>

      <Section id="articles">
        <SectionHeading title="School News" text="Read the latest SNP articles." />
        <div className="news-article-grid">
          {newsArticles.map((article) => (
            <article className="news-article-card" key={article.slug}>
              <Link href={`/news/${article.slug}`} aria-label={`Read ${article.title}`}>
                <div className="news-article-media">
                  <Image quality={92} src={article.image} alt={article.alt} fill sizes="(max-width: 900px) 100vw, 33vw" />
                </div>
                <div className="news-article-body">
                  <small>{article.category} · {article.date}</small>
                  <h2>{article.title}</h2>
                  <p>{article.summary}</p>
                  <strong>Read article</strong>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="ice">
        <div className="news-link-grid">
          <Link className="news-link-card" href="/news/school-story">
            <small>School Story</small>
            <h2>A Love of Learning</h2>
            <p>One simple story about learning, confidence and character at SNP.</p>
            <strong>Read story</strong>
          </Link>
          <Link className="news-link-card" href="/news/events">
            <small>Events</small>
            <h2>Join Us on Campus</h2>
            <p>Culture, awards, open day and school tour.</p>
            <strong>View events</strong>
          </Link>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
