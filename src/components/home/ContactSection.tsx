"use client";

import type { ComponentType } from "react";
import type { SvgIconProps } from "@mui/material/SvgIcon";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import PhoneIcon from "@mui/icons-material/Phone";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { trackEvent } from "@/lib/analytics";

const whatsAppMessage = `Olá, ${siteConfig.name}! Gostaria de tirar uma dúvida.`;

interface ContactChannel {
  icon: ComponentType<SvgIconProps>;
  label: string;
  value: string;
  href: string;
  highlight?: boolean;
  event: string;
}

const CHANNELS: ContactChannel[] = [
  {
    icon: WhatsAppIcon,
    label: "WhatsApp",
    value: siteConfig.whatsapp.display,
    href: buildWhatsAppLink(whatsAppMessage),
    highlight: true,
    event: "whatsapp_click",
  },
  {
    icon: InstagramIcon,
    label: "Instagram",
    value: siteConfig.instagram.handle,
    href: siteConfig.instagram.url,
    event: "instagram_click",
  },
  {
    icon: FacebookIcon,
    label: "Facebook",
    value: "Armazém Natural",
    href: siteConfig.facebook.url,
    event: "facebook_click",
  },
  {
    icon: PhoneIcon,
    label: "Ligar",
    value: siteConfig.phone.display,
    href: `tel:+${siteConfig.phone.e164}`,
    event: "call_click",
  },
];

/**
 * Sem formulário de contato: a maioria dos visitantes não preenche formulário
 * quando WhatsApp/Instagram já resolvem na hora — os cartões abaixo levam
 * direto pro canal, sem passo intermediário.
 */
export function ContactSection() {
  return (
    <Section id="contato" padding="lg" className="scroll-mt-36" fullHeight>
      <div className="text-center mb-10">
        <Heading as="h2" size="lg" className="text-primary">
          Fale com a gente
        </Heading>
        <p className="mt-3 max-w-2xl mx-auto text-stone-600">
          Sem formulário, sem espera — escolha o canal mais fácil pra você e fale direto com a nossa equipe.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {CHANNELS.map((channel) => {
          const isTel = channel.href.startsWith("tel:");
          return (
            <a
              key={channel.label}
              href={channel.href}
              target={isTel ? undefined : "_blank"}
              rel={isTel ? undefined : "noopener noreferrer"}
              onClick={() => trackEvent(channel.event, { origin: "contato" })}
              className={`flex flex-col items-center text-center gap-3 rounded-2xl p-8 transition-all duration-200 ${
                channel.highlight
                  ? "bg-primary text-white hover:bg-primary-hover shadow-md hover:shadow-lg"
                  : "bg-neutral-bg text-stone-800 border border-transparent hover:bg-white hover:shadow-md hover:border-stone-200"
              }`}
            >
              <span
                className={`w-14 h-14 rounded-full flex items-center justify-center ${
                  channel.highlight ? "bg-white/15" : "bg-primary/10 text-primary"
                }`}
              >
                <channel.icon fontSize="medium" />
              </span>
              <span className="font-headline text-base font-semibold">{channel.label}</span>
              <span className={channel.highlight ? "text-white/85 text-sm" : "text-stone-500 text-sm"}>
                {channel.value}
              </span>
            </a>
          );
        })}
      </div>

      <div className="mt-10 flex items-center justify-center gap-2 text-sm text-stone-500">
        <AccessTimeIcon fontSize="small" />
        <span>
          {siteConfig.hours.weekdays} · {siteConfig.hours.saturday}
        </span>
      </div>
    </Section>
  );
}
