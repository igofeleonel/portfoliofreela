"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  CheckCircle,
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
} from "@/components/ui/dialog";

export default function ServiceCardsCustom() {
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [ratings, setRatings] = useState<{ [key: number]: number }>({});
  const [hoveredStar, setHoveredStar] = useState<number | null>(null);

  const handleRating = (serviceIndex: number, rating: number) => {
    setRatings((prev) => ({ ...prev, [serviceIndex]: rating }));
  };
  const services = [
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Sites de Alta Conversão",
      description:
        "Sites desenvolvidos com foco em conversão, usando as melhores práticas de UX/UI e otimização para resultados.",
      highlight: "Mais Vendas",
      mockup: "",
      price: "A partir de R$300,00 há R$500,00",
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "SEO & Performance",
      description:
        "Desenvolvimento otimizado para Google com carregamento ultra rápido e design responsivo.",
      highlight: "Mais Visibilidade",
      mockup: "",
      price: "R$500,00",
    },
    {
      icon: <Code className="h-8 w-8" />,
      title: "Sistemas Personalizados",
      description:
        "Automação de processos e sistemas web sob medida para aumentar sua produtividade.",
      highlight: "Mais Eficiência",
      mockup: "",
      price: "R$500,00",
    },
    {
      icon: <Monitor className="h-8 w-8" />,
      title: "Site Empresarial",
      description:
        "Desenvolvimento de sites modernos, rápidos e responsivos, projetados para destacar o seu negócio.",
      highlight: "Mais credibilidade",
      mockup: "",
      price: "A partir de R$1.500",
    },
    {
      icon: <Settings className="h-8 w-8" />,
      title: "Software",
      description: "Criação de lojas virtuais completas. Seguras e escaláveis.",
      highlight: "Mais Crescimento",
      mockup: "",
      price: "R$1.000",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Landing Page",
      description:
        "Páginas otimizadas para campanhas específicas, projetadas para conversão, geração de leads e promoção de serviços ou produtos.",
      highlight: "Mais Conversão",
      mockup: "",
      price: "A partir de R$300,0 há R$500,00",
    },
    {
      icon: <ShoppingCart className="h-8 w-8" />,
      title: "E-commerce Completo",
      description:
        "Lojas virtuais profissionais com sistema de pagamento, gestão de produtos e relatórios de vendas.",
      highlight: "Mais Lucro",
      mockup: "",
      price: "R$1.000,00",
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Código Limpo & Otimizado",
      description:
        "Sites desenvolvidos com as melhores práticas, carregamento ultra rápido e 100% responsivo para todos os dispositivos.",
      highlight: "Mais Qualidade",
      mockup: "",
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: "Suporte Técnico Vitalício",
      description:
        "Manutenção, atualizações e suporte técnico contínuo. Seu site sempre funcionando perfeitamente",
      highlight: "Mais Tranquilidade",
      mockup: "",
      price: "R$300/mês",
    },
  ];
  const benefits = [
    {
      title: "Código Limpo & Otimizado",
      description:
        "Sites desenvolvidos com as melhores práticas, carregamento ultra rápido e 100% responsivo para todos os dispositivos.",
    },
    {
      title: "SEO & Performance Garantidos",
      description:
        "Seu site vai aparecer no Google! Otimização completa para mecanismos de busca e velocidade de carregamento superior.",
    },
    {
      title: "Suporte Técnico Vitalício",
      description:
        "Manutenção, atualizações e suporte técnico contínuo. Seu site sempre funcionando perfeitamente.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      <section className="bg-[#0F0F0F] py-16">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 font-sans text-3xl leading-tight font-bold md:text-4xl">
                Desenvolvedor especializado em sites que realmente{" "}
                <span className="text-blue-600">vendem</span>
              </h2>

              <p className="mb-8 font-sans text-lg leading-tight text-gray-400">
                Não crio apenas sites bonitos - desenvolvo soluções web
                completas que geram resultados reais. Cada projeto é
                desenvolvido com tecnologias modernas, focado em performance e
                conversão.
              </p>

              <div className="mb-8 flex flex-col gap-4 sm:flex-row">
                <Button
                  asChild
                  className="bg-green-500 text-white shadow-lg transition-all duration-300 hover:bg-green-600 hover:shadow-xl"
                >
                  <a
                    href="https://wa.me/5545999214989?text=Ol%C3%A1%2C%20quero%20um%20site%20profissional."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Code className="mr-2 h-5 w-5" />
                    QUERO MEU SITE PROFISSIONAL
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>

                <Button
                  variant="outline"
                  className="border-blue-500 bg-transparent text-blue-600 transition-all duration-300 hover:bg-blue-50"
                  size="lg"
                >
                  Ver Portfólio
                </Button>
              </div>
            </div>

            {/* Right Content - Benefits */}
            <div className="space-y-6">
              {benefits.map((benefits, index) => (
                <div
                  key={index}
                  className="mt-4 flex items-start gap-4 rounded-lg border border-gray-200 bg-gray-50 p-6 shadow-lg"
                >
                  <div className="flex-shrink-0">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-gray-800">
                      {benefits.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-gray-600">
                      {benefits.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-[#0F0F0F] py-24">
        <div className="container mx-auto px-4">
          <div className="mb-20 text-center">
            <h2 className="mb-6 font-sans text-3xl leading-tight font-bold text-white md:text-5xl">
              Meus{" "}
              <span className="text-gradient bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Serviços
              </span>
            </h2>

            <p className="mx-auto mb-12 max-w-3xl font-sans text-lg leading-relaxed text-gray-200">
              Soluções completas para fazer seu negócio crescer na internet.
              Cada serviço é pensado para gerar mais vendas e resultados
              concretos.
            </p>
          </div>

          {/* 12 Service Cards Grid */}
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group cursor-pointer border-gray-800 bg-gradient-to-br from-gray-900/50 to-gray-800/30 transition-all duration-300 hover:scale-105 hover:transform hover:border-gray-600 hover:shadow-2xl"
                onClick={() => setSelectedService(index)}
              >
                <CardHeader>
                  <div className="mb-4 w-fit rounded-full bg-gradient-to-br from-green-500/20 to-blue-500/20 p-3 transition-transform duration-300 group-hover:scale-110">
                    <div className="text-green-400 transition-colors duration-300 group-hover:text-green-300">
                      {service.icon}
                    </div>
                  </div>
                  <div className="mb-2 flex items-center justify-between">
                    <CardTitle className="font-sans text-xl text-white transition-colors duration-300 group-hover:text-green-400">
                      {service.title}
                    </CardTitle>
                  </div>
                  <Badge className="w-fit border-blue-500/30 bg-blue-500/20 text-xs text-blue-300">
                    {service.highlight}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <CardDescription className="font-sans leading-relaxed text-gray-300 transition-colors duration-200 group-hover:text-gray-200">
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
        <DialogContent className="max-h-[90vh] w-[95vw] max-w-4xl overflow-y-auto border-gray-800 bg-gray-900">
          {selectedService !== null && (
            <div>
              <DialogHeader className="border-b border-gray-800 pb-4">
                <DialogTitle className="text-2xl font-bold text-white">
                  {services[selectedService].title}
                </DialogTitle>
              </DialogHeader>

              <div className="mt-6 space-y-6 pb-4">
                <div className="relative h-48 overflow-hidden rounded-lg bg-gray-800 sm:h-64 lg:h-80">
                  <img
                    src={services[selectedService].mockup || ""}
                    alt={`Mockup do ${services[selectedService].title}`}
                    className="h-full w-full object-cover"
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

                <p className="text-sm leading-relaxed text-gray-300 sm:text-base">
                  {services[selectedService].description}
                </p>

                <div className="rounded-lg border border-green-500/20 bg-gradient-to-br from-green-500/10 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="mb-1 text-sm text-gray-400">Investimento</p>
                      <p className="text-lg font-bold text-white sm:text-xl">
                        {services[selectedService].price}
                      </p>
                    </div>
                    <div className="text-green-400">
                      <Star className="h-6 w-6" />
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-pink-500/10 p-4">
                  <div className="text-center">
                    <p className="mb-3 flex items-center justify-center gap-2 text-sm text-gray-300">
                      <Heart className="h-4 w-4 text-pink-400" />
                      Gostou deste serviço?
                    </p>

                    <div className="mb-3 flex justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => handleRating(selectedService, star)}
                          onMouseEnter={() => setHoveredStar(star)}
                          onMouseLeave={() => setHoveredStar(null)}
                          className="transition-all duration-200 hover:scale-110"
                        >
                          <Star
                            className={`h-5 w-5 transition-colors duration-200 sm:h-6 sm:w-6 ${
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
                        Obrigado pela avaliação de {ratings[selectedService]}{" "}
                        estrela
                        {ratings[selectedService] > 1 ? "s" : ""}!
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button className="flex-1 bg-green-500 text-white hover:bg-green-600">
                    Solicitar Orçamento
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 border-gray-600 bg-transparent text-gray-300 hover:bg-gray-800"
                  >
                    Ver Detalhes
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
