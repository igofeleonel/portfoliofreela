import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true, // ativa modo estrito do React
  output: "standalone", // build portável (ideal para deploy em Vercel ou Docker)

  // Configurações de imagens
  images: {
    formats: ["image/avif", "image/webp"], // otimização automática para AVIF/WebP
    dangerouslyAllowSVG: true, // permite uso de SVGs otimizados
    contentDispositionType: "inline",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // permite imagens externas (ajuste para domínios específicos se quiser mais segurança)
      },
    ],
  },

  // Compressão e segurança
  compress: true, // ativa Brotli/Gzip em produção
  poweredByHeader: false, // remove o header X-Powered-By (segurança)

  // Funcionalidades experimentais (já estáveis no Next 15, mas marcadas como experimental)
  experimental: {
    optimizeCss: true, // otimização do CSS (reduz CSS não utilizado)
    scrollRestoration: true, // restaura posição de scroll ao navegar
    serverActions: {
      bodySizeLimit: "1mb", // limita requisições em Server Actions
      allowedOrigins: ["https://techleoneltechnology.vercel.app"], // restringe ações do servidor
    },
  },

  // Otimizações do compilador
  compiler: {
    reactRemoveProperties: true, // remove propriedades de dev do React (ex: data-testid)
  },

  // Necessário para tracing em builds standalone
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
