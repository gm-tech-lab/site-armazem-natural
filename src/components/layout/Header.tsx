"use client";

import React, { useEffect, useId, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import SearchIcon from "@mui/icons-material/Search";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/LinkButton";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { CartButton } from "@/features/cart/presentation/components/CartButton";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { NAV_ITEMS } from "@/config/nav";
import { trackEvent } from "@/lib/analytics";

const whatsAppMessage = `Olá! Vim pelo site do ${siteConfig.name} e gostaria de mais informações.`;

function goToProductSearch() {
  document.getElementById("produtos")?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.setTimeout(() => document.getElementById("busca-produtos")?.focus(), 400);
}

export const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileNavId = useId();
  const pathname = usePathname();

  // Fecha o menu mobile sempre que a rota muda. Ajustado durante a
  // renderização (não em useEffect) — é o padrão que o próprio React
  // recomenda para "resetar estado quando uma prop muda", sem o re-render
  // em cascata de um efeito.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsMobileMenuOpen(false);
  }

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsMobileMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* Faixa de destaque: troque o conteúdo por campanha/promoção sem mexer no Header. Fica
          fora do <header> de propósito — se ficasse dentro, o <header> (que só envolve essas
          duas faixas) seria o "containing block" do sticky abaixo, e ele perderia o efeito fixo
          assim que essa caixa pequena saísse da viewport. Como filha direta do <body> (que se
          estende pela página inteira), o sticky permanece colado durante toda a rolagem. */}
      <AnnouncementBar icon={<LocalShippingOutlinedIcon fontSize="inherit" />}>
        Fazemos entrega em Dourados/MS — fale com a gente pelo WhatsApp
      </AnnouncementBar>

      <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-stone-200/70 transition-all">
        <Container size="lg" className="flex items-center justify-between gap-4 py-1.5 sm:py-2">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 group transition-transform duration-200 hover:opacity-95"
            aria-label="Página inicial do Armazém Natural"
          >
            <Image
              src="/logo-fundo-branco-maximizado.svg"
              alt="Armazém Natural"
              width={200}
              height={197}
              priority
              className="h-11 sm:h-20 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm font-medium text-stone-700 hover:text-primary transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary hover:after:w-full after:transition-all duration-200 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Header Actions */}
          <div className="hidden md:flex items-center gap-1">
            <button
              type="button"
              onClick={goToProductSearch}
              aria-label="Buscar produtos"
              className="w-10 h-10 rounded-full flex items-center justify-center text-stone-600 hover:bg-stone-100 hover:text-primary transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <SearchIcon fontSize="small" />
            </button>

            <CartButton />

            <LinkButton
              href={buildWhatsAppLink(whatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
              leftIcon={<PhoneInTalkIcon fontSize="small" />}
              className="ml-2"
              onClick={() => trackEvent("whatsapp_click", { origin: "header_desktop" })}
            >
              Fale Conosco
            </LinkButton>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center gap-1">
            <CartButton />

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="p-2 rounded-lg text-stone-700 hover:bg-stone-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls={mobileNavId}
            >
              {isMobileMenuOpen ? <CloseIcon fontSize="medium" /> : <MenuIcon fontSize="medium" />}
            </button>
          </div>
        </Container>

        {/* Mobile Drawer Navigation */}
        {isMobileMenuOpen && (
          <div id={mobileNavId} className="md:hidden bg-surface border-b border-stone-200 px-6 py-6 space-y-4">
            <nav aria-label="Navegação mobile">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block text-base font-medium text-stone-800 hover:text-primary transition-colors py-2.5 border-b border-stone-100"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="pt-2 flex flex-col gap-3">
              <LinkButton
                href={buildWhatsAppLink(whatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="md"
                leftIcon={<PhoneInTalkIcon fontSize="small" />}
                className="w-full text-center justify-center"
                onClick={() => trackEvent("whatsapp_click", { origin: "header_mobile" })}
              >
                Fale pelo WhatsApp
              </LinkButton>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
