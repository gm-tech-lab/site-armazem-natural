"use client";

import React from "react";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import { useCart } from "@/features/cart/presentation/CartContext";

export const CartButton: React.FC = () => {
  const { totalCount, openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={totalCount > 0 ? `Ver pedido, ${totalCount} ${totalCount === 1 ? "item" : "itens"}` : "Ver pedido"}
      className="relative w-10 h-10 rounded-full flex items-center justify-center text-stone-600 hover:bg-stone-100 hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <ShoppingBagOutlinedIcon fontSize="small" />
      {totalCount > 0 && (
        <span
          aria-hidden
          className="absolute top-1 right-1 min-w-4 h-4 px-0.5 rounded-full bg-secondary text-white text-[10px] font-bold flex items-center justify-center tabular-nums"
        >
          {totalCount > 9 ? "9+" : totalCount}
        </span>
      )}
    </button>
  );
};
