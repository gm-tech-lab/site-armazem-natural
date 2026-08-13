import { siteConfig } from "@/config/site";
import type { Product } from "@/features/catalog/domain/entities/product";
import { getCategoryBySlug } from "@/features/catalog/domain/entities/product-category";

/**
 * Uma entidade GroceryStore por loja física — schema.org modela cada
 * LocalBusiness/subtipo como um único endereço. Antes, as duas lojas
 * (Jardim Central e Vila Aurora) dividiam um único array de endereços
 * dentro de uma só entidade, o que o Google não associa corretamente a
 * dois Perfis da Empresa distintos. Uma entidade por loja resolve isso.
 */
export function organizationJsonLd() {
  return siteConfig.locations.map((location) => ({
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: `${siteConfig.name} - ${location.label}`,
    url: siteConfig.url,
    description: siteConfig.description,
    telephone: `+${siteConfig.whatsapp.e164}`,
    email: siteConfig.email,
    priceRange: "$$",
    sameAs: [siteConfig.instagram.url, siteConfig.facebook.url],
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      addressCountry: "BR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "08:00",
        closes: "13:00",
      },
    ],
  }));
}

export function breadcrumbJsonLd(items: { label: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${siteConfig.url}${item.href}`,
    })),
  };
}

export function productJsonLd(product: Product) {
  const category = getCategoryBySlug(product.categorySlug);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    category: category?.name,
    url: `${siteConfig.url}/produtos/${product.slug}`,
    ...(product.imageUrl ? { image: `${siteConfig.url}${product.imageUrl}` } : {}),
    ...(product.priceInBRL
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "BRL",
            price: product.priceInBRL,
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}
