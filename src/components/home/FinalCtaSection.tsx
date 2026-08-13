import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { LinkButton } from "@/components/ui/LinkButton";
import { siteConfig, buildWhatsAppLink } from "@/config/site";

const whatsAppMessage = `Olá, ${siteConfig.name}! Gostaria de conhecer os produtos disponíveis.`;

export function FinalCtaSection() {
  return (
    <Section variant="dark" padding="lg" fullHeight>
      <div className="flex flex-col items-center text-center gap-4">
        <Heading as="h2" size="lg" className="text-white">
          Fale com a gente e comece hoje seu estilo de vida mais saudável
        </Heading>
        <p className="max-w-xl text-stone-300">
          Tire dúvidas sobre produtos, peça indicações ou passe na loja mais perto de você.
        </p>
        <LinkButton href={buildWhatsAppLink(whatsAppMessage)} target="_blank" rel="noopener noreferrer" variant="tertiary" size="lg">
          Falar no WhatsApp
        </LinkButton>
      </div>
    </Section>
  );
}
