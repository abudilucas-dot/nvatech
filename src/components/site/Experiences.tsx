import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowDown, ArrowUpRight, ChevronsLeftRight, Layers3, RotateCcw } from "lucide-react";
import { SERVICES, type QuoteService } from "./data";
import { pointerPositionHandlers } from "./pointer-position";
import "./experiences.css";
import "./comparison-motion.css";

export function ProjectComparison() {
  const [comparison, setComparison] = useState(76);
  const [take, setTake] = useState(0);
  const [manual, setManual] = useState(false);
  const [started, setStarted] = useState(false);
  const scene = useRef<HTMLDivElement>(null);
  const drag = useRef<{ pointerId: number; startX: number }>(null);
  const slider = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!scene.current) return;
    if (!("IntersectionObserver" in window)) {
      setStarted(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setStarted(true);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(scene.current);
    return () => observer.disconnect();
  }, []);

  function updateSplit(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    setComparison(Math.round(Math.max(0, Math.min(100, ((event.clientX - left) / width) * 100))));
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    setManual(true);
    drag.current = { pointerId: event.pointerId, startX: event.clientX };
    event.currentTarget.setPointerCapture(event.pointerId);
    if (event.pointerType === "mouse") {
      slider.current?.focus({ preventScroll: true });
      updateSplit(event);
    }
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;
    if (event.pointerType === "mouse" || Math.abs(event.clientX - drag.current.startX) >= 8) {
      updateSplit(event);
    }
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId !== event.pointerId) return;
    updateSplit(event);
    drag.current = null;
  }

  return (
    <section className="project-comparison" aria-labelledby="comparison-title">
      <div className="comparison-heading">
        <h2 id="comparison-title" className="font-display font-semibold">
          Do rascunho ao site
        </h2>
        <button
          type="button"
          className="comparison-replay"
          onClick={() => {
            setComparison(76);
            setManual(false);
            setStarted(true);
            setTake((current) => current + 1);
          }}
        >
          <RotateCcw size={14} aria-hidden="true" /> Rever animação
        </button>
      </div>
      <div
        ref={scene}
        className="comparison-scene"
        data-started={started}
        {...pointerPositionHandlers}
      >
        <div key={take} className="comparison-scene__assembly" data-manual={manual}>
          <div className="comparison-scene__orbits" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="comparison-scene__desktop">
            <div className="comparison-browser-bar" aria-hidden="true">
              <span>
                <i />
                <i />
                <i />
              </span>
              <span>nvatech.vercel.app</span>
            </div>
            <div
              className="project-comparison__stage"
              style={{ "--comparison": `${comparison}%` } as CSSProperties}
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
              onPointerUp={finishDrag}
              onLostPointerCapture={() => {
                drag.current = null;
              }}
            >
              <div className="comparison-preview comparison-preview--draft" aria-hidden="true">
                <div className="comparison-preview__nav">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="comparison-preview__copy">
                  <i />
                  <i />
                  <i />
                </div>
                <div className="comparison-preview__art" />
                <div className="comparison-preview__cards">
                  <i />
                  <i />
                  <i />
                </div>
              </div>
              <div className="comparison-preview comparison-preview--finished" aria-hidden="true">
                <div className="comparison-brand__nav">
                  <img src="/nva-tech-logo.webp" alt="" width={440} height={152} />
                  <span>Início &nbsp; Serviços</span>
                </div>
                <div className="comparison-brand__copy">
                  <strong>Sua empresa, conectada ao futuro.</strong>
                  <span>
                    Solicitar um projeto <ArrowUpRight />
                  </span>
                </div>
                <div className="comparison-brand__mark">
                  <img src="/favicon.png" alt="" width={48} height={48} />
                </div>
                <div className="comparison-brand__services">
                  {SERVICES.map(({ id, title }) => (
                    <span key={id}>{title}</span>
                  ))}
                </div>
              </div>
              <div className="project-comparison__divider" aria-hidden="true">
                <ChevronsLeftRight size={19} />
              </div>
              <input
                ref={slider}
                className="sr-only"
                type="range"
                min="0"
                max="100"
                value={comparison}
                aria-label="Comparar rascunho e site pronto"
                aria-valuetext={`${comparison}% de site pronto`}
                aria-describedby="comparison-help"
                onChange={(event) => {
                  setManual(true);
                  setComparison(event.currentTarget.valueAsNumber);
                }}
              />
            </div>
          </div>
          <div className="comparison-scene__phone" aria-hidden="true">
            <img src="/nva-tech-logo.webp" alt="" width={440} height={152} />
            <img src="/favicon.png" alt="" width={48} height={48} />
            <strong>Sua empresa, conectada ao futuro.</strong>
            <span>Solicitar um projeto</span>
          </div>
        </div>
      </div>
      <div className="project-comparison__labels" aria-hidden="true">
        <span>Site pronto</span>
        <span>Rascunho</span>
      </div>
      <p id="comparison-help" className="project-comparison__help">
        <span aria-hidden="true">Arraste a divisória para comparar.</span>
        <span className="sr-only">Use as setas para ajustar quanto do site pronto aparece.</span>
      </p>
    </section>
  );
}

