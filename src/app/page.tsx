import type { Metadata } from "next";
import { listProducts } from "@/features/catalog/infrastructure/container";
import { HeroSection } from "@/components/home/HeroSection";
import { PadariaSection } from "@/components/home/PadariaSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { CatalogSection } from "@/components/home/CatalogSection";
import { AboutSection } from "@/components/home/AboutSection";
import { LocationSection } from "@/components/home/LocationSection";
import { ContactSection } from "@/components/home/ContactSection";
import { siteConfig } from "@/config/site";
import { organizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: siteConfig.tagline,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

interface HomePageProps {
  searchParams: Promise<{ categoria?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const [allProducts, { categoria }] = await Promise.all([listProducts.execute(), searchParams]);

  const bakeryProducts = allProducts.filter((product) => product.categorySlug === "padaria-e-confeitaria");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} />

      <HeroSection />
      <CategoriesSection />
      <PadariaSection bakeryProducts={bakeryProducts} />
      <CatalogSection products={allProducts} initialCategory={categoria} />
      <AboutSection />
      <LocationSection />
      <ContactSection />
    </>
  );
}
