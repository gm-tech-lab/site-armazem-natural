import Image from "next/image";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { siteConfig } from "@/config/site";

const VALUES = [
  {
    title: "Acolhimento",
    description: "Atendemos com paciência quem já vive esse estilo de vida e quem está dando os primeiros passos.",
  },
  {
    title: "Variedade",
    description: "A granel, suplementos, vitaminas, padaria natural e fitoterápicos em um único lugar.",
  },
  {
    title: "Proximidade",
    description: "Duas lojas físicas em Dourados e atendimento direto pelo WhatsApp, sem burocracia.",
  },
];

export function AboutSection() {
  return (
    <Section id="sobre-nos" padding="lg" className="scroll-mt-36" fullHeight>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
        <div className="flex flex-col gap-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-secondary-deep">Sobre nós</span>
          <Heading as="h2" size="lg" className="text-primary">
            Uma loja natural para todo mundo
          </Heading>
          <p className="text-stone-600 max-w-xl">
            O {siteConfig.name} reúne mais de 250 itens em {siteConfig.city}-{siteConfig.state}: produtos a
            granel, suplementos, vitaminas, fitoterápicos e uma padaria própria com receitas naturais, distribuídos
            entre nossas duas lojas físicas. Nosso objetivo é simples — abrir esse universo para mais gente,
            inclusive quem ainda não faz parte dele.
          </p>
        </div>
        <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="/images/about_store.png"
            alt={`Interior acolhedor de uma loja ${siteConfig.name}`}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <Heading as="h3" size="md" className="text-primary mb-8">
        O que guia o nosso atendimento
      </Heading>
      <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {VALUES.map((value) => (
          <li key={value.title} className="flex flex-col gap-2 rounded-2xl bg-neutral-bg p-6 border border-stone-100">
            <CheckCircleOutlineIcon className="text-secondary" />
            <h4 className="font-headline text-base font-semibold text-stone-800">{value.title}</h4>
            <p className="text-sm text-stone-600">{value.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
