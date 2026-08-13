import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Cartão gerado por código (texto + formas), sem depender de nenhum arquivo
// de imagem — os logos SVG atuais usam filtros/máscaras que o motor de
// renderização do ImageResponse (Satori) não suporta. As cores abaixo são
// as mesmas de `globals.css` (@theme), repetidas aqui porque o Satori não
// lê variáveis CSS do app.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #2D4A36 0%, #223829 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 36,
          }}
        >
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#E6B34B", display: "flex" }} />
          <div style={{ fontSize: 28, fontWeight: 700, color: "#E6B34B", letterSpacing: 2, textTransform: "uppercase", display: "flex" }}>
            {siteConfig.city} / {siteConfig.state}
          </div>
        </div>

        <div style={{ fontSize: 76, fontWeight: 800, color: "#FFFFFF", lineHeight: 1.08, maxWidth: 980, display: "flex" }}>
          {siteConfig.name}
        </div>

        <div style={{ fontSize: 34, color: "rgba(255,255,255,0.85)", marginTop: 24, maxWidth: 900, lineHeight: 1.35, display: "flex" }}>
          {siteConfig.tagline}
        </div>

        <div
          style={{
            display: "flex",
            gap: 16,
            marginTop: 56,
          }}
        >
          {["A granel", "Suplementos", "Padaria natural"].map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "2px solid rgba(255,255,255,0.35)",
                color: "#FFFFFF",
                fontSize: 24,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
