import type { Product } from "@/features/catalog/domain/entities/product";
import type { ProductRepository } from "@/features/catalog/domain/repositories/product-repository";

export class ListProducts {
  constructor(private readonly repository: ProductRepository) {}

  execute(): Promise<Product[]> {
    return this.repository.findAll();
  }
}
