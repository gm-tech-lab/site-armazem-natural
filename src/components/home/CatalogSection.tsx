"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { ProductsSection } from "@/features/catalog/presentation/components/ProductsSection";
import type { Product } from "@/features/catalog/domain/entities/product";

interface CatalogSectionProps {
  products: Product[];
}

/**
 * Lê `?categoria=` no cliente (em vez de via `searchParams` no server, em
 * `page.tsx`) para a Home poder ser pré-renderizada como página estática —
 * precisa do próprio Suspense por causa do `useSearchParams`, ver
 * https://nextjs.org/docs/app/api-reference/functions/use-search-params
 */
function CategoryAwareProducts({ products }: { products: Product[] }) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("categoria") ?? undefined;
  return <ProductsSection key={initialCategory ?? "todos"} products={products} initialCategory={initialCategory} />;
}

export function CatalogSection({ products }: CatalogSectionProps) {
  return (
    <Section id="produtos" padding="lg" className="scroll-mt-36" fullHeight>
      <div className="text-center mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-secondary-deep">Nosso catálogo</span>
        <Heading as="h2" size="lg" className="text-primary mt-2">
          Produtos
        </Heading>
        <p className="text-stone-600 max-w-xl mx-auto mt-2">
          Filtre por categoria ou destaques, adicione ao carrinho e finalize seu pedido pelo WhatsApp.
        </p>
      </div>
      <Suspense fallback={<ProductsSection products={products} />}>
        <CategoryAwareProducts products={products} />
      </Suspense>
    </Section>
  );
}
