"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, FileText, Code, Clock } from "lucide-react";

interface ProcessStep {
  id: number;
  title: string;
  duration: string;
  description: string;
  icon: React.ReactNode;
}

const steps: ProcessStep[] = [
  {
    id: 1,
    title: "Conversa Inicial",
    duration: "30-60 min",
    description:
      "Entendemos suas necessidades, objetivos e visão do projeto através de uma conversa detalhada.",
    icon: <MessageCircle className="h-6 w-6" />,
  },
  {
    id: 2,
    title: "Proposta & Planejamento",
    duration: "1-2 dias",
    description:
      "Criamos uma proposta detalhada com cronograma, funcionalidades e investimento necessário.",
    icon: <FileText className="h-6 w-6" />,
  },
  {
    id: 3,
    title: "Desenvolvimento",
    duration: "3-25 dias",
    description:
      "Desenvolvemos sua solução com atualizações regulares e sua participação ativa no processo.",
    icon: <Code className="h-6 w-6" />,
  },
];

export default function ComoTrabalhamos() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const [lineProgress, setLineProgress] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const stepIndex = Number.parseInt(
            entry.target.getAttribute("data-step") || "0",
          );

          if (entry.isIntersecting) {
            setVisibleSteps((prev) => {
              if (!prev.includes(stepIndex)) {
                return [...prev, stepIndex].sort();
              }
              return prev;
            });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "-50px 0px",
      },
    );

    stepRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      const sectionStart = sectionTop - windowHeight;
      const sectionEnd = sectionTop + sectionHeight;

      if (scrollY >= sectionStart && scrollY <= sectionEnd) {
        const progress = Math.min(
          Math.max((scrollY - sectionStart) / (sectionEnd - sectionStart), 0),
          1,
        );
        setLineProgress(progress * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-x-hidden px-4 py-20 sm:px-6 lg:px-8"
      style={{ backgroundColor: "#0F0F0F" }}
    >
      <div className="mx-auto max-w-6xl">
        {/* Cabeçalho */}
        <div className="mb-20 text-center">
          <h2 className="mb-6 text-4xl font-bold text-white sm:text-5xl md:text-6xl">
            Como{" "}
            <span className="relative" style={{ color: "#1377CD" }}>
              Trabalhamos
              <div className="absolute right-0 -bottom-2 left-0 h-1 bg-gradient-to-r from-transparent via-[#1377CD] to-transparent opacity-50" />
            </span>
          </h2>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-gray-300 sm:text-lg md:text-xl">
            Um processo transparente e eficiente para transformar sua ideia em
            realidade
          </p>
        </div>

        {/* Etapas do processo */}
        <div className="relative">
          {/* Linha conectando animada */}
          <div className="absolute top-0 bottom-0 left-1/2 hidden w-1 -translate-x-1/2 transform bg-gray-700 md:block">
            <div
              className="w-full bg-gradient-to-b from-[#1377CD] to-[#1377CD]/60 transition-all duration-1000 ease-out"
              style={{ height: `${lineProgress}%` }}
            />
          </div>

          <div className="space-y-12 sm:space-y-16 md:space-y-24">
            {steps.map((step, index) => (
              <div
                key={step.id}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                data-step={step.id}
                className={`relative transform transition-all duration-1000 ${
                  visibleSteps.includes(step.id)
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >
                {/* Número da etapa */}
                <div className="absolute top-0 left-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 transform md:block">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold text-white transition-all duration-700 ${
                      visibleSteps.includes(step.id)
                        ? "scale-100 shadow-lg shadow-[#1377CD]/30"
                        : "scale-75"
                    }`}
                    style={{
                      backgroundColor: "#1377CD",
                      boxShadow: visibleSteps.includes(step.id)
                        ? `0 0 30px rgba(19, 119, 205, 0.4)`
                        : "none",
                    }}
                  >
                    {step.id}
                  </div>
                </div>

                {/* Card de conteúdo */}
                <div
                  className={`grid items-center gap-6 sm:gap-8 md:grid-cols-2 ${
                    index % 2 === 0 ? "" : "md:grid-flow-col-dense"
                  }`}
                >
                  <div className={`${index % 2 === 0 ? "" : "md:col-start-2"}`}>
                    <div
                      className={`rounded-2xl border p-6 backdrop-blur-sm transition-all duration-700 hover:scale-105 sm:p-8 ${
                        visibleSteps.includes(step.id)
                          ? "border-[#1377CD]/30 bg-white/10 shadow-xl shadow-[#1377CD]/10"
                          : "border-gray-700/30 bg-white/5"
                      }`}
                    >
                      {/* Número da etapa mobile */}
                      <div className="mb-4 md:hidden">
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white"
                          style={{ backgroundColor: "#1377CD" }}
                        >
                          {step.id}
                        </div>
                      </div>

                      <div className="mb-4 flex items-start gap-4">
                        <div
                          className="rounded-lg p-3"
                          style={{ backgroundColor: "rgba(19, 119, 205, 0.2)" }}
                        >
                          <div style={{ color: "#1377CD" }}>{step.icon}</div>
                        </div>
                        <div className="flex-1">
                          <h3 className="mb-2 text-xl font-bold text-white sm:text-2xl">
                            {step.title}
                          </h3>
                          <div className="mb-4 flex items-center gap-2 text-gray-400">
                            <Clock className="h-4 w-4" />
                            <span className="text-sm">{step.duration}</span>
                          </div>
                        </div>
                      </div>

                      <p className="leading-relaxed text-gray-300">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Espaço para layout alternado */}
                  <div
                    className={`hidden md:block ${
                      index % 2 === 0 ? "" : "md:col-start-1"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA final */}
        <div className="mt-16 text-center sm:mt-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#1377CD]/30 bg-white/10 px-4 py-2 backdrop-blur-sm sm:px-6 sm:py-3">
            <div className="h-2 w-2 animate-pulse rounded-full bg-[#1377CD]" />
            <span className="text-sm text-gray-300 sm:text-base">
              Pronto para começar seu projeto?
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
