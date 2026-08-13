"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { Container } from "@/components/ui/Container";
import { siteConfig, buildWhatsAppLink } from "@/config/site";
import { useLegalModal } from "@/components/layout/LegalModalProvider";
import { trackEvent } from "@/lib/analytics";

const whatsAppMessage = `Olá! Vi o site e gostaria de saber mais sobre os produtos do ${siteConfig.name}.`;

const iconLinkClass =
    "w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center text-stone-300 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary";

export const Footer: React.FC = () => {
    const { openModal } = useLegalModal();

    return (
        <footer className="bg-primary-hover text-stone-300 border-t border-stone-800">
            <Container size="lg" className="py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 text-center md:text-left">
                    {/* Brand Col - Ocupa 3 colunas */}
                    <div className="lg:col-span-3 flex flex-col items-center md:items-start space-y-5">
                        <Link
                            href="/"
                            aria-label="Página inicial do Armazém Natural"
                            className="block w-full max-w-[320px] h-[130px] sm:h-[140px] overflow-hidden rounded-2xl relative transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
                        >
                            <Image
                                src="/logo-fundo-verde.svg"
                                alt="Armazém Natural"
                                fill
                                sizes="320px"
                                className="object-contain scale-[1.75] origin-center"
                                priority
                            />
                        </Link>

                        <p className="text-sm text-stone-400 leading-relaxed max-w-sm">
                            Sua loja especializada em produtos orgânicos, grãos selecionados, suplementos e
                            alimentação saudável de verdade.
                        </p>

                        <div className="flex items-center gap-3 pt-1">
                            <a
                                href={siteConfig.instagram.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${iconLinkClass} hover:bg-secondary hover:text-white`}
                                aria-label="Siga-nos no Instagram"
                            >
                                <InstagramIcon fontSize="small" />
                            </a>
                            <a
                                href={siteConfig.facebook.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`${iconLinkClass} hover:bg-secondary hover:text-white`}
                                aria-label="Curta nossa página no Facebook"
                            >
                                <FacebookIcon fontSize="small" />
                            </a>
                            <a
                                href={buildWhatsAppLink(whatsAppMessage)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => trackEvent("whatsapp_click", { origin: "footer_social" })}
                                className={`${iconLinkClass} hover:bg-emerald-600 hover:text-white`}
                                aria-label="Fale conosco no WhatsApp"
                            >
                                <WhatsAppIcon fontSize="small" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links - Ocupa 2 colunas */}
                    <div className="lg:col-span-2">
                        <h3 className="font-headline font-semibold text-white text-base mb-4 tracking-wide">
                            Navegação
                        </h3>
                        <nav aria-label="Navegação do rodapé">
                            <ul className="space-y-2.5 text-sm text-stone-400">
                                <li>
                                    <Link href="/#produtos" className="hover:text-tertiary transition-colors">
                                        Produtos Selecionados
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#padaria" className="hover:text-tertiary transition-colors">
                                        Padaria Natural
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/?categoria=destaques#produtos" className="hover:text-tertiary transition-colors">
                                        Ofertas da Semana
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/#sobre-nos" className="hover:text-tertiary transition-colors">
                                        Nossa História
                                    </Link>
                                </li>
                            </ul>
                        </nav>
                    </div>

                    {/* Categories - Ocupa 3 colunas */}
                    <div className="lg:col-span-3">
                        <h3 className="font-headline font-semibold text-white text-base mb-4 tracking-wide">
                            Categorias
                        </h3>
                        <ul className="space-y-2.5 text-sm text-stone-400">
                            <li>
                                <Link href="/?categoria=a-granel#produtos" className="hover:text-tertiary transition-colors">
                                    Castanhas &amp; Sementes
                                </Link>
                            </li>
                            <li>
                                <Link href="/?categoria=a-granel#produtos" className="hover:text-tertiary transition-colors">
                                    Farinhas &amp; Grãos
                                </Link>
                            </li>
                            <li>
                                <Link href="/?categoria=fitoterapicos#produtos" className="hover:text-tertiary transition-colors">
                                    Chás &amp; Ervas
                                </Link>
                            </li>
                            <li>
                                <Link href="/?categoria=suplementos-e-proteinas#produtos" className="hover:text-tertiary transition-colors">
                                    Suplementos Naturais
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info & Units - Ocupa 4 colunas */}
                    <div className="lg:col-span-4">
                        <h3 className="font-headline font-semibold text-white text-base mb-4 tracking-wide">
                            Atendimento &amp; Unidades
                        </h3>
                        <ul className="space-y-3 text-sm text-stone-400">
                            <li className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2">
                                <div className="flex items-center gap-2">
                                    <PhoneIcon fontSize="small" className="text-tertiary shrink-0" />
                                    <a
                                        href={`tel:+${siteConfig.phone.e164}`}
                                        onClick={() => trackEvent("call_click", { origin: "footer" })}
                                        className="hover:text-tertiary transition-colors"
                                    >
                                        {siteConfig.phone.display}
                                    </a>
                                </div>
                                <div className="flex items-center gap-2">
                                    <WhatsAppIcon fontSize="small" className="text-tertiary shrink-0" />
                                    <a
                                        href={buildWhatsAppLink(whatsAppMessage)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() => trackEvent("whatsapp_click", { origin: "footer_contact" })}
                                        className="hover:text-tertiary transition-colors font-medium"
                                    >
                                        {siteConfig.whatsapp.display}
                                    </a>
                                </div>
                            </li>

                            <li className="flex items-center justify-center md:justify-start gap-2.5">
                                <EmailIcon fontSize="small" className="text-tertiary shrink-0" />
                                <a
                                    href={`mailto:${siteConfig.email}`}
                                    onClick={() => trackEvent("email_click", { origin: "footer" })}
                                    className="hover:text-tertiary transition-colors break-all"
                                >
                                    {siteConfig.email}
                                </a>
                            </li>

                            <li className="flex items-center justify-center md:justify-start gap-2.5">
                                <AccessTimeIcon fontSize="small" className="text-tertiary shrink-0" />
                                <span>{siteConfig.hours.short}</span>
                            </li>

                            {/* Unidades */}
                            {siteConfig.locations.map((location, index) => (
                                <li key={location.id} className={index === 0 ? "pt-2 border-t border-stone-800/80" : "pt-1"}>
                                    <span className="block text-xs font-semibold uppercase tracking-wider text-tertiary mb-1">
                                        {location.label}
                                    </span>
                                    <div className="flex items-start justify-center md:justify-start gap-2">
                                        <LocationOnIcon fontSize="small" className="text-tertiary shrink-0 mt-0.5" />
                                        <a
                                            href={location.mapsUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="hover:text-tertiary transition-colors"
                                        >
                                            {location.address}
                                        </a>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom copyright */}
                <div className="mt-12 pt-6 border-t border-stone-800/80 flex flex-col md:flex-row items-center justify-between text-xs text-stone-500 gap-4">
                    <div className="flex flex-col md:flex-row items-center gap-1 md:gap-3 text-center md:text-left">
                        <p>© {new Date().getFullYear()} {siteConfig.legalName}. Todos os direitos reservados.</p>
                        <span aria-hidden className="hidden md:inline">•</span>
                        <p>
                            Desenvolvido por{" "}
                            <a
                                href="https://gmtechlab.com.br"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-medium hover:text-tertiary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary rounded-sm"
                            >
                                GM Tech Lab
                            </a>
                        </p>
                    </div>
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={() => openModal("terms")}
                            className="hover:text-stone-300 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary rounded-sm"
                        >
                            Termos de Uso
                        </button>
                        <span aria-hidden>•</span>
                        <button
                            type="button"
                            onClick={() => openModal("privacy")}
                            className="hover:text-stone-300 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary rounded-sm"
                        >
                            Política de Privacidade
                        </button>
                    </div>
                </div>
            </Container>
        </footer>
    );
};
