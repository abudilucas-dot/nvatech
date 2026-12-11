import { useEffect, useRef, useState } from "react";
import { Contact } from "./Contact";
import { FloatingActions, Footer } from "./Footer";
import { Header } from "./Header";
import { About, CTA, Differentials, Hero, Process, Services } from "./Sections";
import "./scroll-motion.css";

const clamp = (value: number) => Math.max(0, Math.min(1, value));
const ease = (value: number) => value * value * (3 - 2 * value);

export function HomePage() {
  const [quoteService, setQuoteService] = useState("");
  const journeyRef = useRef<HTMLDivElement>(null);
  const relayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const journey = journeyRef.current;
    const relay = relayRef.current;
    if (!journey || !relay) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes = Array.from(journey.querySelectorAll<HTMLElement>("[data-scroll-scene]"));
    const items = Array.from(journey.querySelectorAll<HTMLElement>("[data-scroll-item], .reveal"));
    let frame = 0;
    let needsLayout = true;
    let origin = 0;
    let height = 0;
    let width = 0;
    let relayVisible = false;
    let stops: number[] = [];
    let targets: {
      element: HTMLElement;
      top: number;
      height: number;
      scene: boolean;
      last: string;
    }[] = [];

    // offsetTop keeps the measurements independent of the entrance transforms.
    const pageTop = (element: HTMLElement) => {
      let top = 0;
      for (
        let node: HTMLElement | null = element;
        node;
        node = node.offsetParent as HTMLElement | null
      ) {
        top += node.offsetTop;
      }
      return top;
    };

    function update() {
      frame = 0;
      if (!journey || !relay) return;
      if (preference.matches && !document.documentElement.hasAttribute("data-site-motion")) {
        journey.removeAttribute("data-scroll-motion");
        needsLayout = true;
        return;
      }

      const viewport = window.innerHeight;
      const scroll = window.scrollY;
      if (needsLayout) {
        origin = pageTop(journey);
        height = journey.offsetHeight;
        width = journey.clientWidth;
        targets = [...scenes, ...items].map((element, index) => ({
          element,
          top: pageTop(element),
          height: element.offsetHeight,
          scene: index < scenes.length,
          last: "",
        }));
        stops = scenes.map((element) => pageTop(element) - origin);
        needsLayout = false;
      }

      const maxScroll = Math.max(0, height + origin - viewport);
      for (const target of targets) {
        const relative = target.top - scroll;
        const entryStart = viewport * 0.99;
        const available = entryStart - target.top + maxScroll;
        const entryRange = Math.max(1, Math.min(viewport * 0.52, available));
        const value = target.scene
          ? clamp((viewport - relative) / (target.height + viewport))
          : ease(clamp((entryStart - relative) / entryRange));
        const next = value.toFixed(4);
        if (next === target.last) continue;
        target.element.style.setProperty(target.scene ? "--scene" : "--enter", next);
        target.last = next;
      }

      const y = Math.min(height - 16, scroll - origin + viewport * 0.72);
      let handoff = -1;
      for (let index = 1; index < stops.length; index++) {
        const stop = stops[index];
        if (stop !== undefined && Math.abs(y - stop) < 76) handoff = index;
      }

      const stop = stops[handoff];
      if (stop !== undefined) {
        const travel = clamp((y - stop + 76) / 152);
        const direction = handoff % 2 ? 1 : -1;
        const across = 0.5 + (ease(travel) - 0.5) * direction * (width >= 880 ? 0.73 : 0.53);
        const intensity = Math.sin(Math.PI * travel);
        relay.style.setProperty("--relay-x", `${width * across}px`);
        relay.style.setProperty("--relay-y", `${stop + (travel - 0.5) * 89}px`);
        relay.style.setProperty("--relay-turn", `${direction * (travel - 0.5) * 117}deg`);
        relay.style.setProperty("--relay-light", intensity.toFixed(3));
        relayVisible = true;
      } else if (relayVisible) {
        relay.style.setProperty("--relay-light", "0");
        relayVisible = false;
      }
      if (!journey.hasAttribute("data-scroll-motion"))
        journey.setAttribute("data-scroll-motion", "");
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function invalidate() {
      needsLayout = true;
      schedule();
    }

    const resize = new ResizeObserver(invalidate);
    resize.observe(journey);
    for (const scene of scenes) resize.observe(scene);
    const override = new MutationObserver(schedule);
    override.observe(document.documentElement, { attributeFilter: ["data-site-motion"] });
    preference.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", invalidate);
    document.fonts.ready.then(() => {
      if (journey.isConnected) invalidate();
    });
    schedule();

    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      override.disconnect();
      preference.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", invalidate);
      journey.removeAttribute("data-scroll-motion");
    };
  }, []);

  return (
    <>
      <a className="site-skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <div className="site-journey" ref={journeyRef}>
        <main id="conteudo" tabIndex={-1}>
          <Hero />
          <About />
          <Services onQuote={setQuoteService} />
          <Process />
          <Differentials />
          <CTA />
          <Contact service={quoteService} onServiceChange={setQuoteService} />
        </main>
        <Footer />
        <div ref={relayRef} className="journey-relay" aria-hidden="true">
          <div className="journey-relay__orbit" />
          <div className="journey-relay__browser">
            <div className="brand-assembly__bar">
              <i />
              <i />
              <i />
            </div>
            <div className="brand-assembly__screen">
              <img src="/nva-tech-logo.webp" alt="" width={440} height={152} />
              <div className="brand-assembly__skeleton">
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
