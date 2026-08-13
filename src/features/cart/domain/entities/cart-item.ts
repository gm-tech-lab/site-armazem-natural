export interface CartItem {
  productSlug: string;
  name: string;
  priceInBRL?: number;
  priceUnit?: string;
  imageUrl?: string | null;
  quantity: number;
}
