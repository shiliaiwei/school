import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { CtaBand, Section } from "@/components/Sections";
import { newsArticles } from "@/data/news";

export function generateStaticParams() {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.summary,
    path: `/news/${article.slug}`,
    keywords: ["SNP school news", "school story Siem Reap"],
    image: article.image,
    imageAlt: article.alt,
  });
}

export default async function NewsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  const others = newsArticles.filter((item) => item.slug !== article.slug);

  return (
    <>
      <Section>
        <article className="news-detail">
          <Link className="news-back" href="/news">News</Link>
          <small>{article.category} · {article.date}</small>
          <h1>{article.title}</h1>
          <p className="news-detail-summary">{article.summary}</p>
          {article.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </article>
        <nav className="news-more" aria-label="More school news">
          <h2>More News</h2>
          {others.map((item) => <Link key={item.slug} href={`/news/${item.slug}`}>{item.title}</Link>)}
        </nav>
      </Section>
      <CtaBand />
    </>
  );
}
