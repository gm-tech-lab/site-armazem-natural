"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useCookieConsent } from "@/hooks/use-cookie-consent";

const gaId = process.env.NEXT_PUBLIC_GA_ID;

/**
 * Só carrega o GA4 depois que o visitante aceita o banner de cookies —
 * a Política de Privacidade (`src/config/legal.ts`) promete que cookies de
 * medição só rodam com consentimento, então o script não pode disparar
 * antes disso. Sem `NEXT_PUBLIC_GA_ID` configurado, não renderiza nada.
 */
export function AnalyticsGate() {
  const { status } = useCookieConsent();

  if (!gaId || status !== "accepted") return null;

  return <GoogleAnalytics gaId={gaId} />;
}
