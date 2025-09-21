import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true, // ativa modo estrito do React
  swcMinify: true, // minificação com SWC
  output: "standalone", // build portável

  // Configurações de imagens
  images: {
    formats: ["image/avif", "image/webp"], // otimização automática AVIF/WebP
    dangerouslyAllowSVG: true, // permite SVG otimizado
    contentDispositionType: "inline",
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**", // libera imagens externas
      },
    ],
  },

  // Compressão e segurança
  compress: true, // Brotli/Gzip em produção
  poweredByHeader: false, // remove header X-Powered-By

  experimental: {
    optimizeCss: true, // otimização CSS
    scrollRestoration: true, // restaura scroll automaticamente
    serverActions: {
      bodySizeLimit: "1mb",
      allowedOrigins: ["https://techleoneltechnology.vercel.app"],
    },
  },

  // Reduz JS não utilizado e evita legacy JS automaticamente
  compiler: {
    reactRemoveProperties: true, // remove propriedades de desenvolvimento do React
  },

  outputFileTracingRoot: __dirname,
};

export default nextConfig;