const layers = ["Estrutura", "Conteúdo", "Design"];

export function ProjectLayers() {
  const [pinned, setPinned] = useState(false);
  const [preview, setPreview] = useState(false);
  const expanded = pinned || preview;

  return (
    <section className="project-layers" aria-labelledby="layers-title">
      <div className="project-layers__heading">
        <h3 id="layers-title" className="font-display text-xl font-semibold">
          Site em camadas
        </h3>
        <p className="text-sm text-muted-foreground">
          Veja como estrutura, conteúdo e design se juntam.
        </p>
      </div>
      <div
        className="project-layers__scene"
        data-scroll-item
        id="project-layer-preview"
        data-expanded={expanded}
        onPointerMove={(event) => {
          if (event.pointerType === "mouse") setPreview(true);
        }}
        onPointerLeave={() => setPreview(false)}
      >
        {layers.map((layer, index) => (
          <div
            key={layer}
            className="project-layers__plane"
            style={{ "--layer": index } as CSSProperties}
          >
            <div className="project-layers__drawing" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <span className="project-layers__legend" hidden={!expanded}>
              {layer}
            </span>
          </div>
        ))}
      </div>
      <button
        type="button"
        className="project-layers__toggle"
        aria-expanded={expanded}
        aria-controls="project-layer-preview"
        onClick={() => {
          setPinned(!expanded);
          setPreview(false);
        }}
      >
        <Layers3 size={17} aria-hidden="true" />
        {expanded ? "Juntar camadas" : "Separar camadas"}
      </button>
    </section>
  );
}

export function ServicePath({ onQuote }: { onQuote: (service: QuoteService) => void }) {
  const [selected, setSelected] = useState(0);
  const service = SERVICES[selected] ?? SERVICES[0];

  return (
    <section data-scroll-item className="service-path" aria-labelledby="service-path-title">
      <h3 id="service-path-title" className="font-display text-xl font-semibold">
        Qual é o seu objetivo?
      </h3>
      <div className="service-path__grid">
        <div className="service-path__choices" role="group" aria-label="Objetivo do projeto">
          {SERVICES.map(({ id, intent, icon: Icon }, index) => (
            <button
              key={id}
              type="button"
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <Icon size={17} aria-hidden="true" />
              {intent}
            </button>
          ))}
        </div>
        <div
          className="service-path__connection"
          style={{ "--selected": selected } as CSSProperties}
          aria-hidden="true"
        >
          <span key={service.id} />
        </div>
        <div className="service-path__result">
          <div className="service-path__art" data-layout={service.id} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="service-path__body">
            <div aria-live="polite" aria-atomic="true">
              <h4 className="font-display text-lg font-semibold">{service.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{service.summary}</p>
            </div>
            <div className="service-path__actions">
              <a href={`#${service.id}`}>
                Ver detalhes <ArrowDown size={16} aria-hidden="true" />
              </a>
              <a href="#contato" onClick={() => onQuote(service.quoteLabel)}>
                Orçar este serviço <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
