import type { Product } from "@/features/catalog/domain/entities/product";
import type {
  ProductRepository,
  ProductSearchFilters,
} from "@/features/catalog/domain/repositories/product-repository";
import { PRODUCTS } from "@/features/catalog/infrastructure/data/products.data";
import { matchesQuery } from "@/lib/search";

/**
 * Implementação local/em memória de `ProductRepository`, usada como fonte
 * de dados da primeira versão do site. Componentes de apresentação
 * dependem apenas da interface — trocar para uma API/CMS é implementar uma
 * nova classe e apontar `container.ts` para ela.
 */
export class LocalProductRepository implements ProductRepository {
  async findAll(): Promise<Product[]> {
    return [...PRODUCTS];
  }

  async findBySlug(slug: string): Promise<Product | null> {
    return PRODUCTS.find((product) => product.slug === slug) ?? null;
  }

  async search(filters: ProductSearchFilters): Promise<Product[]> {
    return PRODUCTS.filter((product) => {
      const matchesCategory = filters.categorySlug ? product.categorySlug === filters.categorySlug : true;
      const matchesSearch = filters.query ? matchesQuery(product, filters.query) : true;
      return matchesCategory && matchesSearch;
    });
  }
}
