import type { Metadata } from "next";
import Link from "next/link";
import { CardGrid, CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";
import { libraryCards, libraryQuiet } from "@/data/content";
import { LibraryExplorer } from "@/components/LibraryExplorer";

export const metadata: Metadata = { title: "Library | Read, Learn, Study, Discover", description: "SNP International School library in Siem Reap: quiet reading, English and Khmer books, study corner, research and discovery activities.", alternates: { canonical: "/library" } };

export default function LibraryPage() {
  return (
    <>
      <PageHero
        kicker="SNP Library"
        title="Read. Imagine. Grow."
        text="A calm place for children to love books and learning."
        image="/images/library/library-hero.webp"
        alt="SNP school library"
      />
      <Section>
        <SectionHeading kicker="Explore Activities" title="Read. Learn. Study. Discover." text="Tap an activity to explore library life at SNP." />
        <LibraryExplorer />
      </Section>
      <Section tone="ice">
        <SectionHeading title="Books for reading, study, homework and discovery." />
        <CardGrid cards={libraryCards} />
        <div className="library-note">
          <strong>Visit our library</strong>
          Parents can see library during school tour.
          <p><Link prefetch scroll className="button button-green" href="/book-tour">Book a Tour</Link></p>
        </div>
      </Section>
      <Section tone="ice">
        <SectionHeading
          kicker="Quiet. Read. Imagine."
          title="Library is not a shop."
          text="Nothing to buy here. A quiet place to read, research and imagine."
        />
        <CardGrid cards={libraryQuiet} />
      </Section>
      <CtaBand />
    </>
  );
}
