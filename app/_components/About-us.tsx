import { Rocket, Users, Target, Timer } from "lucide-react";

export default function AboutUs() {
  return (
    <section className="bg-background px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-foreground text-4xl font-bold">
                Sobre{" "}
                <span className="text-accent">Tech Leonel Technology</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Transformando ideias em soluções digitais
              </p>
            </div>

            <p className="text-foreground text-lg leading-relaxed">
              Somos especialistas em criação de sites e desenvolvimento web com
              foco em resultados. Atendemos empresas em todo o estado, desde a
              capital até o interior. Nossa missão é transformar sua presença
              digital em uma ferramenta poderosa de vendas e crescimento.
            </p>

            {/* Features */}
            <div className="space-y-6">
              {/* Feature 1 */}
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 rounded-lg p-3">
                  <Rocket className="text-accent h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-foreground mb-2 font-bold">
                    Performance Otimizada
                  </h3>
                  <p className="text-muted-foreground">
                    Sites rápidos e otimizados para mecanismos de busca
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 rounded-lg p-3">
                  <Users className="text-accent h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-foreground mb-2 font-bold">
                    Design Responsivo
                  </h3>
                  <p className="text-muted-foreground">
                    Layout adaptável em qualquer dispositivo
                  </p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 rounded-lg p-3">
                  <Target className="text-accent h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-foreground mb-2 font-bold">
                    Suporte Contínuo
                  </h3>
                  <p className="text-muted-foreground">
                    Acompanhamento e manutenção após a entrega
                  </p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 rounded-lg p-3">
                  <Timer className="text-accent h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-foreground mb-2 font-bold">
                    Entrega no Prazo
                  </h3>
                  <p className="text-muted-foreground">
                    Compromisso com agilidade e responsabilidade
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="bg-muted/10 aspect-square overflow-hidden rounded-2xl">
              <img
                src="/professional-working.svg"
                alt="Tech Leonel Technology team working together"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
