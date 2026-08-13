import type { Product } from "@/features/catalog/domain/entities/product";
import type { ProductCategorySlug } from "@/features/catalog/domain/entities/product-category";

export interface ProductSearchFilters {
  query?: string;
  categorySlug?: ProductCategorySlug;
}

/**
 * Contrato de acesso ao catálogo. A camada de apresentação depende apenas
 * desta interface — hoje só existe `LocalProductRepository` (array em
 * memória), mas trocar por uma API/CMS no futuro significa implementar uma
 * nova classe e apontar `infrastructure/container.ts` para ela, sem tocar
 * em nenhuma página ou componente visual.
 */
export interface ProductRepository {
  findAll(): Promise<Product[]>;
  findBySlug(slug: string): Promise<Product | null>;
  search(filters: ProductSearchFilters): Promise<Product[]>;
}
