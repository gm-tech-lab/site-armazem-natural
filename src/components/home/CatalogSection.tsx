import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { ProductsSection } from "@/features/catalog/presentation/components/ProductsSection";
import type { Product } from "@/features/catalog/domain/entities/product";

interface CatalogSectionProps {
  products: Product[];
  initialCategory?: string;
}

export function CatalogSection({ products, initialCategory }: CatalogSectionProps) {
  return (
    <Section id="produtos" padding="lg" className="scroll-mt-36" fullHeight>
      <div className="text-center mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-secondary">Nosso catálogo</span>
        <Heading as="h2" size="lg" className="text-primary mt-2">
          Produtos
        </Heading>
        <p className="text-stone-600 max-w-xl mx-auto mt-2">
          Filtre por categoria ou destaques, adicione ao carrinho e finalize seu pedido pelo WhatsApp.
        </p>
      </div>
      <ProductsSection key={initialCategory ?? "todos"} products={products} initialCategory={initialCategory} />
    </Section>
  );
}
