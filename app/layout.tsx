import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Footer from "./_components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap", // evita bloqueio de renderização
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tech Leonel Technology",
  description:
    "Transforme sua presença digital com sites modernos e Landing Pages de alta conversão. A Tech Leonel Technology une design, performance e estratégias de marketing para destacar o seu negócio online.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Tech Leonel Technology",
    description:
      "Desenvolvimento Sites Profissionais | Landing Page | Sites de Alta Conversão | Sistemas personalizados | Site Empresarial",
    siteName: "Tech Leonel Technology",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/favicon.ico",
        width: 64,
        height: 64,
        alt: "Tech Leonel Technology",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Leonel Technology",
    description: "Desenvolvimento Sites Profissionais",
    images: ["/favicon.ico"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col bg-[#000000] text-white antialiased`}
      >
        <Toaster />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
