import type { Metadata } from "next";
import { ShopExplorer } from "@/components/ShopExplorer";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";

export const metadata: Metadata = { title: "School Shop | Uniform and Learning Equipment", description: "SNP school shop: uniform, tie, belt, backpack, books, art, science, sport and daily school equipment. Ask the school office.", alternates: { canonical: "/shop" } };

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
