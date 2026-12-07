import { Instagram, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { INSTAGRAM_URL, NAV, WHATSAPP_DISPLAY, waLink } from "./data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/60">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 text-sm text-muted-foreground">Desenvolvemos sites institucionais e landing pages profissionais para empresas de todo o Brasil.</p>
          <p className="mt-4 font-display text-sm font-semibold text-primary">Sua empresa, conectada ao futuro.</p>
        </div>
        <div><h3 className="mb-4 text-sm font-semibold">Navegação</h3><ul className="space-y-2.5 text-sm text-muted-foreground">{NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className="hover:text-foreground">{n.label}</a></li>)}</ul></div>
        <div><h3 className="mb-4 text-sm font-semibold">Serviços</h3><ul className="space-y-2.5 text-sm text-muted-foreground"><li>Landing pages</li><li>Sites institucionais</li><li>Presença digital</li></ul></div>
        <div><h3 className="mb-4 text-sm font-semibold">Contato</h3><ul className="space-y-3 text-sm text-muted-foreground">
          <li><a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-foreground"><MessageCircle className="h-4 w-4" />{WHATSAPP_DISPLAY}</a></li>
          <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-foreground"><Instagram className="h-4 w-4" />Instagram</a></li>
          <li>Atendimento em todo o Brasil</li></ul></div>
      </div>
      <p className="border-t border-border py-6 text-center text-xs text-muted-foreground">© 2026 NVA Tech. Todos os direitos reservados.</p>
    </footer>
  );
}

export function FloatingWhatsApp() {
  return (
    <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_32px_var(--glow)] transition hover:scale-105">
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
