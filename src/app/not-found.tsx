import SearchOffIcon from "@mui/icons-material/SearchOff";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { LinkButton } from "@/components/ui/LinkButton";
import { buildWhatsAppLink, siteConfig } from "@/config/site";

const whatsAppMessage = `Olá! Cheguei numa página que não existe mais no site do ${siteConfig.name} e queria uma ajuda.`;

export default function NotFound() {
  return (
    <Section padding="xl" containerSize="sm">
      <div className="flex flex-col items-center text-center gap-5">
        <span className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center">
          <SearchOffIcon fontSize="large" />
        </span>
        <Heading as="h1" size="xl" className="text-primary">
          Página não encontrada
        </Heading>
        <p className="text-stone-600 max-w-md">
          O endereço que você tentou acessar não existe ou foi movido. Veja nosso catálogo ou fale direto com a
          nossa equipe pelo WhatsApp.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <LinkButton href="/" variant="primary" size="md">
            Voltar para a Home
          </LinkButton>
          <LinkButton href={buildWhatsAppLink(whatsAppMessage)} target="_blank" rel="noopener noreferrer" variant="outline" size="md">
            Falar no WhatsApp
          </LinkButton>
        </div>
      </div>
    </Section>
  );
}
