import { siteConfig } from "@/config/site";
import type { Product } from "@/features/catalog/domain/entities/product";
import { getCategoryBySlug } from "@/features/catalog/domain/entities/product-category";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    telephone: `+${siteConfig.whatsapp.e164}`,
    email: siteConfig.email,
    sameAs: [siteConfig.instagram.url, siteConfig.facebook.url],
    address: siteConfig.locations.map((location) => ({
      "@type": "PostalAddress",
      streetAddress: location.address,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      addressCountry: "BR",
    })),
  };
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
