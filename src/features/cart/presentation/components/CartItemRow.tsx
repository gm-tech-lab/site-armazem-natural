import React from "react";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { formatPriceBRL } from "@/lib/format";
import type { CartItem } from "@/features/cart/domain/entities/cart-item";

interface CartItemRowProps {
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item, onIncrease, onDecrease, onRemove }) => {
  const lineTotal = item.priceInBRL !== undefined ? item.priceInBRL * item.quantity : null;

  return (
    <div className="flex gap-3 py-4 border-b border-stone-100 last:border-b-0">
      <OptimizedImage
        src={item.imageUrl}
        alt={item.name}
        containerClassName="w-16 h-16 rounded-xl shrink-0"
        className="object-cover"
        fill
        sizes="64px"
      />

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-stone-800 leading-snug">{item.name}</p>
        <p className="text-xs text-stone-500 mt-0.5">
          {item.priceInBRL !== undefined ? (
            <>
              {formatPriceBRL(item.priceInBRL)}
              {item.priceUnit ? ` / ${item.priceUnit}` : ""}
            </>
          ) : (
            "Preço a consultar"
          )}
        </p>

        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center gap-1 border border-stone-200 rounded-full">
            <button
              type="button"
              onClick={onDecrease}
              aria-label={`Diminuir quantidade de ${item.name}`}
              className="w-7 h-7 rounded-full flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <RemoveIcon sx={{ fontSize: 14 }} />
            </button>
            <span className="text-sm font-medium text-stone-800 w-5 text-center tabular-nums">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={onIncrease}
              aria-label={`Aumentar quantidade de ${item.name}`}
              className="w-7 h-7 rounded-full flex items-center justify-center text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <AddIcon sx={{ fontSize: 14 }} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            {lineTotal !== null && (
              <span className="text-sm font-semibold text-stone-800 tabular-nums">{formatPriceBRL(lineTotal)}</span>
            )}
            <button
              type="button"
              onClick={onRemove}
              aria-label={`Remover ${item.name} do pedido`}
              className="w-7 h-7 rounded-full flex items-center justify-center text-stone-400 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <DeleteOutlineIcon sx={{ fontSize: 16 }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
