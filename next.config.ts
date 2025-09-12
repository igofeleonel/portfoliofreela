import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true, // ativa o modo estrito do React
  swcMinify: true, // usa o SWC para minificação
  output: "standalone", // cria um build portável que inclui todas as dependências
  experimental: {
    // Se você quiser usar Server Actions, use um objeto vazio ou configure corretamente:
    // serverActions: {},
    // serverActions: {
    //   bodySizeLimit: "1mb",
    //   allowedOrigins: ["https://techleonel.com"],
    // },
  },
};

export default nextConfig;
