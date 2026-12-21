import type { Metadata } from "next";
import { site } from "@/data/site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
};

export function pageMetadata({ title, description, path, keywords = [], image, imageAlt }: PageSeo): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  const imageUrl = image ?? "/images/home/cover-walk-school.webp";
  const fullTitle = title.includes("SNP International School Siem Reap")
    ? title
    : `${title} | SNP International School Siem Reap`;
  return {
    title: { absolute: fullTitle },
    description,
    keywords: [
      "SNP International School Siem Reap",
      "international school Siem Reap",
      "school in Siem Reap Cambodia",
      "best school in Siem Reap",
      "school near Prasat Bakong",
      "friendly school Siem Reap",
      "quality education Cambodia",
      ...keywords,
    ],
    alternates: { canonical: path },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: site.name,
      title: fullTitle,
      description,
      url,
      images: [{ url: imageUrl, alt: imageAlt ?? title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}
