import type { NextConfig } from "next";

// Cabeçalhos de segurança enviados em todas as respostas
const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" }, // o app não pode ser embutido em outro site (clickjacking)
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  // Indicador de dev do Next.js desativado: sem uso pra nós e colidia com o
  // botão flutuante de "Lançar investimento" (bottom-right).
  devIndicators: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
