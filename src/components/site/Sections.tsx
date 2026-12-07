import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Cpu,
  HeartHandshake,
  MessagesSquare,
  MonitorSmartphone,
  Palette,
  Sparkles,
  Target,
} from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";
import { PROJECTS, SERVICES, waLink } from "./data";
import { pointerPositionHandlers } from "./pointer-position";

const magneticSurface =
  "magnetic-link-surface pointer-events-none inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-[0_0_32px_var(--glow)] transition group-hover:brightness-110 motion-reduce:transition-none";
const btnGhost = "inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/40 px-7 py-3.5 font-semibold transition hover:border-primary/60 hover:bg-card";
const card =
  "rounded-2xl border border-border bg-card/60 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_60px_-30px_var(--glow)] motion-reduce:hover:translate-y-0 motion-reduce:transition-none";

export function Hero() {
  return (
    <section
      id="inicio"
      tabIndex={-1}
      className="relative overflow-hidden pb-24 pt-36 md:pb-32 md:pt-44"
    >
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] max-w-[140vw] -translate-x-1/2 rounded-full bg-glow blur-[140px] opacity-60" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Sua empresa, conectada ao futuro.
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl xl:text-7xl">
            Sua empresa merece uma <span className="text-gradient">presença digital extraordinária.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Criamos sites e experiências digitais modernas que fortalecem marcas, conectam empresas aos seus clientes e transformam oportunidades em negócios.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink("Olá, NVA Tech! Quero solicitar um projeto.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex rounded-full"
              {...pointerPositionHandlers}
            >
              <span className={magneticSurface}>
                Solicitar um projeto <ArrowRight className="size-4" />
              </span>
            </a>
            <a href="#servicos" className={btnGhost}>Conhecer nossos serviços</a>
          </div>
        </div>
        <div className="hidden lg:block">
          <div className="floaty relative">
            <div className="rounded-2xl border border-border bg-surface/90 p-3 shadow-[0_40px_120px_-40px_var(--glow)]">
              <div className="mb-3 flex gap-1.5 px-2 pt-1"><span className="h-2.5 w-2.5 rounded-full bg-muted" /><span className="h-2.5 w-2.5 rounded-full bg-muted" /><span className="h-2.5 w-2.5 rounded-full bg-muted" /></div>
              <div className="space-y-4 rounded-xl border border-border bg-background p-6">
                <div className="h-3 w-24 rounded bg-primary/70" />
                <div className="h-6 w-4/5 rounded bg-foreground/80" />
                <div className="h-6 w-3/5 rounded bg-foreground/80" />
                <div className="h-3 w-full rounded bg-muted" /><div className="h-3 w-5/6 rounded bg-muted" />
                <div className="flex gap-3 pt-2"><div className="h-9 w-32 rounded-full bg-primary" /><div className="h-9 w-28 rounded-full border border-border" /></div>
                <div className="grid grid-cols-3 gap-3 pt-4">{[0,1,2].map(i=><div key={i} className="h-20 rounded-lg border border-border bg-card" />)}</div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-8 flex items-center gap-3 rounded-xl border border-border bg-card/90 px-4 py-3 backdrop-blur">
              <MonitorSmartphone className="h-5 w-5 text-primary" /><span className="text-sm">100% responsivo</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const pillars = [
  { icon: Cpu, t: "Tecnologia", d: "Soluções modernas e funcionais." },
  { icon: Target, t: "Estratégia", d: "Projetos desenvolvidos com objetivos claros." },
  { icon: HeartHandshake, t: "Compromisso", d: "Dedicação em cada etapa do projeto." },
];
export function About() {
  return (
    <section id="sobre" className="border-t border-border bg-surface/40 py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Sobre a NVA Tech</p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">Mais do que criar sites, construímos oportunidades digitais.</h2>
        </Reveal>
        <Reveal delay={100} className="space-y-5 text-muted-foreground">
          <p>A NVA Tech nasceu com o propósito de ajudar empresas e empreendedores a fortalecerem sua presença digital.</p>
          <p>Unimos tecnologia, criatividade e estratégia para desenvolver soluções digitais modernas, funcionais e alinhadas aos objetivos de cada negócio.</p>
          <p>Nosso compromisso é transformar ideias em experiências digitais que transmitam profissionalismo, valorizem marcas e aproximem empresas de seus clientes.</p>
        </Reveal>
      </div>
      <div className="mx-auto mt-16 grid max-w-7xl gap-5 px-5 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.t} delay={i * 100} className={`${card} p-7`}>
            <p.icon className="mb-5 h-7 w-7 text-primary" strokeWidth={1.5} />
            <h3 className="font-display text-xl font-semibold">{p.t}</h3>
            <p className="mt-2 text-muted-foreground">{p.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section id="servicos" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Serviços" title="Soluções digitais para impulsionar seu negócio." />
        <div className="grid gap-6 lg:grid-cols-3">
          {SERVICES.map(({ id, icon: Icon, title, description, features }, i) => (
            <Reveal key={id} delay={i * 100} className="flex">
              <div id={id} className="service-card flex w-full" {...pointerPositionHandlers}>
                <div
                  className={`${card} service-card-surface relative flex w-full flex-col overflow-hidden p-8`}
                >
                  <div className="mb-6 flex size-12 items-center justify-center rounded-xl border border-primary/30 bg-accent">
                    <Icon className="size-6 text-primary" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-2xl font-semibold">{title}</h3>
                  <p className="mt-3 text-muted-foreground">{description}</p>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={waLink(`Olá, NVA Tech! Gostaria de um orçamento para: ${title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${btnGhost} mt-8 w-full`}
                  >
                    Solicitar orçamento
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  ["01", "Entendimento", "Conhecemos a empresa, seus objetivos e suas necessidades."],
  ["02", "Planejamento", "Definimos a estrutura, o conteúdo e a identidade visual do projeto."],
  ["03", "Desenvolvimento", "Transformamos o planejamento em uma experiência digital moderna e funcional."],
  ["04", "Entrega", "Realizamos os ajustes finais e preparamos o projeto para publicação."],
] as const;
export function Process() {
  return (
    <section className="border-y border-border bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Processo" title="Do planejamento à presença digital." />
        <div className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          <div className="absolute left-6 top-6 h-[calc(100%-3rem)] w-px bg-linear-to-b from-primary via-primary/40 to-transparent md:left-0 md:top-6 md:h-px md:w-full md:bg-linear-to-r" />
          {steps.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 120} className="relative pl-20 md:pl-0">
              <div className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-primary/50 bg-background font-display font-bold text-primary shadow-[0_0_24px_var(--glow)] md:relative">{n}</div>
              <h3 className="font-display text-xl font-semibold md:mt-6">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Portfólio" title="Projetos que representam nosso trabalho." sub="Conheça alguns projetos e experiências digitais desenvolvidos pela NVA Tech." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={i * 100} className={`${card} group overflow-hidden`}>
              <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-background">
                {p.image ? (
                  <img src={p.image} alt={`Site do projeto ${p.name}`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <div className="grid-bg flex h-full items-center justify-center"><span className="font-display text-2xl font-bold text-muted-foreground">{p.name}</span></div>
                )}
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">{p.segment}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">Visualizar projeto <ArrowUpRight className="h-4 w-4" /></a>
                ) : (
                  <span className="mt-5 inline-flex text-sm text-muted-foreground">Em breve</span>
                )}
              </div>
            </Reveal>
          ))}
          <Reveal className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-10 text-center">
            <Sparkles className="mb-4 h-7 w-7 text-primary" strokeWidth={1.5} />
            <h3 className="font-display text-xl font-semibold">Seu projeto pode ser o próximo</h3>
            <p className="mt-2 text-sm text-muted-foreground">Novos trabalhos serão adicionados em breve.</p>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">Fale com a gente <ArrowRight className="h-4 w-4" /></a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const diffs = [
  { icon: Palette, t: "Design profissional", d: "Interfaces modernas e alinhadas à identidade de cada empresa." },
  { icon: Compass, t: "Desenvolvimento estratégico", d: "Projetos pensados para os objetivos do negócio." },
  { icon: MonitorSmartphone, t: "Experiência responsiva", d: "Sites preparados para computadores, tablets e smartphones." },
  { icon: MessagesSquare, t: "Atendimento próximo", d: "Acompanhamento e comunicação durante o desenvolvimento." },
];
export function Differentials() {
  return (
    <section className="border-t border-border bg-surface/40 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow="Diferenciais" title="Por que escolher a NVA Tech?" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {diffs.map((x, i) => (
            <Reveal key={x.t} delay={i * 80} className={`${card} p-7`}>
              <x.icon className="mb-5 h-7 w-7 text-primary" strokeWidth={1.5} />
              <h3 className="font-display text-lg font-semibold">{x.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{x.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="px-5 py-24 md:py-32">
      <Reveal className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-primary/30 bg-surface px-6 py-16 text-center md:px-16 md:py-24">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[700px] max-w-[160%] -translate-x-1/2 rounded-full bg-glow blur-[100px]" />
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative">
          <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">Seu próximo projeto digital começa aqui.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">Vamos transformar sua ideia em uma presença digital profissional. Entre em contato com a NVA Tech e descubra como podemos ajudar sua empresa.</p>
          <a
            href={waLink("Olá, NVA Tech! Quero criar meu site.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex rounded-full"
            {...pointerPositionHandlers}
          >
            <span className={magneticSurface}>
              Quero criar meu site <ArrowRight className="size-4" />
            </span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
