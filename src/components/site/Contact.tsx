import { useState, type FormEvent } from "react";
import { MessageCircle, MapPin, Send } from "lucide-react";
import { Reveal } from "./Reveal";
import { WHATSAPP_DISPLAY, waLink } from "./data";

const SERVICES = ["Landing page", "Site institucional", "Presença digital", "Outro"];
type Fields = { nome: string; empresa: string; whatsapp: string; servico: string; descricao: string };
const empty: Fields = { nome: "", empresa: "", whatsapp: "", servico: "", descricao: "" };

export function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.nome.trim().length < 2) e.nome = "Informe seu nome.";
  if (f.whatsapp.replace(/\D/g, "").length < 10) e.whatsapp = "Informe um WhatsApp válido com DDD.";
  if (!f.servico) e.servico = "Selecione um serviço.";
  if (f.descricao.trim().length < 10) e.descricao = "Descreva seu projeto em poucas palavras.";
  return e;
}

const input = "w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-hidden focus:ring-2 focus:ring-primary/30";

export function Contact() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const set = (k: keyof Fields) => (ev: { target: { value: string } }) => setF({ ...f, [k]: ev.target.value });

  function submit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) return;
    const msg = `Olá, NVA Tech! Gostaria de solicitar um orçamento.\n\n*Nome:* ${f.nome}\n*Empresa:* ${f.empresa || "-"}\n*WhatsApp:* ${f.whatsapp}\n*Serviço:* ${f.servico}\n*Projeto:* ${f.descricao}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  }

  const err = (k: keyof Fields) => errors[k] && <p className="mt-1.5 text-sm text-destructive">{errors[k]}</p>;

  return (
    <section id="contato" className="border-t border-border py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contato</p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">Vamos conversar sobre seu projeto?</h2>
          <p className="mt-5 text-muted-foreground">Preencha o formulário e continue a conversa direto no nosso WhatsApp.</p>
          <div className="mt-10 space-y-4">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5 transition hover:border-primary/40">
              <MessageCircle className="h-6 w-6 shrink-0 text-primary" /><span><span className="block text-sm text-muted-foreground">WhatsApp</span><span className="font-semibold">{WHATSAPP_DISPLAY}</span></span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5">
              <MapPin className="h-6 w-6 shrink-0 text-primary" /><span><span className="block text-sm text-muted-foreground">Área de atendimento</span><span className="font-semibold">Brasil inteiro</span></span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <form onSubmit={submit} noValidate className="grid gap-5 rounded-3xl border border-border bg-card/60 p-6 sm:grid-cols-2 md:p-10">
            <div><label htmlFor="nome" className="mb-2 block text-sm font-medium">Nome *</label><input id="nome" className={input} value={f.nome} onChange={set("nome")} autoComplete="name" aria-invalid={!!errors.nome} />{err("nome")}</div>
            <div><label htmlFor="empresa" className="mb-2 block text-sm font-medium">Nome da empresa</label><input id="empresa" className={input} value={f.empresa} onChange={set("empresa")} autoComplete="organization" /></div>
            <div><label htmlFor="whatsapp" className="mb-2 block text-sm font-medium">WhatsApp *</label><input id="whatsapp" type="tel" inputMode="tel" placeholder="(00) 00000-0000" className={input} value={f.whatsapp} onChange={set("whatsapp")} aria-invalid={!!errors.whatsapp} />{err("whatsapp")}</div>
            <div><label htmlFor="servico" className="mb-2 block text-sm font-medium">Serviço desejado *</label>
              <select id="servico" className={input} value={f.servico} onChange={set("servico")} aria-invalid={!!errors.servico}>
                <option value="">Selecione</option>{SERVICES.map((s) => <option key={s}>{s}</option>)}
              </select>{err("servico")}</div>
            <div className="sm:col-span-2"><label htmlFor="descricao" className="mb-2 block text-sm font-medium">Descrição do projeto *</label><textarea id="descricao" rows={5} className={input} value={f.descricao} onChange={set("descricao")} aria-invalid={!!errors.descricao} />{err("descricao")}</div>
            <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-[0_0_32px_var(--glow)] transition hover:brightness-110 sm:col-span-2">Enviar solicitação <Send className="h-4 w-4" /></button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
