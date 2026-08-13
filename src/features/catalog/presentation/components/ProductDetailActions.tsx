"use client";

import React, { useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { Button } from "@/components/ui/Button";
import { LinkButton } from "@/components/ui/LinkButton";
import { useCart } from "@/features/cart/presentation/CartContext";
import { buildWhatsAppLink } from "@/config/site";
import { trackEvent } from "@/lib/analytics";
import type { Product } from "@/features/catalog/domain/entities/product";

interface ProductDetailActionsProps {
  product: Product;
}

export const ProductDetailActions: React.FC<ProductDetailActionsProps> = ({ product }) => {
  const { addItem, openCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  function handleAdd() {
    addItem(
      {
        productSlug: product.slug,
        name: product.name,
        priceInBRL: product.priceInBRL,
        priceUnit: product.priceUnit,
        imageUrl: product.imageUrl,
      },
      quantity,
    );
    trackEvent("add_to_cart", {
      product_slug: product.slug,
      category: product.categorySlug,
      has_price: product.priceInBRL !== undefined,
      quantity,
    });
    setJustAdded(true);
    setQuantity(1);
    window.setTimeout(() => setJustAdded(false), 2200);
  }

  const whatsAppMessage = `Olá! Tenho interesse no produto "${product.name}" e gostaria de mais informações.`;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 border border-stone-200 rounded-full">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Diminuir quantidade"
            className="w-10 h-10 rounded-full flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <RemoveIcon fontSize="small" />
          </button>
          <span className="text-base font-semibold text-stone-800 w-8 text-center tabular-nums">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((q) => q + 1)}
            aria-label="Aumentar quantidade"
            className="w-10 h-10 rounded-full flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <AddIcon fontSize="small" />
          </button>
        </div>

        <Button
          variant="primary"
          size="lg"
          leftIcon={<AddShoppingCartIcon fontSize="small" />}
          onClick={handleAdd}
          className="flex-1 justify-center min-w-[200px]"
        >
          Adicionar ao pedido
        </Button>
      </div>

      {justAdded && (
        <p role="status" className="flex items-center gap-2 text-sm font-medium text-primary">
          <CheckCircleOutlineIcon fontSize="small" />
          Adicionado ao pedido.{" "}
          <button type="button" onClick={openCart} className="underline underline-offset-2 cursor-pointer">
            Ver pedido
          </button>
        </p>
      )}

      <LinkButton
        href={buildWhatsAppLink(whatsAppMessage)}
        target="_blank"
        rel="noopener noreferrer"
        variant="secondary"
        size="md"
        leftIcon={<WhatsAppIcon fontSize="small" />}
        className="w-fit"
        onClick={() => trackEvent("whatsapp_click", { origin: "produto", product_slug: product.slug })}
      >
        Perguntar sobre este produto
      </LinkButton>
    </div>
  );
};
