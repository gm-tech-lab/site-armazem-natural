import { BakeryShowcase } from "@/features/catalog/presentation/components/BakeryShowcase";
import type { Product } from "@/features/catalog/domain/entities/product";

interface PadariaSectionProps {
  bakeryProducts: Product[];
}

export function PadariaSection({ bakeryProducts }: PadariaSectionProps) {
  if (bakeryProducts.length === 0) return null;

  return (
    <section id="padaria" className="relative isolate overflow-hidden min-h-[calc(100svh-9rem)] scroll-mt-36 bg-white">
      <BakeryShowcase products={bakeryProducts} />
    </section>
  );
}
