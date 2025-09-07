"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Code,
  Globe,
  Headphones,
  Heart,
  Monitor,
  Settings,
  Shield,
  ShoppingCart,
  Star,
  Target,
  Zap,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function ServiceCardsCustom() {
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [ratings, setRatings] = useState<{ [key: number]: number }>({});
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<{ [key: number]: boolean }>({});

  const handleRating = (serviceIndex: number, rating: number) => {
    setRatings((prev) => ({ ...prev, [serviceIndex]: rating }));
  };

  const toggleFavorite = (serviceIndex: number) => {
    setFavorites((prev) => ({ ...prev, [serviceIndex]: !prev[serviceIndex] }));
  };

  const whats = "https://wa.me/5545999214989?text=";

  const services = [
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Sites de Alta Conversão",
      description:
        "Sites desenvolvidos com foco em conversão, usando as melhores práticas de UX/UI e otimização para resultados.",
      highlight: "Mais Vendas",
      mockup: "/Mockup do Site de Alta Conversão.svg",
      price: "A partir de R$300,00 a R$500,00",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "SEO & Performance",
      description:
        "Desenvolvimento otimizado para Google com carregamento ultra rápido e design responsivo.",
      highlight: "Mais Visibilidade",
      mockup: "/Mockup SEO & Performance.svg",
      price: "R$500,00",
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Sistemas Personalizados",
      description:
        "Automação de processos e sistemas web sob medida para aumentar sua produtividade.",
      highlight: "Mais Eficiência",
      mockup: "/Mockup Sistemas Personalizados.svg",
      price: "R$500,00",
    },
    {
      icon: <Monitor className="h-8 w-8" />,
      title: "Site Empresarial",
      description:
        "Desenvolvimento de sites modernos, rápidos e responsivos, projetados para destacar o seu negócio.",
      highlight: "Mais Credibilidade",
      mockup: "/Mockup Site Empresarial.svg",
      price: "A partir de R$1.500",
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Software",
      description: "Criação de softwares completos, seguros e escaláveis.",
      highlight: "Mais Crescimento",
      mockup: "/Mockup Software.svg",
      price: "R$1.000",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Landing Page",
      description:
        "Páginas otimizadas para campanhas específicas, projetadas para conversão, geração de leads e promoção de serviços ou produtos.",
      highlight: "Mais Conversão",
      mockup: "/Mockup LandingPage.svg",
      price: "A partir de R$300,00 a R$500,00",
    },
    {
      icon: <ShoppingCart className="h-8 w-8" />,
      title: "E-commerce Completo",
      description:
        "Lojas virtuais profissionais com sistema de pagamento, gestão de produtos e relatórios de vendas.",
      highlight: "Mais Lucro",
      mockup: "/Mockup E-commerce Completo.svg",
      price: "R$1.000,00",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Código Limpo & Otimizado",
      description:
        "Sites desenvolvidos com as melhores práticas, carregamento ultra rápido e 100% responsivo para todos os dispositivos.",
      highlight: "Mais Qualidade",
      mockup: "/Mockup Código Limpo & Otimizado.svg",
      price: "Sob consulta",
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: "Suporte Técnico Vitalício",
      description:
        "Manutenção, atualizações e suporte técnico contínuo. Seu site sempre funcionando perfeitamente.",
      highlight: "Mais Tranquilidade",
      mockup: "/Mockup Suporte.svg",
      price: "R$300/mês",
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0F0F0F]">
      <section className="bg-[#0F0F0F] py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="mb-4 text-3xl font-bold text-white sm:mb-6 md:text-5xl">
              Meus{" "}
              <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Serviços
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-200 sm:max-w-3xl sm:text-lg">
              Soluções completas para fazer seu negócio crescer na internet.
            </p>
          </div>

          <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service, index) => (
              <Card
                key={index}
                onClick={() => setSelectedService(index)}
                className="group cursor-pointer border border-gray-800 bg-gradient-to-br from-gray-900/50 to-gray-800/30 transition-transform duration-300 hover:scale-105"
              >
                <CardHeader>
                  <div className="mb-4 w-fit rounded-full bg-gradient-to-br from-green-500/20 to-blue-500/20 p-3">
                    <div className="text-green-400">{service.icon}</div>
                  </div>
                  <CardTitle className="text-lg text-white sm:text-xl">
                    {service.title}
                  </CardTitle>
                  <Badge className="mt-2 border-blue-500/30 bg-blue-500/20 text-blue-300">
                    {service.highlight}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-300">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Dialog
        open={selectedService !== null}
        onOpenChange={() => setSelectedService(null)}
      >
        <DialogContent className="max-h-[90vh] w-[95vw] max-w-4xl overflow-y-auto border-gray-800 bg-gray-900 sm:w-[90vw]">
          {selectedService !== null && (
            <div>
              <DialogHeader className="border-b border-gray-800 pb-4">
                <DialogTitle className="text-xl font-bold text-white sm:text-2xl">
                  {services[selectedService].title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Detalhes
                </DialogDescription>
              </DialogHeader>

              <div className="mt-6 space-y-6 pb-4">
                <div className="relative h-[40vh] w-full overflow-hidden rounded-lg bg-gray-800 sm:h-[50vh] lg:h-[60vh]">
                  <Image
                    src={services[selectedService].mockup}
                    alt={`Mockup do serviço ${services[selectedService].title}`}
                    fill
                    className="object-cover"
                    sizes="100vw"
                    priority
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-full bg-gradient-to-br from-green-500/20 to-blue-500/20 p-3">
                    <div className="text-green-400">
                      {services[selectedService].icon}
                    </div>
                  </div>
                  <Badge className="border-blue-500/30 bg-blue-500/20 text-blue-300">
                    {services[selectedService].highlight}
                  </Badge>
                </div>

                <p className="text-sm text-gray-300 sm:text-base">
                  {services[selectedService].description}
                </p>

                <div className="rounded-lg border border-green-500/20 bg-gradient-to-br from-green-500/10 p-4">
                  <p className="mb-1 text-sm text-gray-400">Investimento</p>
                  <p className="text-lg font-bold text-white sm:text-xl">
                    {services[selectedService].price}
                  </p>
                </div>

                {/* Avaliação e favorito */}
                <div className="rounded-lg border border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-pink-500/10 p-4">
                  <div className="space-y-3 text-center">
                    <button
                      onClick={() => toggleFavorite(selectedService)}
                      className="transition-transform duration-200 hover:scale-110"
                    >
                      <Heart
                        className={`mx-auto h-6 w-6 ${
                          favorites[selectedService]
                            ? "fill-pink-500 text-pink-500"
                            : "text-gray-400 hover:text-pink-400"
                        }`}
                      />
                    </button>
                    <div className="flex justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => handleRating(selectedService, star)}
                          onMouseEnter={() => setHoveredStar(star)}
                          onMouseLeave={() => setHoveredStar(null)}
                        >
                          <Star
                            className={`h-5 w-5 ${
                              star <=
                              (hoveredStar || ratings[selectedService] || 0)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-600 hover:text-yellow-300"
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    {ratings[selectedService] && (
                      <p className="text-sm font-medium text-green-400">
                        Avaliação: {ratings[selectedService]} estrela
                        {ratings[selectedService] > 1 ? "s" : ""}
                      </p>
                    )}
                  </div>
                </div>

                <a
                  href={`${whats}Olá,%20tenho%20interesse%20no%20serviço%20${encodeURIComponent(
                    services[selectedService].title,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full"
                >
                  <Button className="w-full bg-green-500 text-white hover:bg-green-600">
                    Falar no WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
