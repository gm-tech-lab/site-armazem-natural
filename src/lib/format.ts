const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatPriceBRL(priceInBRL: number): string {
  return currencyFormatter.format(priceInBRL);
}
