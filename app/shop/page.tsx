import { pageMetadata } from "@/lib/seo";
import { ShopExplorer } from "@/components/ShopExplorer";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";

export const metadata = pageMetadata({ title: "School Uniform and Equipment Shop in Siem Reap", description: "SNP International School shop in Siem Reap: boys and girls uniform, backpack, books, art, science, sport and daily school equipment. Ask the school office.", path: "/shop", keywords: ["school uniform Siem Reap", "school shop Cambodia"], image: "/images/shop/shop-hero.webp" });

export default function ShopPage() {
  return (
    <>
      <PageHero
        kicker="SNP Shop"
        title="Everything for school."
        text="Uniform, backpack, books, shoes and learning equipment. Buy at the school office."
        image="/images/shop/shop-hero.webp"
        alt="SNP school shop"
      />
      <Section>
        <SectionHeading kicker="School Shop" title="Choose by category." text="Tap a product to view material, made and design detail." />
        <ShopExplorer />
      </Section>
      <CtaBand />
    </>
  );
}
