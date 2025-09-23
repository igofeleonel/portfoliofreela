/* eslint-disable import/order */
/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable react/no-unknown-property */
"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function HeroSection() {
  const whatsappUrl =
    "https://wa.me/5545999214989?text=Olá! Gostaria de solicitar um orçamento para criação de site.";

  const phrases = [
    "Aumente Suas Vendas Online",
    "Conquiste Novos Clientes",
    "Otimize Seu Crescimento Digital",
    "Performance e Design Exclusivo",
  ];

  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // efeito typewriter
  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentPhrase.length) {
        setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentPhrase.slice(0, displayedText.length - 1));
      } else if (!isDeleting && displayedText.length === currentPhrase.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentPhraseIndex]);

  return (
    <div
      className="min-h-screen w-full overflow-x-hidden"
      style={{ backgroundColor: "#0F0F0F" }}
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Conteúdo Esquerdo */}
          <div className="space-y-8 text-center lg:text-left">
            <Badge
              variant="secondary"
              className="mx-auto mt-10 flex items-center gap-2 border-blue-600/30 bg-blue-600/20 px-4 py-2 text-sm font-medium text-blue-400 lg:mx-0"
            >
              <Sparkles className="h-5 w-5" />
              Desenvolvimento de sites
            </Badge>

            <div className="space-y-4">
              <h1 className="text-3xl leading-tight font-bold text-white sm:text-4xl md:text-5xl xl:text-6xl">
                Crio sites profissionais <br />
                que destacam seu <br />
                negócio online.
              </h1>

              {/* Typewriter com altura fixa para CLS */}
              <motion.p
                style={{ minHeight: "2.5rem" }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mx-auto bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-lg font-semibold text-transparent sm:text-xl md:text-2xl lg:mx-0"
              >
                {displayedText}
                <span className="animate-pulse">|</span>
              </motion.p>
            </div>

            <p className="mx-auto max-w-xl text-base leading-relaxed text-gray-300 sm:text-lg lg:mx-0">
              Dê vida à sua visão com nossos serviços de desenvolvimento!
              Oferecemos soluções personalizadas em site, e-commerce e software,
              tudo com design exclusivo e entrega pontual.
            </p>

            {/* Botões */}
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button
                size="lg"
                className="group relative overflow-hidden border border-emerald-400/20 px-6 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, #008436, #00A53E)`,
                  boxShadow:
                    "0 0 20px rgba(0, 132, 54, 0.3), 0 0 40px rgba(0, 165, 62, 0.2)",
                }}
                asChild
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <span className="relative z-10">Solicitar Orçamento</span>
                  <div
                    className="absolute inset-0 -translate-x-full skew-x-12"
                    style={{
                      background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.08), rgba(255,255,255,0.15), rgba(255,255,255,0.08), transparent)`,
                      animation: "shimmer 2s infinite linear",
                    }}
                  ></div>
                  <style jsx>{`
                    @keyframes shimmer {
                      0% {
                        transform: translateX(-100%) skewX(12deg);
                      }
                      100% {
                        transform: translateX(200%) skewX(12deg);
                      }
                    }
                  `}</style>
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="flex items-center justify-center gap-2 border-gray-600 bg-transparent px-6 py-3 text-lg font-semibold text-gray-300 hover:border-gray-600 hover:bg-transparent hover:text-gray-300"
                asChild
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                  </svg>
                  WhatsApp
                </a>
              </Button>
            </div>

            {/* Badges com min-height */}
            <div className="flex min-h-[3rem] flex-wrap justify-center gap-4 pt-4 lg:justify-start">
              <Badge
                variant="outline"
                className="border-gray-600 px-4 py-2 text-gray-300"
              >
                <span className="mr-1 text-emerald-400">●</span> 5+ Projetos
                entregues
              </Badge>
              <Badge
                variant="outline"
                className="border-gray-600 px-4 py-2 text-gray-300"
              >
                <span className="mr-1 text-emerald-400">●</span> Entrega
                Garantida
              </Badge>
              <Badge
                variant="outline"
                className="border-gray-600 px-4 py-2 text-gray-300"
              >
                <span className="mr-1 text-emerald-400">●</span> Suporte 24/7
              </Badge>
            </div>
          </div>

          {/* Conteúdo Direito */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative aspect-[2/3] max-w-xs sm:max-w-sm md:max-w-md lg:max-w-full">
              <div className="absolute inset-0 scale-110 rounded-full bg-gradient-to-r from-emerald-500/20 to-blue-500/20 blur-3xl"></div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src="/phone_image.svg"
                  alt="Phone mockup"
                  fill
                  className="relative z-10 h-auto w-full object-contain"
                  priority
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
