export type NewsArticle = {
  slug: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  body: string[];
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "academic-year-2026",
    category: "School News",
    date: "Sep 1, 2026",
    title: "Inauguration of Academic Year 2026",
    summary: "SNP officially opens academic year 2026 with a celebratory ceremony.",
    image: "/images/news/news-academic-year.webp",
    alt: "SNP academic year opening",
    body: [
      "SNP International School opens the academic year with students, teachers and families together on campus.",
      "The new year begins with clear routines, caring teachers and a strong focus on quality education, English, Khmer and character.",
      "Parents who want to learn more about programs and enrollment can visit the school office or book a campus tour.",
    ],
  },
  {
    slug: "computer-stem-learning-lab",
    category: "Learning",
    date: "Aug 15, 2026",
    title: "New Computer and STEM Learning Lab",
    summary: "A new 30 workstation computer lab for digital learning.",
    image: "/images/news/news-computer-lab.webp",
    alt: "SNP computer learning",
    body: [
      "SNP students learn computer skills through typing, office tools, coding basics and internet safety.",
      "The computer and STEM learning lab gives students a practical place to create, solve problems and build confidence with technology.",
      "Digital learning supports classroom study and helps prepare students for further education and future work.",
    ],
  },
  {
    slug: "reading-outreach",
    category: "Community",
    date: "Jul 28, 2026",
    title: "Reading Outreach Reaches Over 300 Children",
    summary: "Student volunteers distribute bilingual books across rural Siem Reap villages.",
    image: "/images/news/news-reading-outreach.webp",
    alt: "SNP reading outreach",
    body: [
      "Reading helps children build language, imagination and confidence. SNP student volunteers share bilingual books with children in rural Siem Reap villages.",
      "The outreach encourages families and young readers to enjoy stories in English and Khmer.",
      "It is one simple way SNP students learn kindness, service and responsibility in their community.",
    ],
  },
];

export const schoolEvents = [
  { date: "Oct 5, 2026", title: "Cambodia Cultural Day", text: "Khmer tradition, dance and art by SNP students and teachers." },
  { date: "Nov 15, 2026", title: "Annual Awards Ceremony", text: "Celebrate academic excellence at SNP Main Hall, Siem Reap." },
  { date: "Dec 6, 2026", title: "Open Day and School Tour", text: "Visit SNP, meet teachers, learn about enrollment 2027." },
];
