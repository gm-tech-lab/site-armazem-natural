import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { siteConfig } from "@/config/site";

interface FaqItem {
  question: string;
  answer: string;
}

// Só perguntas respondíveis com fatos já confirmados (horário, entrega,
// unidades, como funciona o pedido pelo site) — nada sobre política de
// pagamento, prazos de encomenda específicos ou preços, que ainda não
// foram confirmados pelo cliente. O dado estruturado FAQPage (seo.ts)
// só é correto para o Google se corresponder a perguntas realmente
// exibidas na página, como as abaixo.
const FAQ_ITEMS: FaqItem[] = [
  {
    question: `Qual o horário de funcionamento do ${siteConfig.name}?`,
    answer: `${siteConfig.hours.weekdays}. ${siteConfig.hours.saturday}. Aos domingos não abrimos.`,
  },
  {
    question: "Vocês fazem entrega?",
    answer: `Sim, fazemos entrega em ${siteConfig.city}/${siteConfig.state}. Fale com a nossa equipe pelo WhatsApp para combinar prazo e condições para o seu endereço.`,
  },
  {
    question: "Como faço um pedido pelo site?",
    answer: 'Adicione os produtos que quiser no botão "Adicionar" do catálogo, abra o carrinho e toque em "Enviar pedido pelo WhatsApp" — sua lista de itens é enviada pronta para a nossa equipe confirmar disponibilidade, forma de retirada ou entrega.',
  },
  {
    question: "Por que alguns produtos aparecem sem preço no site?",
    answer: 'Produtos marcados como "Consulte o preço com a nossa equipe" têm valor sujeito a variação ou ainda não foram cadastrados com preço fixo — chame no WhatsApp que confirmamos na hora.',
  },
  {
    question: `O ${siteConfig.name} tem mais de uma loja em ${siteConfig.city}?`,
    answer: `Sim, temos duas lojas físicas em ${siteConfig.city}: uma no ${siteConfig.locations[0]?.label} e outra no ${siteConfig.locations[1]?.label}. Os endereços completos estão na seção de localização desta página.`,
  },
];

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function FaqSection() {
  return (
    <Section id="perguntas-frequentes" padding="lg" className="scroll-mt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }} />

      <div className="text-center mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-secondary-deep">Dúvidas comuns</span>
        <Heading as="h2" size="lg" className="text-primary mt-2">
          Perguntas frequentes
        </Heading>
      </div>

      <dl className="mx-auto max-w-3xl flex flex-col gap-4">
        {FAQ_ITEMS.map((item) => (
          <div key={item.question} className="rounded-2xl border border-stone-200 bg-surface p-6">
            <dt className="font-headline text-base font-semibold text-stone-800">{item.question}</dt>
            <dd className="mt-2 text-sm text-stone-600 leading-relaxed">{item.answer}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
