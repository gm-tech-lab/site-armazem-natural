"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { Heading } from "@/components/ui/Heading";
import { LinkButton } from "@/components/ui/LinkButton";
import { formatPriceBRL } from "@/lib/format";
import type { Product } from "@/features/catalog/domain/entities/product";

const AUTO_ADVANCE_MS = 10000;

interface BakeryShowcaseProps {
  products: Product[];
}

/**
 * Vitrine em tela cheia da padaria: fotos grandes em crossfade (automático
 * ou por clique), emolduradas por uma margem que deixa o fundo escuro da
 * seção aparecer como borda. Legenda, preço e CTA ficam sobrepostos numa
 * faixa com fundo escuro para garantir contraste em qualquer foto. Só
 * entram produtos com foto — um placeholder cinza em tela cheia não cumpre
 * o efeito de vitrine.
 */
export function BakeryShowcase({ products }: BakeryShowcaseProps) {
  const slides = products.filter((product): product is Product & { imageUrl: string } =>
    Boolean(product.imageUrl),
  );
  const [activeIndex, setActiveIndex] = useState(0);
  // Começa pausado para quem prefere menos movimento (WCAG 2.2.2 e
  // `prefers-reduced-motion`) — inicializador "preguiçoso" só roda no
  // cliente (useState não executa durante SSR), então é seguro checar
  // `window` direto aqui, sem precisar de um efeito para o valor inicial.
  const [isPaused, setIsPaused] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event: MediaQueryListEvent) => setIsPaused(event.matches);
    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (slides.length <= 1 || isPaused || isHovered) return;
    const timer = setInterval(() => {
      setActiveIndex((index) => (index + 1) % slides.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [slides.length, isPaused, isHovered]);

  if (slides.length === 0) return null;

  function goToNext() {
    setActiveIndex((index) => (index + 1) % slides.length);
  }

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      {slides.map((product, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={product.slug}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
          >
            {/* Moldura: a imagem fica recuada dentro da seção, com cantos
                arredondados — o fundo claro da seção vira a "borda". */}
            <div className="absolute inset-3 sm:inset-6 md:inset-8 rounded-2xl overflow-hidden shadow-lg">
              <button
                type="button"
                onClick={goToNext}
                tabIndex={isActive ? 0 : -1}
                aria-label="Ver próxima foto da padaria"
                className="absolute inset-0 w-full h-full cursor-pointer"
              >
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  sizes="100vw"
                  priority={index === 0}
                  className="object-cover"
                />
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />

              <div className="absolute inset-x-0 bottom-0 z-20 p-3 sm:p-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-4">
                <div className="max-w-lg rounded-xl sm:rounded-2xl bg-black/40 backdrop-blur-sm px-3 py-2 sm:px-5 sm:py-4">
                  <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-tertiary">
                    Nossa Padaria Funcional
                  </span>
                  <Heading as="h2" size="lg" className="text-white mt-0.5 sm:mt-1">
                    {product.name}
                  </Heading>
                  <p className="text-white/85 text-xs sm:text-sm mt-1 sm:mt-1.5 line-clamp-1 sm:line-clamp-none">
                    {product.shortDescription}
                  </p>
                  <p className="mt-1 sm:mt-2 text-sm sm:text-lg font-bold text-tertiary">
                    {product.priceInBRL !== undefined ? (
                      <>
                        {formatPriceBRL(product.priceInBRL)}
                        {product.priceUnit && (
                          <span className="text-xs sm:text-sm font-normal text-white/70"> /{product.priceUnit}</span>
                        )}
                      </>
                    ) : (
                      <span className="text-xs sm:text-sm font-normal text-white/70">Consulte o preço</span>
                    )}
                  </p>
                </div>

                <LinkButton
                  href="/?categoria=padaria-e-confeitaria#produtos"
                  variant="tertiary"
                  size="sm"
                  className="shrink-0 shadow-lg sm:!px-7 sm:!py-3.5 sm:!text-base sm:!rounded-2xl"
                  tabIndex={isActive ? 0 : -1}
                >
                  Ver cardápio completo
                </LinkButton>
              </div>
            </div>
          </div>
        );
      })}

      {slides.length > 1 && (
        <div className="absolute top-8 sm:top-10 inset-x-0 flex items-center justify-center gap-3 z-30">
          <div className="flex gap-2">
            {slides.map((product, index) => (
              <button
                key={product.slug}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ver foto ${index + 1} de ${slides.length}`}
                aria-current={index === activeIndex}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${index === activeIndex ? "w-8 bg-white" : "w-4 bg-white/40 hover:bg-white/60"
                  }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? "Continuar apresentação automática das fotos" : "Pausar apresentação automática das fotos"}
            aria-pressed={isPaused}
            className="w-7 h-7 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm flex items-center justify-center text-white cursor-pointer transition-colors"
          >
            {isPaused ? <PlayArrowIcon sx={{ fontSize: 16 }} /> : <PauseIcon sx={{ fontSize: 16 }} />}
          </button>
        </div>
      )}
    </div>
  );
}
