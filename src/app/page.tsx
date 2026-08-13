import type { Metadata } from "next";
import { listProducts } from "@/features/catalog/infrastructure/container";
import { HeroSection } from "@/components/home/HeroSection";
import { PadariaSection } from "@/components/home/PadariaSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { CatalogSection } from "@/components/home/CatalogSection";
import { AboutSection } from "@/components/home/AboutSection";
import { LocationSection } from "@/components/home/LocationSection";
import { FaqSection } from "@/components/home/FaqSection";
import { ContactSection } from "@/components/home/ContactSection";
import { siteConfig } from "@/config/site";
import { organizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: siteConfig.tagline,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

// Sem `searchParams` aqui de propósito: a categoria do filtro (`?categoria=`)
// é lida no cliente, dentro de `CatalogSection`, para a Home poder ser
// pré-renderizada como página estática (era renderizada dinamicamente a
// cada request só por causa desse parâmetro, mesmo o filtro já rodando
// 100% no cliente).
export default async function HomePage() {
  const allProducts = await listProducts.execute();
  const bakeryProducts = allProducts.filter((product) => product.categorySlug === "padaria-e-confeitaria");

  return (
    <>
      {organizationJsonLd().map((entry, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entry) }} />
      ))}

      <HeroSection />
      <CategoriesSection />
      <PadariaSection bakeryProducts={bakeryProducts} />
      <CatalogSection products={allProducts} />
      <AboutSection />
      <LocationSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
