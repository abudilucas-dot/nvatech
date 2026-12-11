import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/site/HomePage";

const SITE_URL = "https://nvatech.vercel.app/";
const SHARE_IMAGE = `${SITE_URL}nvatech-social.jpg`;
const TITLE = "NVA Tech | Criação de Sites e Landing Pages Profissionais";
const DESC =
  "A NVA Tech desenvolve sites institucionais e landing pages profissionais para empresas de todo o Brasil. Transforme sua presença digital.";

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: SITE_URL }],
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "NVA Tech" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: SHARE_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "NVA Tech, criação de sites e landing pages" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
