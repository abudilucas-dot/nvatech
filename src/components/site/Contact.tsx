import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, MapPin, Send } from "lucide-react";
import { Reveal } from "./Reveal";
import { SERVICES, WHATSAPP_CONTACT, WHATSAPP_DISPLAY, WHATSAPP_MESSAGE, waLink } from "./data";

const serviceOptions = [...SERVICES.map(({ quoteLabel }) => quoteLabel), "Outro"];
type Fields = {
  nome: string;
  empresa: string;
  whatsapp: string;
  servico: string;
  descricao: string;
};
const empty: Omit<Fields, "servico"> = { nome: "", empresa: "", whatsapp: "", descricao: "" };

export function validate(f: Fields) {
  const e: Partial<Record<keyof Fields, string>> = {};
  if (f.nome.trim().length < 2) e.nome = "Informe seu nome.";
  const phone = f.whatsapp.replace(/[\s().-]/g, "");
  if (!/^(?:\+?55)?[1-9][1-9]\d{8,9}$/.test(phone)) {
    e.whatsapp = "Informe um WhatsApp válido com DDD.";
  }
  if (!f.servico) e.servico = "Selecione um serviço.";
  if (f.descricao.trim().length < 10) e.descricao = "Descreva seu projeto em poucas palavras.";
  return e;
}

const input =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-hidden focus:ring-2 focus:ring-primary/30";

export function Contact({
  service,
  onServiceChange,
}: {
  service: string;
  onServiceChange: (value: string) => void;
}) {
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const set = (key: keyof typeof empty) => (event: { target: { value: string } }) => {
    const value = event.target.value;
    setF((current) => ({ ...current, [key]: value }));
  };

  useEffect(() => {
    if (Object.keys(errors).length) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [errors]);

  const message = [
    WHATSAPP_MESSAGE,
    "",
    `*Nome:* ${f.nome.trim()}`,
    `*Empresa:* ${f.empresa.trim() || "-"}`,
    `*WhatsApp:* ${f.whatsapp.trim()}`,
    `*Serviço:* ${service}`,
    `*Projeto:* ${f.descricao.trim()}`,
  ].join("\n");

  function submit(event: FormEvent<HTMLFormElement>) {
    const validation = validate({ ...f, servico: service });
    setErrors(validation);
    if (Object.keys(validation).length) event.preventDefault();
  }

  const describedBy = (field: keyof Fields) => (errors[field] ? `${field}-error` : undefined);
  const err = (field: keyof Fields) =>
    errors[field] && (
      <p id={describedBy(field)} className="mt-1.5 text-sm text-destructive">
        {errors[field]}
      </p>
    );

  return (
    <section
      id="contato"
      tabIndex={-1}
      data-scroll-scene="contact"
      className="border-t border-border py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Contato
          </p>
          <h2 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
            Vamos conversar sobre seu projeto?
          </h2>
          <p className="mt-5 text-muted-foreground">
            Preencha o formulário e continue a conversa direto no nosso WhatsApp.
          </p>
          <div className="mt-10 space-y-4">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5 transition hover:border-primary/40"
            >
              <MessageCircle className="h-6 w-6 shrink-0 text-brand" />
              <span>
                <span className="block text-sm text-muted-foreground">WhatsApp</span>
                <span className="font-semibold">{WHATSAPP_DISPLAY}</span>
              </span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-5">
              <MapPin className="h-6 w-6 shrink-0 text-brand" />
              <span>
                <span className="block text-sm text-muted-foreground">Área de atendimento</span>
                <span className="font-semibold">Brasil inteiro</span>
              </span>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <form
            ref={formRef}
            onSubmit={submit}
            action={WHATSAPP_CONTACT}
            method="get"
            target="_blank"
            rel="noopener noreferrer"
            noValidate
            className="journey-form relative grid gap-5 rounded-3xl border border-border bg-card/60 p-6 sm:grid-cols-2 md:p-10"
          >
            <input type="hidden" name="text" value={message} />
            <p role="status" className="sr-only">
              {Object.keys(errors).length > 0 && "Revise os campos indicados no formulário."}
            </p>
            <div>
              <label htmlFor="nome" className="mb-2 block text-sm font-medium">
                Nome *
              </label>
              <input
                id="nome"
                autoComplete="name"
                maxLength={100}
                className={input}
                value={f.nome}
                onChange={set("nome")}
                required
                aria-invalid={!!errors.nome}
                aria-describedby={describedBy("nome")}
              />
              {err("nome")}
            </div>
            <div>
              <label htmlFor="empresa" className="mb-2 block text-sm font-medium">
                Nome da empresa
              </label>
              <input
                id="empresa"
                className={input}
                value={f.empresa}
                onChange={set("empresa")}
                autoComplete="organization"
                maxLength={120}
              />
            </div>
            <div>
              <label htmlFor="whatsapp" className="mb-2 block text-sm font-medium">
                WhatsApp *
              </label>
              <input
                id="whatsapp"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                maxLength={24}
                placeholder="(00) 00000-0000"
                className={input}
                value={f.whatsapp}
                onChange={set("whatsapp")}
                required
                aria-invalid={!!errors.whatsapp}
                aria-describedby={describedBy("whatsapp")}
              />
              {err("whatsapp")}
            </div>
            <div>
              <label htmlFor="servico" className="mb-2 block text-sm font-medium">
                Serviço desejado *
              </label>
              <select
                id="servico"
                className={input}
                value={service}
                onChange={(event) => onServiceChange(event.target.value)}
                required
                aria-invalid={!!errors.servico}
                aria-describedby={describedBy("servico")}
              >
                <option value="">Selecione</option>
                {serviceOptions.map((service) => (
                  <option key={service}>{service}</option>
                ))}
              </select>
              {err("servico")}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="descricao" className="mb-2 block text-sm font-medium">
                Descrição do projeto *
              </label>
              <textarea
                id="descricao"
                rows={5}
                maxLength={600}
                className={input}
                value={f.descricao}
                onChange={set("descricao")}
                required
                aria-invalid={!!errors.descricao}
                aria-describedby={describedBy("descricao")}
              />
              {err("descricao")}
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-[0_0_32px_var(--glow)] transition hover:brightness-110 sm:col-span-2"
            >
              Continuar no WhatsApp <Send aria-hidden="true" className="h-4 w-4" />
            </button>
            <p className="text-center text-xs text-muted-foreground sm:col-span-2">
              Revise a mensagem no WhatsApp antes de enviar.
            </p>
          </form>
          <noscript>
            <style>{".journey-form { display: none }"}</style>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
            >
              Pedir orçamento pelo WhatsApp
            </a>
          </noscript>
        </Reveal>
      </div>
    </section>
  );
}
