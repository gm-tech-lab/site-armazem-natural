import type { Product } from "@/features/catalog/domain/entities/product";

const DIACRITICS_PATTERN = new RegExp("[\\u0300-\\u036f]", "g");

export function normalize(value: string): string {
  return value.toLowerCase().normalize("NFD").replace(DIACRITICS_PATTERN, "");
}

export function matchesQuery(product: Product, query: string): boolean {
  const normalizedQuery = normalize(query);
  return (
    normalize(product.name).includes(normalizedQuery) ||
    normalize(product.shortDescription).includes(normalizedQuery) ||
    normalize(product.description).includes(normalizedQuery)
  );
}
