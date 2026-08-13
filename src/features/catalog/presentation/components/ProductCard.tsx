"use client";

import React, { useState } from "react";
import Link from "next/link";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import CheckIcon from "@mui/icons-material/Check";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatPriceBRL } from "@/lib/format";
import { getCategoryBySlug } from "@/features/catalog/domain/entities/product-category";
import type { Product } from "@/features/catalog/domain/entities/product";
import { useCart } from "@/features/cart/presentation/CartContext";
import { trackEvent } from "@/lib/analytics";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);
  const category = getCategoryBySlug(product.categorySlug);

  function handleAdd() {
    addItem({
      productSlug: product.slug,
      name: product.name,
      priceInBRL: product.priceInBRL,
      priceUnit: product.priceUnit,
      imageUrl: product.imageUrl,
    });
    trackEvent("add_to_cart", {
      product_slug: product.slug,
      category: product.categorySlug,
      has_price: product.priceInBRL !== undefined,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  }

  return (
    <article className="group flex flex-col h-full bg-surface border border-stone-200 rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5">
      <Link href={`/produtos/${product.slug}`} className="relative aspect-[4/3] block bg-primary/5 overflow-hidden">
        <OptimizedImage
          src={product.imageUrl}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
          containerClassName="w-full h-full"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-1.5 right-1.5 sm:top-3 sm:right-3 bg-secondary text-white text-[9px] sm:text-[11px] font-bold uppercase tracking-wide px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full shadow-sm">
            {product.badge}
          </span>
        )}
      </Link>

      <div className="flex flex-col flex-1 p-2 sm:p-4 gap-1 sm:gap-2">
        {category && <Badge variant="tertiary" className="!hidden sm:!inline-flex">{category.name}</Badge>}

        <h3 className="font-headline text-xs sm:text-base font-semibold leading-snug line-clamp-2 sm:line-clamp-none">
          <Link href={`/produtos/${product.slug}`} className="text-stone-800 hover:text-primary transition-colors">
            {product.name}
          </Link>
        </h3>

        <p className="hidden sm:block text-sm text-stone-500 line-clamp-2 flex-1">{product.shortDescription}</p>

        <div className="flex items-center justify-between gap-2 sm:gap-3 pt-1 sm:pt-2 mt-auto sm:mt-0">
          <span className="text-xs sm:text-sm font-bold text-primary">
            {product.priceInBRL !== undefined ? (
              <>
                {formatPriceBRL(product.priceInBRL)}
                {product.priceUnit && <span className="text-[10px] sm:text-xs font-normal text-stone-400"> /{product.priceUnit}</span>}
              </>
            ) : (
              <span className="text-stone-500 font-medium text-[11px] sm:text-sm">Consulte</span>
            )}
          </span>

          <Button
            variant={justAdded ? "secondary" : "primary"}
            size="sm"
            onClick={handleAdd}
            className="!px-2 sm:!px-3.5"
            leftIcon={justAdded ? <CheckIcon fontSize="small" /> : <AddShoppingCartIcon fontSize="small" />}
            aria-label={`Adicionar ${product.name} ao pedido`}
          >
            <span className="hidden sm:inline">{justAdded ? "Adicionado" : "Adicionar"}</span>
          </Button>
        </div>
      </div>
    </article>
  );
};
