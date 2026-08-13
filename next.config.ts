import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Em dev, o Next.js só aceita pedidos de assets (/_next/*) vindos da origem
  // que iniciou o servidor (localhost) — acessar por IP de rede (Tailscale,
  // Wi-Fi local) faz o HTML abrir mas os bundles JS voltam 403, então nada
  // reage a clique/toque (hydration nunca completa). Libere aqui os IPs/hosts
  // de onde você testa pelo celular. Isso não afeta o site publicado — só o
  // `next dev`. https://nextjs.org/docs/app/api-reference/config/next-config-js/allowedDevOrigins
  allowedDevOrigins: ["10.0.0.101", "*.ts.net", "100.124.65.88"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          // Site 100% institucional, sem <iframe> embutindo terceiros nem
          // sendo embutido em lugar nenhum — evita clickjacking.
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/produtos", destination: "/#produtos", permanent: true },
      { source: "/sobre-nos", destination: "/#sobre-nos", permanent: true },
      { source: "/contato", destination: "/#contato", permanent: true },
    ];
  },
};

export default nextConfig;
