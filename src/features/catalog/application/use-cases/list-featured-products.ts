import type { Product } from "@/features/catalog/domain/entities/product";
import type { ProductRepository } from "@/features/catalog/domain/repositories/product-repository";

/** Produtos com `badge` definido (ex.: "Mais Pedido") — usados na vitrine de destaques. */
export class ListFeaturedProducts {
  constructor(private readonly repository: ProductRepository) {}

  async execute(): Promise<Product[]> {
    const products = await this.repository.findAll();
    return products.filter((product) => Boolean(product.badge));
  }
}
