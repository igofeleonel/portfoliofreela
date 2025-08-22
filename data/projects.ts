import type { Project } from "@/types/project";

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 1,
    title: "FSW Barber",
    category: "Sistema / Barbearia",
    description:
      "FSW Barber é um sistema moderno para barbearias que permite a busca de agendamentos próximos, oferece agendamentos online com horários disponíveis em tempo real e garante login seguro com o Google.",
    image: "/Mockup FSW Barber.svg?height=200&width=350",
    createdByUser: false,
    adminRating: 5,
    siteUrl: "https://fsw-barber-flame.vercel.app/",
    isCompleted: true,
  },
  {
    id: 2,
    title: "Doutor Agenda",
    category: "Clínica de Agendamentos",
    description:
      "Doutor Agenda (Clínica+) é uma plataforma web para clínicas médicas que facilita o gerenciamento de médicos, pacientes e agendamentos, com dashboard interativo, login seguro pelo Google e integração com planos e assinaturas.",
    image: "/Mockup Dr Agenda.svg?height=200&width=350",
    createdByUser: true,
    adminRating: 4,
    siteUrl: "https://doutor-agenda-theta.vercel.app/authentication",
    isCompleted: true,
  },
  {
    id: 3,
    title: "Landing Page Hamburgueria",
    category: "Landing Page / Restaurante",
    description:
      "O cliente faz pedidos online com integração ao WhatsApp, horário de funcionamento exibido em tempo real e notificações de fechamento.",
    image: "/Mockup Hamburgueria.svg?height=200&width=350",
    createdByUser: true,
    adminRating: 4,
    siteUrl: "https://hamburgueria-do-igorfelipe.vercel.app/",
    isCompleted: true,
  },
  {
    id: 4,
    title: "Landing Page Pet",
    category: "Landing Page / Pet",
    description:
      "O cliente pode visualizar todos os serviços e produtos oferecidos pela loja de pets em um site moderno e responsivo. A página conta com botão de contato integrado ao WhatsApp para facilitar a comunicação rápida, além de uma seção de depoimentos reais de clientes, transmitindo credibilidade e confiança. O site é otimizado para que o cliente acompanhe facilmente informações sobre a empresa, horários de atendimento e formas de contato.",
    image: "/Mockup petdev.svg?height=200&width=350",
    createdByUser: true,
    adminRating: 5,
    siteUrl: "https://petdev-gamma.vercel.app/",
    isCompleted: true,
  },
  {
    id: 5,
    title: "Landing Page Fotografia",
    category: "Site Empresarial / Tecnologia",
    description:
      "O usuário pode conhecer o portfólio do fotógrafo em um site moderno e intuitivo, com destaque para imagens em alta qualidade. A página conta com botão de contato direto via WhatsApp, facilitando o agendamento de sessões e o esclarecimento de dúvidas. O design transmite profissionalismo e valoriza o trabalho apresentado, reforçando a confiança dos clientes.",
    image: "/Mockup Fotografia.svg?height=200&width=350",
    createdByUser: false,
    adminRating: 5,
    siteUrl: "https://portfolio-photography-ashen.vercel.app/",
    isCompleted: true,
  },
];
