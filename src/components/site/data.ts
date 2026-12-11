import { Building2, Globe, LayoutTemplate } from "lucide-react";

export const WHATSAPP_NUMBER = "5544984270211";
export const WHATSAPP_CONTACT = `https://wa.me/${WHATSAPP_NUMBER}`;
export const WHATSAPP_MESSAGE = "Olá, NVA Tech! Gostaria de solicitar um orçamento.";
export const WHATSAPP_DISPLAY = "(44) 98427-0211";
export const INSTAGRAM_URL = "https://instagram.com/nva.tech";
export const waLink = (msg = WHATSAPP_MESSAGE) =>
  `${WHATSAPP_CONTACT}?text=${encodeURIComponent(msg)}`;

export const NAV = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre nós" },
  { id: "servicos", label: "Serviços" },
  { id: "contato", label: "Contato" },
];

export const SERVICES = [
  {
    id: "landing-pages",
    icon: LayoutTemplate,
    title: "Landing Pages",
    quoteLabel: "Landing page",
    intent: "Divulgar uma oferta",
    summary: "Uma página focada em transformar o interesse em contato.",
    description:
      "Desenvolvemos páginas estratégicas, modernas e responsivas, projetadas para apresentar produtos e serviços e gerar oportunidades comerciais.",
    features: [
      "Design profissional",
      "Estrutura estratégica",
      "Integração com WhatsApp",
      "Experiência mobile",
      "Foco em conversão",
    ],
  },
  {
    id: "sites-institucionais",
    icon: Building2,
    title: "Sites Institucionais",
    quoteLabel: "Site institucional",
    intent: "Apresentar minha empresa",
    summary: "Um site para mostrar quem você é e o que a sua empresa faz.",
    description:
      "Desenvolvemos sites profissionais para empresas que desejam fortalecer sua marca, apresentar seus serviços e conquistar credibilidade no ambiente digital.",
    features: [
      "Identidade visual personalizada",
      "Apresentação institucional",
      "Seção de serviços",
      "Integração com canais de contato",
      "Otimização para dispositivos móveis",
    ],
  },
  {
    id: "presenca-digital",
    icon: Globe,
    title: "Presença Digital",
    quoteLabel: "Presença digital",
    intent: "Organizar minha presença",
    summary: "Seus serviços e canais de contato reunidos em um só lugar.",
    description:
      "Ajudamos empresas a estruturarem sua apresentação digital com páginas profissionais e experiências que valorizam seus negócios.",
    features: [
      "Apresentação da empresa",
      "Organização de informações",
      "Experiência do usuário",
      "Comunicação estratégica",
    ],
  },
] as const;

export type QuoteService = (typeof SERVICES)[number]["quoteLabel"];

export type Project = {
  name: string;
  segment: string;
  description: string;
  image?: string;
  url?: string;
};

/**
 * Portfólio: adicione aqui somente projetos reais e autorizados.
 * Deixe `url` vazio enquanto o projeto não puder ser divulgado.
 */
export const PROJECTS: Project[] = [
  {
    name: "Academia Milenium",
    segment: "Academia · Saúde e bem-estar",
    description: "Projeto digital em preparação para divulgação. Em breve disponível para visualização.",
  },
];
