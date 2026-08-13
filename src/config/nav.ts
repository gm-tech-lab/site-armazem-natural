export interface NavItem {
  label: string;
  href: string;
}

/** Fonte única dos itens de navegação principal — usada por Header e Footer. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Início", href: "/" },
  { label: "Padaria", href: "/#padaria" },
  { label: "Produtos", href: "/#produtos" },
  { label: "Sobre Nós", href: "/#sobre-nos" },
  { label: "Contato", href: "/#contato" },
];
