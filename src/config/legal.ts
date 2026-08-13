import { siteConfig } from "@/config/site";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
}

/**
 * Conteúdo preliminar de Termos de Uso e Política de Privacidade, exibido
 * nos modais do rodapé. Ainda não foi revisado por um advogado — trate como
 * rascunho até essa revisão acontecer (ver aviso em `intro`).
 */
export const legalDocuments: Record<"terms" | "privacy", LegalDocument> = {
  terms: {
    title: "Termos de Uso",
    updatedAt: "agosto de 2026",
    intro:
      "Este é um documento preliminar, redigido para orientar o uso do site enquanto o " +
      `${siteConfig.legalName} não possui um texto jurídico próprio revisado por um advogado. ` +
      "Ao continuar navegando, você concorda com os termos abaixo.",
    sections: [
      {
        heading: "Sobre o site",
        paragraphs: [
          `Este site é um canal informativo e institucional do ${siteConfig.name}. Ele não realiza ` +
            "venda ou pagamento online: pedidos, encomendas e compras acontecem por atendimento " +
            "direto via WhatsApp ou presencialmente em uma das nossas lojas.",
        ],
      },
      {
        heading: "Produtos, preços e disponibilidade",
        paragraphs: [
          "Imagens, descrições e categorias têm caráter ilustrativo. Preço e disponibilidade de " +
            "cada produto devem ser confirmados diretamente com a nossa equipe antes da compra.",
        ],
      },
      {
        heading: "Propriedade intelectual",
        paragraphs: [
          `Marca, logotipo, textos e imagens deste site pertencem ao ${siteConfig.legalName} ou são ` +
            "usados com autorização, e não podem ser reproduzidos sem permissão.",
        ],
      },
      {
        heading: "Limitação de responsabilidade",
        paragraphs: [
          "Fazemos o possível para manter as informações atualizadas, mas não garantimos que o " +
            "site estará livre de erros ou indisponibilidades. Informações nutricionais e de saúde " +
            "têm caráter informativo e não substituem orientação profissional.",
        ],
      },
      {
        heading: "Alterações",
        paragraphs: [
          "Estes termos podem ser atualizados a qualquer momento. A data da última atualização " +
            "aparece no topo deste documento.",
        ],
      },
      {
        heading: "Contato",
        paragraphs: [
          `Dúvidas sobre estes termos podem ser enviadas pelo WhatsApp ${siteConfig.whatsapp.display} ` +
            `ou pelo e-mail ${siteConfig.email}.`,
        ],
      },
    ],
  },

  privacy: {
    title: "Política de Privacidade",
    updatedAt: "agosto de 2026",
    intro:
      "Este é um documento preliminar, redigido para orientar o uso do site enquanto o " +
      `${siteConfig.legalName} não possui um texto jurídico próprio revisado por um advogado.`,
    sections: [
      {
        heading: "Quais dados coletamos",
        paragraphs: [
          "Coletamos apenas os dados que você mesmo informa (por exemplo, ao entrar em contato " +
            "pelo WhatsApp ou por e-mail) e as preferências salvas no seu navegador, como o " +
            "aceite deste aviso de cookies.",
        ],
      },
      {
        heading: "Cookies e preferências salvas no navegador",
        paragraphs: [
          "Usamos cookies/armazenamento local estritamente necessários para lembrar o seu " +
            "consentimento a este aviso e, futuramente, para salvar preferências de navegação " +
            "(como categorias visitadas recentemente).",
          "Se você aceitar este aviso, também ativamos o Google Analytics para entender quantas " +
            "pessoas visitam o site e quais páginas são mais acessadas — esses cookies de medição " +
            "só são carregados depois do seu aceite, nunca antes. Se você recusar, o Google " +
            "Analytics não é carregado. Hoje o site não usa cookies de terceiros para publicidade.",
          "Você pode apagar esses dados a qualquer momento nas configurações de privacidade do " +
            "seu navegador — isso fará este aviso aparecer novamente na próxima visita.",
        ],
      },
      {
        heading: "Como usamos os dados",
        paragraphs: [
          "Usamos as informações apenas para responder seu contato e melhorar a navegação no " +
            "site. Não vendemos nem compartilhamos seus dados com terceiros para fins de " +
            "publicidade.",
        ],
      },
      {
        heading: "Seus direitos (LGPD)",
        paragraphs: [
          "Você pode solicitar a qualquer momento a confirmação, o acesso, a correção ou a " +
            "exclusão dos seus dados conosco, entrando em contato pelos canais abaixo.",
        ],
      },
      {
        heading: "Contato",
        paragraphs: [
          `Dúvidas sobre esta política podem ser enviadas pelo WhatsApp ${siteConfig.whatsapp.display} ` +
            `ou pelo e-mail ${siteConfig.email}.`,
        ],
      },
    ],
  },
};
