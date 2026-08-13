export type ProductCategorySlug =
  | "a-granel"
  | "suplementos-e-proteinas"
  | "vitaminas"
  | "fitness"
  | "padaria-e-confeitaria"
  | "naturais-e-oleos"
  | "fitoterapicos";

export interface ProductCategory {
  slug: ProductCategorySlug;
  name: string;
  description: string;
}

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  {
    slug: "a-granel",
    name: "A Granel",
    description: "Castanhas, sementes, grãos, farinhas funcionais e frutas desidratadas.",
  },
  {
    slug: "suplementos-e-proteinas",
    name: "Suplementos e Proteínas",
    description: "Whey, proteínas vegetais, creatina e aminoácidos nacionais e importados.",
  },
  {
    slug: "vitaminas",
    name: "Vitaminas",
    description: "Vitaminas e minerais para complementar a alimentação do dia a dia.",
  },
  {
    slug: "fitness",
    name: "Fitness",
    description: "Barras, snacks proteicos e energéticos naturais para quem treina.",
  },
  {
    slug: "padaria-e-confeitaria",
    name: "Padaria e Confeitaria Natural",
    description: "Pães artesanais, bolos e doces sem glúten, sem lactose e low carb.",
  },
  {
    slug: "naturais-e-oleos",
    name: "Naturais e Óleos",
    description: "Mel puro, pastas integrais, óleos prensados a frio e geleias zero açúcar.",
  },
  {
    slug: "fitoterapicos",
    name: "Fitoterápicos",
    description: "Chás para bem-estar, extratos, florais e óleos essenciais puros.",
  },
];

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return PRODUCT_CATEGORIES.find((category) => category.slug === slug);
}
