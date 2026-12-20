import { site } from "@/data/site";

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "School",
      "@id": `${site.url}/#school`,
      name: site.name,
      url: site.url,
      logo: `${site.url}${site.logo}`,
      image: `${site.url}/images/home/home-hero-campus.webp`,
      description: site.description,
      foundingDate: "2013",
      email: site.email,
      telephone: "+855882299472",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Kouk Thnout Village, Kandaek Commune, Prasat Bakong District",
        addressLocality: "Siem Reap",
        addressCountry: "KH",
      },
      hasMap: site.directionsUrl,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: site.url,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#school` },
    },
  ],
};

export function JsonLd() {
  return <script type="application/ld+json">{JSON.stringify(graph)}</script>;
}
