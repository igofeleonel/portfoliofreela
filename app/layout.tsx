import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Footer from "./_components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tech Leonel Technology",
  description:
    "Transforme sua presença digital com sites modernos e Landing Pages de alta conversão. A Tech Leonel Technology une design, performance e estratégias de marketing para destacar o seu negócio online.",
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
