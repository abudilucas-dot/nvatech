import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero, About, Services, Process, Differentials, CTA } from "@/components/site/Sections";
import { Contact } from "@/components/site/Contact";
import { Footer, FloatingWhatsApp } from "@/components/site/Footer";

const TITLE = "NVA Tech | Criação de Sites e Landing Pages Profissionais";
const DESC = "A NVA Tech desenvolve sites institucionais e landing pages profissionais para empresas de todo o Brasil. Transforme sua presença digital.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero /><About /><Services /><Process /> <Differentials /><CTA /><Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
