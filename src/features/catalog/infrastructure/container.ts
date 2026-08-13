import { LocalProductRepository } from "@/features/catalog/infrastructure/repositories/local-product-repository";
import { ListProducts } from "@/features/catalog/application/use-cases/list-products";
import { GetProductBySlug } from "@/features/catalog/application/use-cases/get-product-by-slug";
import { SearchProducts } from "@/features/catalog/application/use-cases/search-products";
import { ListFeaturedProducts } from "@/features/catalog/application/use-cases/list-featured-products";

/**
 * Composição das dependências do catálogo. Trocar a origem dos dados no
 * futuro (API, CMS, banco) significa editar apenas esta linha — nenhuma
 * página ou componente de apresentação conhece `LocalProductRepository`.
 */
const productRepository = new LocalProductRepository();

export const listProducts = new ListProducts(productRepository);
export const getProductBySlug = new GetProductBySlug(productRepository);
export const searchProducts = new SearchProducts(productRepository);
export const listFeaturedProducts = new ListFeaturedProducts(productRepository);
