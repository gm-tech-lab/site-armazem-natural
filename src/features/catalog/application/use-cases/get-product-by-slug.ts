import type { Product } from "@/features/catalog/domain/entities/product";
import type { ProductRepository } from "@/features/catalog/domain/repositories/product-repository";

export class GetProductBySlug {
  constructor(private readonly repository: ProductRepository) {}

  execute(slug: string): Promise<Product | null> {
    return this.repository.findBySlug(slug);
  }
}
