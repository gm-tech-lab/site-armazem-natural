import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { PRODUCT_CATEGORIES } from "@/features/catalog/domain/entities/product-category";
import { CATEGORY_ICON_MAP } from "@/features/catalog/presentation/components/CategoryIcon";

export function CategoriesSection() {
  return (
    <Section id="categorias" padding="lg" className="scroll-mt-36" fullHeight>
      <div className="text-center mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-secondary-deep">Explore nossas seções</span>
        <Heading as="h2" size="lg" className="text-primary mt-2">
          Categorias Selecionadas
        </Heading>
      </div>
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {PRODUCT_CATEGORIES.map((category) => {
          const Icon = CATEGORY_ICON_MAP[category.slug];
          return (
            <li key={category.slug}>
              <Link
                href={`/?categoria=${category.slug}#produtos`}
                className="group flex flex-col items-center gap-2 text-center rounded-2xl bg-neutral-bg p-6 h-full transition-all duration-200 hover:bg-white hover:shadow-md"
              >
                <span className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon fontSize="medium" />
                </span>
                <span className="font-headline text-sm font-semibold text-stone-800">{category.name}</span>
                <span className="text-xs text-stone-500 line-clamp-2">{category.description}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
