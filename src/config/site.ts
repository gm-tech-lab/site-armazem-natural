/**
 * Dados institucionais do Armazém Natural.
 *
 * Fonte única de verdade para contatos, endereços e horário — reaproveitada
 * por Header, Footer e (futuramente) SEO/dados estruturados. Antes desta
 * config existir, o WhatsApp do Header usava um número de exemplo
 * (5500000000000) enquanto o Footer usava o número real — edite só aqui
 * para evitar esse tipo de divergência voltar a acontecer.
 */

export interface StoreLocation {
  id: string;
  label: string;
  address: string;
  mapsUrl: string;
}

export const siteConfig = {
  name: "Armazém Natural",
  legalName: "Armazém Natural Dourados",
  tagline: "Produtos naturais para todo tipo de rotina",
  description:
    "Alimentos naturais, orgânicos e suplementos de qualidade para a sua saúde e bem-estar.",
  city: "Dourados",
  state: "MS",

  // O cliente ainda não possui um domínio próprio registrado. Defina
  // NEXT_PUBLIC_SITE_URL quando o domínio final for escolhido — ver .env.example.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.armazemnatural.com.br",

  whatsapp: {
    e164: "5567998180816",
    display: "(67) 99818-0816",
  },
  phone: {
    e164: "556730330816",
    display: "(67) 3033-0816",
  },
  email: "armazemnatural2009@hotmail.com",

  instagram: {
    handle: "@armazemnaturalddos",
    url: "https://instagram.com/armazemnaturalddos",
  },
  facebook: {
    url: "https://www.facebook.com/armazemnaturalddos",
  },

  hours: {
    weekdays: "Segunda a Sexta: 08h às 19h",
    saturday: "Sábado: 08h às 13h",
    short: "Seg a Sex: 08h às 19h | Sáb: 08h às 13h",
  },

  locations: [
    {
      id: "jardim-central",
      label: "Unidade 1",
      address: "Rua Oliveira Marques, 1679 - Jardim Central, Dourados / MS",
      mapsUrl: "https://maps.app.goo.gl/dM4v61D5XW1y8D996",
    },
    {
      id: "vila-aurora",
      label: "Unidade 2",
      address: "Rua Ponta Porã, 260 - Vila Aurora, Dourados / MS",
      mapsUrl: "https://maps.google.com/?q=Rua+Ponta+Por%C3%A3+260+Vila+Aurora+Dourados+MS",
    },
  ] satisfies StoreLocation[],
} as const;

/** Link do WhatsApp com mensagem pré-preenchida — use em toda CTA de contato. */
export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp.e164}?text=${encodeURIComponent(message)}`;
}
