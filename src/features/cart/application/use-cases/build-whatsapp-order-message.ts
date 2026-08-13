import type { CartItem } from "@/features/cart/domain/entities/cart-item";
import { formatPriceBRL } from "@/lib/format";
import { siteConfig } from "@/config/site";

export interface OrderMessageSummary {
  message: string;
  /** Soma apenas dos itens com preço conhecido — nem todo produto tem preço público ainda. */
  subtotalInBRL: number;
  hasUnpricedItems: boolean;
}

/**
 * Monta a mensagem de pedido para o WhatsApp a partir do carrinho. Não é um
 * checkout: não há pagamento nem confirmação de estoque aqui — a equipe da
 * loja confirma disponibilidade, valores atuais e forma de entrega/retirada
 * na conversa.
 */
export function buildWhatsAppOrderMessage(items: CartItem[]): OrderMessageSummary {
  let subtotalInBRL = 0;
  let hasUnpricedItems = false;

  const lines = items.map((item) => {
    const unit = item.priceUnit ? `${item.priceUnit}` : null;
    const itemLabel = unit ? `${item.name} (${unit})` : item.name;

    if (item.priceInBRL === undefined) {
      hasUnpricedItems = true;
      return `• ${item.quantity}x ${itemLabel} — a consultar`;
    }

    const lineTotal = item.priceInBRL * item.quantity;
    subtotalInBRL += lineTotal;
    return `• ${item.quantity}x ${itemLabel}`;
  });

  const messageParts = [
    `Olá, ${siteConfig.name}! Gostaria de fazer o seguinte pedido:`,
    "",
    lines.join("\n"),
    "",
    "Pode me confirmar disponibilidade, valores e como retirar ou receber o pedido?",
  ].filter((part): part is string => part !== null);

  return {
    message: messageParts.join("\n"),
    subtotalInBRL,
    hasUnpricedItems,
  };
}
