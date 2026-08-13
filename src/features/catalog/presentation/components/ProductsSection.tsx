"use client";

import React, { useEffect, useMemo, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import { ProductGrid } from "@/features/catalog/presentation/components/ProductGrid";
import { ProductsSidebarFilter, type ProductsFilterOption } from "@/features/catalog/presentation/components/ProductsSidebarFilter";
import { CATEGORY_ICON_MAP } from "@/features/catalog/presentation/components/CategoryIcon";
import { PRODUCT_CATEGORIES, getCategoryBySlug } from "@/features/catalog/domain/entities/product-category";
import { Button } from "@/components/ui/Button";
import { matchesQuery } from "@/lib/search";
import { trackEvent } from "@/lib/analytics";
import type { Product } from "@/features/catalog/domain/entities/product";

const PAGE_SIZE = 9;

const FILTER_OPTIONS: ProductsFilterOption[] = [
  { value: "todos", label: "Todos os produtos" },
  { value: "destaques", label: "Destaques e ofertas" },
  ...PRODUCT_CATEGORIES.map((category) => ({
    value: category.slug,
    label: category.name,
    icon: CATEGORY_ICON_MAP[category.slug],
  })),
];

interface ProductsSectionProps {
  products: Product[];
  initialCategory?: string;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({ products, initialCategory }) => {
  const isValidInitial = initialCategory === "destaques" || Boolean(initialCategory && getCategoryBySlug(initialCategory));
  const initialFilter = isValidInitial && initialCategory ? initialCategory : "todos";
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    let list = products;
    if (activeFilter === "destaques") {
      list = list.filter((product) => Boolean(product.badge));
    } else if (activeFilter !== "todos") {
      list = list.filter((product) => product.categorySlug === activeFilter);
    }
    if (query.trim()) {
      list = list.filter((product) => matchesQuery(product, query));
    }
    return list;
  }, [products, activeFilter, query]);

  const visibleProducts = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  useEffect(() => {
    if (!query.trim()) return;
    const timer = window.setTimeout(() => {
      trackEvent("product_search", { termo_busca: query.trim(), resultados_count: filtered.length });
    }, 600);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- só dispara quando o texto muda, não a cada re-filtro
  }, [query]);

  function handleFilterChange(value: string) {
    setActiveFilter(value);
    setVisibleCount(PAGE_SIZE);
    trackEvent("category_filter", { categoria_slug: value });
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-[220px_1fr]">
      <ProductsSidebarFilter options={FILTER_OPTIONS} active={activeFilter} onChange={handleFilterChange} />

      <div className="flex flex-col gap-6">
        <div className="relative w-full max-w-md">
          <label htmlFor="busca-produtos" className="sr-only">
            Buscar produtos
          </label>
          <SearchIcon
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400"
            fontSize="small"
          />
          <input
            type="search"
            id="busca-produtos"
            value={query}
            onChange={(event) => handleQueryChange(event.target.value)}
            placeholder="Buscar por nome ou descrição..."
            className="h-10 w-full rounded-full border border-stone-200 bg-surface pl-10 pr-4 text-sm text-stone-800 placeholder:text-stone-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          />
        </div>

        <p aria-live="polite" className="text-sm text-stone-500">
          {filtered.length} {filtered.length === 1 ? "produto encontrado" : "produtos encontrados"}
        </p>

        <ProductGrid products={visibleProducts} />

        {hasMore && (
          <div className="flex justify-center pt-2">
            <Button type="button" variant="outline" onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}>
              Carregar mais
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
