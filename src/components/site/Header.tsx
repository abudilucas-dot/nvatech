import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useScrollThreshold } from "@/hooks/use-scroll-threshold";
import { Logo } from "./Logo";
import { NAV, SERVICES, waLink } from "./data";

const navLink = "text-sm text-muted-foreground transition-colors hover:text-foreground";

function ServicesMenu({ container }: { container: HTMLElement | null }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger
        className={`group flex items-center gap-1.5 data-[state=open]:text-foreground ${navLink}`}
      >
        Serviços
        <ChevronDown
          aria-hidden="true"
          className="size-3.5 transition-transform group-data-[state=open]:rotate-180 motion-reduce:transition-none"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        portalContainer={container}
        align="start"
        sideOffset={12}
        className="min-w-52 rounded-xl border-border bg-surface p-1.5 motion-reduce:animate-none"
      >
        <DropdownMenuItem asChild>
          <a href="#servicos">Todos os serviços</a>
        </DropdownMenuItem>
        {SERVICES.map(({ id, title }) => (
          <DropdownMenuItem asChild key={id}>
            <a href={`#${id}`}>{title}</a>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function AnimationControl() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.setAttribute("data-site-motion", "");
    return () => document.documentElement.removeAttribute("data-site-motion");
  }, [enabled]);

  return (
    <button
      type="button"
      className="site-motion-toggle items-center whitespace-nowrap rounded-full border border-border px-2 py-2 text-xs text-foreground hover:border-brand/60 sm:px-3 sm:text-sm"
      onClick={() => setEnabled((current) => !current)}
    >
      {enabled ? "Desativar animações" : "Ativar animações"}
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [desktopNav, setDesktopNav] = useState<HTMLElement | null>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const scrolled = useScrollThreshold(24);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 flex max-h-screen flex-col border-b transition-[background-color,border-color,backdrop-filter] supports-[height:100dvh]:max-h-dvh motion-reduce:transition-none ${
        scrolled || open
          ? "border-border bg-background/75 backdrop-blur-xl"
          : "border-transparent bg-background/30 backdrop-blur-md"
      }`}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          menuToggle.current?.focus();
        }
      }}
    >
      <div
        className={`mx-auto flex w-full max-w-7xl shrink-0 items-center justify-between px-5 transition-[height] duration-300 motion-reduce:transition-none ${
          scrolled ? "h-[3.375rem]" : "h-16"
        }`}
      >
        <a href="#inicio" aria-label="NVA Tech — início">
          <Logo />
        </a>
        <nav
          ref={setDesktopNav}
          className="hidden items-center gap-8 lg:flex"
          aria-label="Principal"
        >
          {NAV.map(({ id, label }) =>
            id === "servicos" ? (
              <ServicesMenu key={id} container={desktopNav} />
            ) : (
              <a key={id} href={`#${id}`} className={navLink}>
                {label}
              </a>
            ),
          )}
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <AnimationControl />
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_0_24px_var(--glow)] transition hover:brightness-110 lg:inline-flex"
          >
            Solicitar orçamento
          </a>
          <button
            ref={menuToggle}
            type="button"
            className="grid size-11 place-items-center rounded-md lg:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        hidden={!open}
        className="min-h-0 overflow-y-auto overscroll-contain border-t border-border bg-background px-5 pt-2 pb-6 lg:hidden"
        aria-label="Menu mobile"
      >
        {NAV.map((n) => (
          <a
            key={n.id}
            href={`#${n.id}`}
            onClick={() => setOpen(false)}
            className="block border-b border-border py-4 text-base"
          >
            {n.label}
          </a>
        ))}
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 flex justify-center rounded-full bg-primary py-3 font-semibold text-primary-foreground"
        >
          Solicitar orçamento
        </a>
      </nav>
    </header>
  );
}
