import type { ProductCategorySlug } from "@/features/catalog/domain/entities/product-category";

export type ProductAvailability = "em-estoque" | "sob-encomenda" | "sob-consulta";

export interface Product {
  slug: string;
  name: string;
  categorySlug: ProductCategorySlug;
  shortDescription: string;
  description: string;
  highlights: string[];
  /** Preço em BRL. Opcional — nem todo produto tem preço público ainda. */
  priceInBRL?: number;
  /** Unidade de venda associada ao preço, ex.: "100g", "unidade", "900g". */
  priceUnit?: string;
  availability?: ProductAvailability;
  /** Selo curto de destaque no card, ex.: "Mais Pedido". Opcional. */
  badge?: string;
  imageUrl?: string | null;
  relatedSlugs?: string[];
}
