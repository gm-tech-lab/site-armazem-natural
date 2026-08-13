declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Dispara um evento do GA4. Não faz nada se o GA4 não estiver carregado
 * (ex.: NEXT_PUBLIC_GA_ID não configurado, ou visitante recusou cookies) —
 * ver `<GoogleAnalytics />` em `app/layout.tsx`.
 */
export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
