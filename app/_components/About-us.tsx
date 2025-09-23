/* eslint-disable import/order */
import Image from "next/image";
import { Rocket, Users, Target, Timer } from "lucide-react";

export default function AboutUs() {
  return (
    <section id="aboutus" className="bg-background px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-foreground text-3xl font-bold sm:text-4xl md:text-5xl">
                Sobre{" "}
                <span className="text-accent">Tech Leonel Technology</span>
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed sm:text-lg md:text-xl">
                Transformando ideias em soluções digitais
              </p>
            </div>

            <p className="text-foreground text-base leading-relaxed sm:text-lg md:text-xl">
              Somos especialistas em criação de sites e desenvolvimento web com
              foco em resultados. Atendemos empresas em todo o estado, desde a
              capital até o interior. Nossa missão é transformar sua presença
              digital em uma ferramenta poderosa de vendas e crescimento.
            </p>

            {/* Features */}
            <div className="space-y-6">
              {[
                {
                  icon: <Rocket className="text-accent h-6 w-6" />,
                  title: "Performance Otimizada",
                  description:
                    "Sites rápidos e otimizados para mecanismos de busca",
                },
                {
                  icon: <Users className="text-accent h-6 w-6" />,
                  title: "Design Responsivo",
                  description: "Layout adaptável em qualquer dispositivo",
                },
                {
                  icon: <Target className="text-accent h-6 w-6" />,
                  title: "Suporte Contínuo",
                  description: "Acompanhamento e manutenção após a entrega",
                },
                {
                  icon: <Timer className="text-accent h-6 w-6" />,
                  title: "Entrega no Prazo",
                  description: "Compromisso com agilidade e responsabilidade",
                },
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="bg-accent/10 flex-shrink-0 rounded-lg p-3">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-foreground mb-2 text-base font-bold sm:text-lg md:text-xl">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm sm:text-base md:text-lg">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className="relative flex w-full justify-center lg:justify-end">
            <div className="bg-muted/10 aspect-square w-full max-w-md overflow-hidden rounded-2xl sm:max-w-lg lg:max-w-full lg:translate-x-8">
              <Image
                src="/professional-working.svg"
                alt="Tech Leonel Technology team working together"
                width={1200}
                height={800}
                className="h-full w-full object-cover"
                priority={true}
                placeholder="blur" // Transição suave
                blurDataURL="/professional-working-blur.svg" // versão tiny do SVG
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
