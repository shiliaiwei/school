import type { Metadata } from "next";
import { ShopExplorer } from "@/components/ShopExplorer";
import { CtaBand, PageHero, Section, SectionHeading } from "@/components/Sections";
import { Uniform3D } from "@/components/Uniform3D";

export const metadata: Metadata = { title: "Shop" };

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
        <Uniform3D />
      </Section>
      <CtaBand />
    </>
  );
}
