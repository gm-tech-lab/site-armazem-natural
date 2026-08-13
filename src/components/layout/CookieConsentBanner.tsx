"use client";

import React from "react";
import CookieOutlinedIcon from "@mui/icons-material/CookieOutlined";
import { Button } from "@/components/ui/Button";
import { useCookieConsent } from "@/hooks/use-cookie-consent";
import { useLegalModal } from "@/components/layout/LegalModalProvider";

// Não há evento de "recusa" aqui de propósito: o GA4 só carrega DEPOIS do
// aceite (ver AnalyticsGate.tsx), então uma recusa nunca chega a existir
// nas métricas — é exatamente o comportamento que a Política de Privacidade
// promete. O aceite em si já aparece naturalmente no GA4 como page_view,
// assim que o script é montado.
export const CookieConsentBanner: React.FC = () => {
  const { hasResponded, accept, decline } = useCookieConsent();
  const { openModal } = useLegalModal();

  if (hasResponded) return null;

  return (
    <div
      role="region"
      aria-label="Aviso de cookies"
      className="fixed bottom-4 inset-x-4 sm:bottom-6 sm:left-6 sm:right-auto z-50 max-w-3xl mx-auto sm:mx-0 bg-surface border border-stone-200 rounded-2xl shadow-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4 touch-manipulation"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
          <CookieOutlinedIcon fontSize="small" />
        </div>

        <p className="text-sm text-stone-600 leading-relaxed flex-1">
          Usamos cookies e o armazenamento local do seu navegador para lembrar suas preferências e
          o seu consentimento neste site. Ao continuar navegando, você concorda com a nossa{" "}
          <button
            type="button"
            onClick={() => openModal("privacy")}
            className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover cursor-pointer"
          >
            Política de Privacidade
          </button>
          .
        </p>
      </div>

      <div className="flex items-center gap-3 shrink-0 justify-end w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-100">
        <Button variant="ghost" size="sm" onClick={decline} type="button">
          Recusar
        </Button>
        <Button variant="primary" size="sm" onClick={accept} type="button">
          Aceitar
        </Button>
      </div>
    </div>
  );
};

