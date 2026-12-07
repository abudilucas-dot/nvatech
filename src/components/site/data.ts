export const WHATSAPP_NUMBER = "5544984270211";
export const WHATSAPP_DISPLAY = "(44) 98427-0211";
export const INSTAGRAM_URL = "https://instagram.com/nva.tech";
export const waLink = (msg = "Olá, NVA Tech! Gostaria de solicitar um orçamento.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const NAV = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre nós" },
  { id: "servicos", label: "Serviços" },
  { id: "contato", label: "Contato" },
];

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
