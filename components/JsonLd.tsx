import { routes, site } from "@/data/site";

const pageNames: Record<string, string> = {
  "/": "SNP International School Siem Reap",
  "/about": "About SNP International School Siem Reap",
  "/academics": "Academics Kindergarten to Grade 12",
  "/admissions": "Admissions and Enrollment",
  "/student-life": "Student Life",
  "/news": "News and Events",
  "/contact": "Contact SNP International School Siem Reap",
  "/book-tour": "Book a School Tour in Siem Reap",
  "/campus-view": "Campus View in Prasat Bakong Siem Reap",
  "/shop": "School Shop Uniform and Equipment",
  "/library": "School Library",
  "/school-policy": "School Policy",
  "/school-privacy": "School Privacy Policy",
  "/website-terms": "Website Terms of Service",
  "/website-privacy": "Website Privacy Policy",
  "/school-calendar": "School Academic Calendar",
  "/key-stages": "Key Stages Curriculum",
  "/facilities-partnerships": "Facilities and Partnerships",
};

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["School", "EducationalOrganization"],
      "@id": `${site.url}/#school`,
      name: site.name,
      alternateName: ["SNPIS", "SNP School Siem Reap"],
      slogan: "Embrace, Encourage, Empower",
      url: site.url,
      logo: `${site.url}/favicon.png`,
      image: `${site.url}/images/home/cover-walk-school.webp`,
      description: site.description,
      foundingDate: "2013",
      email: site.email,
      telephone: "+855882299472",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kouk Thnout Village, Kandaek Commune, Prasat Bakong District",
        addressLocality: "Siem Reap",
        addressRegion: "Siem Reap",
        addressCountry: "KH",
      },
      areaServed: [
        { "@type": "City", name: "Siem Reap" },
        { "@type": "AdministrativeArea", name: "Prasat Bakong" },
        { "@type": "Country", name: "Cambodia" },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+855882299472",
          email: site.email,
          contactType: "admissions",
          areaServed: "KH",
          availableLanguage: ["en", "km"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+85593466578",
          contactType: "customer service",
          areaServed: "KH",
          availableLanguage: ["en", "km"],
        },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "07:30",
          closes: "17:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Saturday",
          opens: "08:00",
          closes: "12:00",
        },
      ],
      hasMap: site.directionsUrl,
      knowsLanguage: ["en", "km"],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SNP International School Programs",
        itemListElement: [
          "Kindergarten",
          "Primary School Grades 1-6",
          "Secondary School Grades 7-12",
          "Children English Program",
          "General English A1-C1",
          "Khmer Language",
          "Computer Skills",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "EducationalOccupationalProgram", name, provider: { "@id": `${site.url}/#school` } },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      alternateName: "SNPIS",
      url: site.url,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#school` },
      about: { "@id": `${site.url}/#school` },
    },
    {
      "@type": "ItemList",
      "@id": `${site.url}/#sitelinks`,
      name: "SNP International School Siem Reap main pages",
      itemListElement: [
        ["Admissions and Enrollment", "/admissions"],
        ["Kindergarten to Grade 12 Academics", "/academics"],
        ["Book a School Tour", "/book-tour"],
        ["About Our School", "/about"],
        ["Campus View", "/campus-view"],
        ["Contact", "/contact"],
      ].map(([name, route], index) => ({
        "@type": "SiteNavigationElement",
        position: index + 1,
        name,
        url: `${site.url}${route}`,
      })),
    },
    ...routes.map((route) => ({
      "@type": "WebPage",
      "@id": `${site.url}${route === "/" ? "" : route}#webpage`,
      url: `${site.url}${route === "/" ? "" : route}`,
      name: pageNames[route],
      isPartOf: { "@id": `${site.url}/#website` },
      about: { "@id": `${site.url}/#school` },
      inLanguage: "en",
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "SNP International School Siem Reap", item: site.url },
          ...(route === "/"
            ? []
            : [{ "@type": "ListItem", position: 2, name: pageNames[route], item: `${site.url}${route}` }]),
        ],
      },
    })),
  ],
};

export function JsonLd() {
  return <script type="application/ld+json">{JSON.stringify(graph)}</script>;
}
