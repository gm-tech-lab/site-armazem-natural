import React from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProductCard } from "@/features/catalog/presentation/components/ProductCard";
import type { Product } from "@/features/catalog/domain/entities/product";

interface ProductGridProps {
  products: Product[];
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  if (products.length === 0) {
    return (
      <EmptyState
        title="Nenhum produto encontrado"
        description="Tente outra busca ou escolha outra categoria. Se preferir, fale direto com a nossa equipe pelo WhatsApp."
      />
    );
  }

  return (
    <ul className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6" aria-label="Lista de produtos">
      {products.map((product) => (
        <li key={product.slug}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
};
