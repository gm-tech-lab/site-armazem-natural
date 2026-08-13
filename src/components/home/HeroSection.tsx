"use client";

import Image from "next/image";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CallIcon from "@mui/icons-material/Call";
import { Heading } from "@/components/ui/Heading";
import { LinkButton } from "@/components/ui/LinkButton";
import { Badge } from "@/components/ui/Badge";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

const whatsAppMessage = `Olá, ${siteConfig.name}! Gostaria de conhecer os produtos disponíveis.`;

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden min-h-svh flex items-center bg-primary">
      <Image
        src="/images/hero_natural.png"
        alt="Ingredientes naturais e integrais selecionados"
        fill
        priority
        sizes="100vw"
        className="object-cover -z-10"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary-hover/95 via-primary-hover/80 to-primary-hover/40" />

      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-xl flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="tertiary">100% Natural</Badge>
            <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white">
              {siteConfig.city}/{siteConfig.state}
            </span>
          </div>

          <Heading as="h1" size="3xl" className="text-white">
            Produtos naturais, suplementos e padaria funcional em Dourados-MS
          </Heading>

          <p className="text-lg text-white/85 leading-relaxed">
            Produtos a granel, suplementos, vitaminas, fitoterápicos e uma padaria própria com receitas
            naturais — tudo em um só lugar, com atendimento acolhedor para quem já vive esse estilo de vida
            e para quem está começando agora.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <LinkButton href="#produtos" variant="tertiary" size="lg" rightIcon={<ArrowForwardIcon fontSize="small" />}>
              Ver catálogo completo
            </LinkButton>
            <a
              href={buildWhatsAppLink(whatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { origin: "hero" })}
              className="inline-flex items-center justify-center gap-2 min-h-12 px-7 rounded-2xl border-2 border-white text-white text-base font-semibold transition-colors hover:bg-white hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <CallIcon fontSize="small" />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
