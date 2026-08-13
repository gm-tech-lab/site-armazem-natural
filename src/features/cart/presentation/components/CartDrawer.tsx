"use client";

import React from "react";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { useCart } from "@/features/cart/presentation/CartContext";
import { CartItemRow } from "@/features/cart/presentation/components/CartItemRow";
import { formatPriceBRL } from "@/lib/format";

export const CartDrawer: React.FC = () => {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clear,
    subtotalInBRL,
    hasUnpricedItems,
    sendOrderViaWhatsApp,
  } = useCart();

  const hasItems = items.length > 0;

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeCart}
      title="Seu pedido"
      placement="end"
      footer={
        hasItems ? (
          <div className="w-full flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone-600">
                Subtotal estimado {hasUnpricedItems && <span className="text-stone-400">(+ itens a consultar)</span>}
              </span>
              <span className="font-semibold text-stone-800 tabular-nums">{formatPriceBRL(subtotalInBRL)}</span>
            </div>
            <Button
              variant="primary"
              size="md"
              leftIcon={<WhatsAppIcon fontSize="small" />}
              onClick={sendOrderViaWhatsApp}
              className="w-full justify-center"
            >
              Enviar pedido pelo WhatsApp
            </Button>
            <button
              type="button"
              onClick={clear}
              className="text-xs text-stone-400 hover:text-stone-600 transition-colors self-center cursor-pointer"
            >
              Esvaziar pedido
            </button>
          </div>
        ) : undefined
      }
    >
      {hasItems ? (
        <div>
          {items.map((item) => (
            <CartItemRow
              key={item.productSlug}
              item={item}
              onIncrease={() => updateQuantity(item.productSlug, item.quantity + 1)}
              onDecrease={() => updateQuantity(item.productSlug, item.quantity - 1)}
              onRemove={() => removeItem(item.productSlug)}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Seu pedido está vazio"
          description="Adicione produtos do catálogo para montar seu pedido e enviar pelo WhatsApp."
        />
      )}
    </Modal>
  );
};
