import { Cloud, Code, ShoppingCart } from "lucide-react";

type Service = {
  icon: React.ElementType;
  rating: number;
  title: string;
  description: string;
  features: string[];
  deliveryTime: string;
  price: string;
};

type ServiceCardProps = {
  service: Service;
};

const ServiceCard = ({ service }: ServiceCardProps) => {
  const Icon = service.icon;
  return (
    <div className="bg-card text-card-foreground rounded-lg border p-6 shadow-md">
      <Icon className="mb-4 h-10 w-10" />
      <h2 className="text-xl font-semibold">{service.title}</h2>
      <p className="text-muted-foreground mt-2 text-sm">
        {service.description}
      </p>
      <ul className="mt-4 list-inside list-disc text-sm">
        {service.features.map((feature, i) => (
          <li key={i}>{feature}</li>
        ))}
      </ul>
      <p className="mt-4 font-medium">{service.deliveryTime}</p>
      <p className="text-primary mt-2 font-bold">{service.price}</p>
    </div>
  );
};

const ProductPricing = () => {
  const services: Service[] = [
    {
      icon: Code,
      rating: 4.8,
      title: "Landing Page",
      description:
        "Páginas de alta conversão otimizadas para suas campanhas de marketing. O valor pode variar de acordo com o número de páginas.",
      features: ["Alta Conversão", "Analytics", "A/B Testing", "Integrações"],
      deliveryTime: "3-5 dias",
      price: "A partir de R$300 - R$500",
    },
    {
      icon: ShoppingCart,
      rating: 4.9,
      title: "E-commerce",
      description:
        "Plataforma de e-commerce completa para vender seus produtos online com segurança e escalabilidade.",
      features: [
        "Gateway Pagamento",
        "Gestão Estoque",
        "Relatórios",
        "SEO para Produtos",
      ],
      deliveryTime: "15-30 dias",
      price: "R$1.000,00",
    },
    {
      icon: Cloud,
      rating: 4.7,
      title: "SaaS (Software as a Service)",
      description:
        "Desenvolvimento de soluções de software como serviço personalizadas para atender às suas necessidades de negócio.",
      features: [
        "Multi-tenant",
        "APIs Robustas",
        "Escalabilidade",
        "Segurança de Dados",
      ],
      deliveryTime: "20-50 dias",
      price: "R$ 2.000,00",
    },
  ];

  return (
    <div className="bg-background text-foreground min-h-screen py-12">
      <div className="container mx-auto px-4 py-8 md:px-6 lg:py-16">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Meus Serviços
          </h1>
          <p className="text-muted-foreground mt-4 text-lg md:text-xl">
            Desbloqueie o potencial do seu negócio digital com soluções
            tecnológicas que geram resultados e impulsionam o seu crescimento.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductPricing;
