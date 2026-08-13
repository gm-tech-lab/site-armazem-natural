import type { Product } from "@/features/catalog/domain/entities/product";
import type {
  ProductRepository,
  ProductSearchFilters,
} from "@/features/catalog/domain/repositories/product-repository";

/** Cobre busca por texto, filtro por categoria, ou os dois combinados. */
export class SearchProducts {
  constructor(private readonly repository: ProductRepository) {}

  execute(filters: ProductSearchFilters): Promise<Product[]> {
    return this.repository.search(filters);
  }
}
