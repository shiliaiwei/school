import type { MetadataRoute } from "next";
import { routes, site } from "@/data/site";

const priorities: Record<string, number> = {
  "/": 1,
  "/admissions": 0.95,
  "/academics": 0.95,
  "/book-tour": 0.9,
  "/about": 0.85,
  "/contact": 0.85,
  "/campus-view": 0.8,
  "/student-life": 0.75,
  "/library": 0.7,
  "/shop": 0.7,
  "/news": 0.65,
  "/key-stages": 0.85,
  "/school-calendar": 0.8,
  "/facilities-partnerships": 0.75,
  "/policy": 0.6,
  "/privacy": 0.6,
  "/news/academic-year-2026": 0.6,
  "/news/computer-stem-learning-lab": 0.6,
  "/news/reading-outreach": 0.6,
  "/news/school-story": 0.6,
  "/news/events": 0.65,
};

const images: Record<string, string> = {
  "/": "/images/home/cover-walk-school.webp",
  "/about": "/images/about/about-classroom.webp",
  "/academics": "/images/academics/academics-children.webp",
  "/admissions": "/images/campus/campus-welcome.webp",
  "/student-life": "/images/student-life/student-life-sport.webp",
  "/news": "/images/news/news-academic-year.webp",
  "/contact": "/images/campus/campus-welcome.webp",
  "/book-tour": "/images/book-tour/book-tour-welcome.webp",
  "/campus-view": "/images/campus/campus-main.webp",
  "/shop": "/images/shop/shop-hero.webp",
  "/library": "/images/library/library-hero.webp",
  "/policy": "/images/campus/campus-welcome.webp",
  "/privacy": "/images/campus/campus-welcome.webp",
  "/school-calendar": "/images/news/news-academic-year.webp",
  "/key-stages": "/images/academics/academics-secondary.webp",
  "/facilities-partnerships": "/images/campus/campus-main.webp",
  "/news/academic-year-2026": "/images/news/news-academic-year.webp",
  "/news/computer-stem-learning-lab": "/images/news/news-computer-lab.webp",
  "/news/reading-outreach": "/images/news/news-reading-outreach.webp",
  "/news/school-story": "/images/news/news-reading-outreach.webp",
  "/news/events": "/images/news/news-academic-year.webp",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-21T00:00:00+07:00");
  return routes.map((route) => ({
    url: `${site.url}${route === "/" ? "" : route}`,
    lastModified,
    changeFrequency: route === "/" || route === "/news" ? "weekly" : "monthly",
    priority: priorities[route] ?? 0.7,
    images: [`${site.url}${images[route]}`],
  }));
}
