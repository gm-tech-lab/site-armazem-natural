import React from "react";
import { ProductCard } from "@/features/catalog/presentation/components/ProductCard";
import type { Product } from "@/features/catalog/domain/entities/product";

interface RelatedProductsProps {
  products: Product[];
}

export const RelatedProducts: React.FC<RelatedProductsProps> = ({ products }) => {
  if (products.length === 0) return null;

  return (
    <div>
      <h2 className="font-headline text-2xl font-semibold text-primary mb-6">Produtos relacionados</h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" aria-label="Produtos relacionados">
        {products.map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </div>
  );
};
