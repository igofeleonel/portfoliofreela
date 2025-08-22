import type { Project } from "@/types/project";

export const projectsData: Project[] = [
  {
    id: 1,
    title: "FSW Barber",
    description:
      "FSW Barber é um sistema moderno para barbearias que permite a busca de agendamentos próximos, oferece agendamentos online com horários disponíveis em tempo real e garante login seguro com o Google.",
    image: "/Mockup FSW Barber.svg?height=300&width=400",
    category: "Sistema de Agendamentos Barbearia",
  },
  {
    id: 2,
    title: "Doutor Agenda",
    description:
      "Doutor Agenda (Clínica+) é uma plataforma web para clínicas médicas que facilita o gerenciamento de médicos, pacientes e agendamentos, com dashboard interativo, login seguro pelo Google e integração com planos e assinaturas.",
    image: "/Mockup Dr Agenda.svg?height=300&width=400",
    category: "Clínica de Agendamentos",
  },
  {
    id: 3,
    title: "Landing Page hamburgueria",
    description:
      "O cliente pode fazer pedidos diretamente pelo site, com integração via API do WhatsApp para envio automático do endereço e itens solicitados. O sistema exibe o horário de funcionamento em tempo real: em verde quando a loja está aberta, permitindo pedidos, e em vermelho quando está fechada, notificando o cliente pelo Toastify.",
    image: "/Mockup Dev Burguer.svg?height=300&width=400",
    category: "Landing Page / Delivery",
  },
  {
    id: 4,
    title: "Landing Page Pet",
    description:
      "O cliente pode visualizar todos os serviços e produtos oferecidos pela loja de pets em um site moderno e responsivo. A página conta com botão de contato integrado ao WhatsApp para facilitar a comunicação rápida, além de uma seção de depoimentos reais de clientes, transmitindo credibilidade e confiança. O site é otimizado para que o cliente acompanhe facilmente informações sobre a empresa, horários de atendimento e formas de contato.",
    image: "/Mockup petdev.svg?height=300&width=400",
    category: "Landing Page / Institucional",
  },
  {
    id: 5,
    title: "Landing Page Fotografia",
    description:
      "O usuário pode conhecer o portfólio do fotógrafo em um site moderno e intuitivo, com destaque para imagens em alta qualidade. A página conta com botão de contato direto via WhatsApp, facilitando o agendamento de sessões e o esclarecimento de dúvidas. O design transmite profissionalismo e valoriza o trabalho apresentado, reforçando a confiança dos clientes.",
    image: "/Mockup Fotografia.svg?height=300&width=400",
    category: "Landing Page / Fotografia",
  },
];
