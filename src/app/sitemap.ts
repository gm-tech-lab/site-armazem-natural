import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { PRODUCTS } from "@/features/catalog/infrastructure/data/products.data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteConfig.url}/`, changeFrequency: "weekly", priority: 1 },
  ];

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => {
    // Produtos sem preço/foto ainda são conteúdo ilustrativo (aguardando
    // confirmação do cliente) — prioridade mais baixa até serem completados.
    const isComplete = product.priceInBRL !== undefined && Boolean(product.imageUrl);
    return {
      url: `${siteConfig.url}/produtos/${product.slug}`,
      changeFrequency: isComplete ? "weekly" : "monthly",
      priority: isComplete ? 0.7 : 0.4,
    };
  });

  return [...staticRoutes, ...productRoutes];
}
