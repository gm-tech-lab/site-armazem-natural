"use client";

import React, { createContext, useContext, useMemo, useState, useCallback, useSyncExternalStore } from "react";
import type { CartItem } from "@/features/cart/domain/entities/cart-item";
import { buildWhatsAppOrderMessage } from "@/features/cart/application/use-cases/build-whatsapp-order-message";
import { buildWhatsAppLink } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

const STORAGE_KEY = "armazem-natural:cart";
const EMPTY_ITEMS: CartItem[] = [];

// Store externo (mesmo padrão de `use-cookie-consent.ts`): `useSyncExternalStore`
// evita o erro de hidratação de ler localStorage direto (servidor não tem
// acesso a ele) sem precisar de `useEffect` + `setState` — e React já
// re-sincroniza o valor real logo após a hidratação, sem "piscar" o
// carrinho vazio para quem já tinha itens salvos.
let listeners: Array<() => void> = [];
let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY_ITEMS;

function subscribe(listener: () => void) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((existing) => existing !== listener);
  };
}

function readItems(): CartItem[] {
  let raw: string | null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return EMPTY_ITEMS;
  }

  if (raw === cachedRaw) return cachedItems;
  cachedRaw = raw;

  try {
    cachedItems = raw ? (JSON.parse(raw) as CartItem[]) : EMPTY_ITEMS;
  } catch {
    cachedItems = EMPTY_ITEMS;
  }
  return cachedItems;
}

function getSnapshot(): CartItem[] {
  return readItems();
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

function persistItems(items: CartItem[]) {
  cachedRaw = JSON.stringify(items);
  cachedItems = items;
  try {
    window.localStorage.setItem(STORAGE_KEY, cachedRaw);
  } catch {
    // Segue sem persistir; o carrinho da sessão atual continua funcionando.
  }
  listeners.forEach((listener) => listener());
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotalInBRL: number;
  hasUnpricedItems: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (productSlug: string) => void;
  updateQuantity: (productSlug: string, quantity: number) => void;
  clear: () => void;
  sendOrderViaWhatsApp: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback((item: Omit<CartItem, "quantity">, quantity = 1) => {
    const current = readItems();
    const existing = current.find((entry) => entry.productSlug === item.productSlug);
    const next = existing
      ? current.map((entry) =>
          entry.productSlug === item.productSlug ? { ...entry, quantity: entry.quantity + quantity } : entry,
        )
      : [...current, { ...item, quantity }];
    persistItems(next);
  }, []);

  const removeItem = useCallback((productSlug: string) => {
    persistItems(readItems().filter((entry) => entry.productSlug !== productSlug));
  }, []);

  const updateQuantity = useCallback((productSlug: string, quantity: number) => {
    const current = readItems();
    if (quantity <= 0) {
      persistItems(current.filter((entry) => entry.productSlug !== productSlug));
      return;
    }
    persistItems(current.map((entry) => (entry.productSlug === productSlug ? { ...entry, quantity } : entry)));
  }, []);

  const clear = useCallback(() => persistItems(EMPTY_ITEMS), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const sendOrderViaWhatsApp = useCallback(() => {
    const current = readItems();
    if (current.length === 0) return;
    const { message, subtotalInBRL, hasUnpricedItems } = buildWhatsAppOrderMessage(current);
    trackEvent("cart_whatsapp_send", {
      items_count: current.reduce((sum, item) => sum + item.quantity, 0),
      subtotal_brl: subtotalInBRL,
      has_unpriced_items: hasUnpricedItems,
    });
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
  }, []);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const orderSummary = useMemo(() => buildWhatsAppOrderMessage(items), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalCount,
      subtotalInBRL: orderSummary.subtotalInBRL,
      hasUnpricedItems: orderSummary.hasUnpricedItems,
      isOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      updateQuantity,
      clear,
      sendOrderViaWhatsApp,
    }),
    [items, totalCount, orderSummary, isOpen, openCart, closeCart, addItem, removeItem, updateQuantity, clear, sendOrderViaWhatsApp],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart deve ser usado dentro de <CartProvider>");
  }
  return context;
}
