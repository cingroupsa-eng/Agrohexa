"use client";

import { AnimatePresence, m as motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { galeria, site, ui } from "@/content/site";
import type { FotoGaleria } from "@/lib/catalog.server";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { afterIdle } from "@/lib/idle";
import { useLenis } from "@/components/layout/SmoothScroll";
import Media from "@/components/ui/Media";
import ServiceArt from "@/components/illustrations/ServiceArt";
import MachineArt from "@/components/illustrations/MachineArt";
import { InstagramIcon } from "@/components/ui/SocialIcons";

// Ilustraciones de respaldo mientras no estén las fotos de Instagram.
const FALLBACKS = [
  <ServiceArt key="a" slug="granos" />,
  <MachineArt key="b" categoria="cosecha" />,
  <ServiceArt key="c" slug="silvicultura" />,
  <ServiceArt key="d" slug="ganaderia" />,
  <MachineArt key="e" categoria="siembra" />,
  <ServiceArt key="f" slug="alquiler-de-maquinaria" />,
  <MachineArt key="g" categoria="pulverizacion" />,
  <ServiceArt key="h" slug="granos" />,
  <ServiceArt key="i" slug="silvicultura" />,
];
// Proporciones alternadas para un ritmo de mosaico.
const RATIOS = ["aspect-[4/5]", "aspect-square", "aspect-[3/4]"];

export default function Galeria({ fotos }: { fotos: FotoGaleria[] }) {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  // Repartimos en 3 columnas (2 en celular por CSS: la 3ª se suma a las otras).
  const columns: { foto: FotoGaleria; i: number }[][] = [[], [], []];
  fotos.forEach((foto, i) => columns[i % 3].push({ foto, i }));

  useGSAP(
    () => {
      // Se prepara cuando el navegador está libre (ver lib/idle.ts).
      const mm = gsap.matchMedia(root.current!);
      const cancelIdle = afterIdle(() => {
        // Parallax: cada columna se desplaza a una velocidad distinta.
        mm.add(MQ.motion, () => {
          const speeds = [-12, 10, -22];
          gsap.utils.toArray<HTMLElement>("[data-gal-col]", root.current).forEach((col, i) => {
            gsap.fromTo(
              col,
              { yPercent: -speeds[i] / 2 },
              {
                yPercent: speeds[i] / 2,
                ease: "none",
                scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
              },
            );
          });
          // Revelado con máscara de cada foto al entrar.
          gsap.utils.toArray<HTMLElement>("[data-gal-item]", root.current).forEach((item) => {
            gsap.fromTo(
              item,
              { clipPath: "inset(100% 0% 0% 0% round 18px)" },
              {
                clipPath: "inset(0% 0% 0% 0% round 18px)",
                duration: 1.2,
                ease: "expo.out",
                scrollTrigger: { trigger: item, start: "top 92%", once: true },
              },
            );
          });
        });
      });
      return () => {
        cancelIdle();
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="galeria"
      aria-labelledby="galeria-title"
      className="section-y overflow-hidden bg-arena text-verde-noche"
    >
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-6 lg:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-3 text-verde-campo">
              <span className="h-2 w-2 rotate-45 bg-verde-hexa" aria-hidden="true" />
              {galeria.eyebrow}
            </p>
            <h2 id="galeria-title" className="display max-w-[12ch] text-[clamp(2.6rem,7vw,6.5rem)]">
              {galeria.title}
            </h2>
          </div>
          <a
            href={galeria.cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn self-start border border-verde-noche/30 hover:border-verde-noche hover:bg-verde-noche hover:text-crema lg:self-auto"
          >
            <InstagramIcon className="h-4 w-4" />
            {galeria.cta.label} {site.instagram.handle}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {columns.map((col, c) => (
            <ul key={c} data-gal-col className={`flex flex-col gap-3 sm:gap-5 lg:gap-6 ${c === 2 ? "col-span-2 grid grid-cols-2 lg:col-span-1 lg:flex" : ""}`}>
              {col.map(({ foto, i }) => (
                <li key={foto.src} data-gal-item>
                  <button
                    type="button"
                    data-cursor={ui.ver}
                    onClick={() => setOpen(i)}
                    aria-label={`${ui.ver}: ${foto.alt}`}
                    className={`group relative block w-full overflow-hidden rounded-[18px] ${RATIOS[(i + c) % RATIOS.length]}`}
                  >
                    <div className="absolute inset-0 transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.05]">
                      <Media
                        src={foto.src}
                        alt={foto.alt}
                        available={foto.available}
                        fallback={FALLBACKS[i % FALLBACKS.length]}
                        sizes="(min-width: 1024px) 33vw, 50vw"
                      />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && <Lightbox fotos={fotos} index={open} onChange={setOpen} />}
      </AnimatePresence>
    </section>
  );
}

function Lightbox({
  fotos,
  index,
  onChange,
}: {
  fotos: FotoGaleria[];
  index: number;
  onChange: (i: number | null) => void;
}) {
  const lenis = useLenis();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => onChange(null), [onChange]);
  const go = useCallback((d: number) => onChange((index + d + fotos.length) % fotos.length), [index, fotos.length, onChange]);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    return () => {
      document.documentElement.style.overflow = "";
      lenis?.start();
      prev?.focus({ preventScroll: true });
    };
  }, [lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, go]);

  const foto = fotos[index];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={foto.alt}
      className="fixed inset-0 z-[60] flex flex-col bg-verde-noche/95 text-crema backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="container-x flex h-[var(--header-h)] items-center justify-between">
        <span className="text-sm tabular-nums text-crema/80">
          {index + 1} / {fotos.length}
        </span>
        <button
          ref={closeBtn}
          type="button"
          onClick={close}
          aria-label={ui.cerrar}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--linea-oscura)] hover:bg-crema hover:text-verde-noche"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="container-x relative flex flex-1 items-center justify-center pb-6" onClick={(e) => e.target === e.currentTarget && close()}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.figure
            key={index}
            className="relative aspect-[4/5] max-h-full w-full max-w-[min(100%,calc((100svh-var(--header-h)-8rem)*0.8))] overflow-hidden rounded-[18px]"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <Media src={foto.src} alt={foto.alt} available={foto.available} fallback={FALLBACKS[index % FALLBACKS.length]} sizes="90vw" />
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="container-x flex items-center justify-between gap-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <p className="text-sm text-crema/85">{foto.alt}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--linea-oscura)] hover:bg-crema hover:text-verde-noche">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Foto siguiente" className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--linea-oscura)] hover:bg-crema hover:text-verde-noche">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
