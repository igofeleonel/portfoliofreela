"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader, LoaderCircle } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";

export default function HeroSection() {
  const phrases = [
    "Aumente Suas Vendas Online",
    "Conquiste Novos Clientes",
    "Otimize Seu Crescimento Digital",
    "Performance e Design Exclusivo",
  ];

  const [currentPhrasesIndex, setCurrentPhraseIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [charIndex, setCharIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let typingTimeout: NodeJS.Timeout;
    let deletingTimeout: NodeJS.Timeout;

    if (isLoading) return;

    if (isTyping) {
      if (charIndex < phrases[currentPhrasesIndex].length) {
        typingTimeout = setTimeout(() => {
          setDisplayedText(
            (prev) => prev + phrases[currentPhrasesIndex][charIndex],
          );
          setCharIndex((prev) => prev + 1);
        }, 100);
      } else {
        setIsTyping(false);
        deletingTimeout = setTimeout(() => {
          setIsTyping(false);
        }, 1500);
      }
    } else {
      if (charIndex > 0) {
        deletingTimeout = setTimeout(() => {
          setDisplayedText((prev) => prev.slice(0, prev.length - 1));
          setCharIndex((prev) => prev - 1);
        }, 50);
      } else {
        setIsTyping(true);
        setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
      }
    }

    return () => {
      clearTimeout(typingTimeout);
      clearTimeout(deletingTimeout);
    };
  }, [charIndex, isTyping, currentPhrasesIndex, phrases, isLoading]);

  return (
    <section className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#0F0F0F] text-center md:text-left">
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/50 to-transparent" />

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="relative z-20 flex flex-col items-center justify-center text-white"
          >
            <LoaderCircle className="h-16 w-16 animate-spin text-blue-600" />
            <p className="mt-4 text-lg">
              Preparando sua experiência digital...
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative z-20 mx-auto flex h-full w-full max-w-7xl flex-col items-center justify-center px-4 sm:px-6 md:flex-row lg:px-8"
          >
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-1 flex-col items-center space-y-6 py-8 text-center md:items-start md:py-0 md:text-left"
            >
              <p className="text-lg font-medium text-gray-400 sm:text-lg">
                Desenvolvimento de sites
              </p>

              <h1 className="text-3xl leading-tight font-extrabold text-white sm:text-4xl md:text-5xl lg:text-6xl">
                Crio sites profissionais <br />
                que destacam seu <br />
                negócio online.
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="typewriter-text mx-auto bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-xl font-semibold text-transparent sm:text-2xl md:mx-0 md:text-3xl"
                style={{ width: "fit-content" }}
              >
                {displayedText}
                <span className="animate-blink-caret ml-1 inline-block h-full w-[0.15rem] bg-white align-bottom"></span>
              </motion.p>

              <p className="mx-auto max-w-2xl text-base text-gray-300 sm:text-lg md:mx-0 md:text-xl">
                Dê vida à sua visão com nossos serviços de desenvolvimento de
                sites, e-commerce e software. Criamos plataformas personalizadas
                com código limpo e alta performance, garantindo design exclusivo
                e entrega pontual para impulsionar suas vendas e o crescimento
                do seu negócio.
              </p>

              <div className="flex w-full max-w-md flex-col gap-4 pt-4 sm:flex-row sm:items-center sm:justify-start">
                <a
                  href="https://wa.me/5511912345678?text=Olá%2C%20gostaria%20de%20um%20orçamento%20personalizado."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex flex-1 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-r from-[#008436] to-[#00A03C] px-4 py-2 text-sm font-medium text-white"
                >
                  <span className="relative z-10">Solicitar orçamento</span>
                  <span className="animate-shimmer absolute inset-0 z-0 opacity-20" />
                </a>

                {/* Borda verde forçada via estilo inline */}
                <a
                  href="https://wa.me/5511912345678?text=Olá%2C%20gostaria%20de%20um%20orçamento%20personalizado."
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    border: "2px solid #ddebe2",
                    display: "flex",
                    flex: 1,
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    borderRadius: "0.5rem",
                    backgroundColor: "transparent",
                    padding: "0.5rem 1rem",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: "inherit",
                    textDecoration: "none",
                  }}
                >
                  <FaWhatsapp />
                  <span>Whatsapp</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              className="before:bg-primary relative hidden w-[350px] before:absolute before:-top-10 before:-left-10 before:h-[300px] before:w-[300px] before:rounded-full before:opacity-10 before:blur-2xl before:content-[''] md:block"
              initial={{ opacity: 0, x: 100 }}
              whileInView={{
                opacity: 1,
                x: 0,
                transition: {
                  duration: 1,
                },
              }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.7, delay: 1 }}
            >
              <motion.div
                initial={{ y: 0 }}
                whileInView={{
                  y: ["-10px", "10px", "-10px"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  repeatType: "loop",
                }}
              >
                <Image
                  priority
                  src="/phone_image.png"
                  alt="banner"
                  width={500}
                  height={700}
                  className="w-full object-cover"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
