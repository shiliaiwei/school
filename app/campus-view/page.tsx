import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, Facts, PageHero, Section, SectionHeading } from "@/components/Sections";
import { campusGallery } from "@/data/content";
import { site } from "@/data/site";

export const metadata = pageMetadata({ title: "School Campus in Prasat Bakong, Siem Reap", description: "View SNP International School Trapeang Tim Campus in Prasat Bakong, Siem Reap, Cambodia. Campus photos, address and directions.", path: "/campus-view", keywords: ["school campus Siem Reap", "Prasat Bakong school"], image: "/images/campus/campus-main.webp" });

export default function CampusViewPage() {
  return (
    <>
      <PageHero
        kicker="Campus View"
        title="Trapeang Tim Campus."
        text="Our flagship campus in Prasat Bakong, Siem Reap, since 2013."
        image="/images/campus/campus-main.webp"
        alt="SNP campus"
      />
      <Section>
        <div className="gallery">
          {campusGallery.map((item) => (
            <figure key={item.src}>
              <div className="gallery-media">
                <Image quality={92} src={item.src} alt={item.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
      <Section tone="ice">
        <SectionHeading kicker="Visit Us" title="Embrace, Encourage, Empower" />
        <p className="lead" style={{ maxWidth: 760, margin: "0 auto", textAlign: "left" }}>
          Trapeang Thim / Kouk Thnout Village, Kandaek Commune, Prasat Bakong District, Siem Reap Province, Cambodia.
        </p>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Facts items={["Open 8:00 AM - 7:30 PM", "English + Khmer", "Computer Lab"]} />
        </div>
        <p style={{ textAlign: "left", marginTop: 32 }}>
          <a className="button button-outline" href={site.directionsUrl} target="_blank" rel="noreferrer">Get Directions</a>{" "}
          <Link prefetch scroll className="button button-green" href="/book-tour">Book a Tour</Link>
        </p>
      </Section>
      <CtaBand />
    </>
  );
}
