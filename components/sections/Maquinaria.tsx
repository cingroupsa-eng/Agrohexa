"use client";

import { AnimatePresence, LayoutGroup, m as motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useCallback, useMemo, useRef, useState } from "react";
import { categoriasMaquina, maquinariaIntro, ui, waMessages, type CategoriaMaquina } from "@/content/site";
import type { MaquinaConFotos } from "@/lib/catalog.server";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { afterIdle } from "@/lib/idle";
import Media from "@/components/ui/Media";
import MachineArt from "@/components/illustrations/MachineArt";
import MachineDrawer from "@/components/ui/MachineDrawer";
import SpecList from "@/components/ui/SpecList";
import RevealText from "@/components/ui/RevealText";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

type Filtro = "todas" | CategoriaMaquina;
const EASE = [0.16, 1, 0.3, 1] as const;

export default function Maquinaria({ maquinas }: { maquinas: MaquinaConFotos[] }) {
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [abierta, setAbierta] = useState<MaquinaConFotos | null>(null);
  const reduce = useReducedMotion();
  const root = useRef<HTMLElement>(null);

  // Las tarjetas entran escalonadas la primera vez que aparecen.
  useGSAP(
    () => {
      // Se prepara cuando el navegador está libre (ver lib/idle.ts).
      const mm = gsap.matchMedia(root.current!);
      const cancelIdle = afterIdle(() => {
        mm.add(MQ.motion, () => {
          ScrollTrigger.batch("[data-machine-card]", {
            start: "top 90%",
            once: true,
            onEnter: (batch) =>
              gsap.fromTo(batch, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out", overwrite: true }),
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

  const visibles = useMemo(
    () => (filtro === "todas" ? maquinas : maquinas.filter((m) => m.categoria === filtro)),
    [filtro, maquinas],
  );

  const cerrar = useCallback(() => setAbierta(null), []);

  const cambiarFiltro = (f: Filtro) => {
    setFiltro(f);
    // La altura de la sección cambia: recalculamos los ScrollTrigger de abajo.
    window.setTimeout(() => ScrollTrigger.refresh(), 700);
  };

  return (
    <section ref={root} id="maquinaria" aria-labelledby="maquinaria-title" className="section-y bg-crema text-verde-noche">
      <div className="container-x">
        <div className="mb-10 grid gap-6 lg:mb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-6 flex items-center gap-3 text-verde-campo">
              <span className="h-2 w-2 rotate-45 bg-verde-hexa" aria-hidden="true" />
              {maquinariaIntro.eyebrow}
            </p>
            <RevealText id="maquinaria-title" className="display max-w-[14ch] text-[clamp(2.6rem,7vw,6.5rem)]">
              {maquinariaIntro.title}
            </RevealText>
          </div>
          <p className="text-lg text-verde-noche/85 lg:col-span-4">{maquinariaIntro.body}</p>
        </div>

        {/* Filtros */}
        <LayoutGroup>
          <div
            role="group"
            aria-label="Filtrar por tipo de máquina"
            className="-mx-[clamp(1.25rem,4vw,3.5rem)] mb-8 flex gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,3.5rem)] pb-2 [scrollbar-width:none]"
          >
            {categoriasMaquina.map((c) => {
              const activo = filtro === c.id;
              const count = c.id === "todas" ? maquinas.length : maquinas.filter((m) => m.categoria === c.id).length;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={activo}
                  onClick={() => cambiarFiltro(c.id)}
                  className={`relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors duration-300 ${
                    activo ? "border-verde-noche text-crema" : "border-[var(--linea-clara)] hover:border-verde-noche"
                  }`}
                >
                  {activo && (
                    <motion.span
                      layoutId="filtro-activo"
                      className="absolute inset-0 rounded-full bg-verde-noche"
                      transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                    />
                  )}
                  <span className="relative">
                    {c.label} <span className="tabular-nums opacity-70">({count})</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grilla con layout animation */}
          <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibles.map((m) => (
                <motion.li
                  key={m.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
                >
                  <MachineCard maquina={m} onOpen={() => setAbierta(m)} />
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
          {visibles.length === 0 && <p className="py-10 text-center">{maquinariaIntro.vacio}</p>}
        </LayoutGroup>
      </div>

      <AnimatePresence>{abierta && <MachineDrawer maquina={abierta} onClose={cerrar} />}</AnimatePresence>
    </section>
  );
}

function MachineCard({ maquina, onOpen }: { maquina: MaquinaConFotos; onOpen: () => void }) {
  const img = maquina.images[0];
  return (
    <article data-machine-card className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[var(--linea-clara)] bg-arena/60">
      <button
        type="button"
        onClick={onOpen}
        className="relative block aspect-[4/3] w-full overflow-hidden text-left"
        aria-label={`${ui.verFicha}: ${maquina.tipo} ${maquina.modelo}`}
      >
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-expo group-hover:scale-[1.05]">
          <Media
            src={img.src}
            alt={img.alt}
            available={img.available}
            fallback={<MachineArt categoria={maquina.categoria} />}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>
        <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-crema/95 px-4 py-2 text-sm font-semibold text-verde-noche transition-colors group-hover:bg-verde-noche group-hover:text-crema">
          <Plus className="h-4 w-4" aria-hidden="true" />
          {ui.verFicha}
        </span>
      </button>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow text-verde-campo">{maquina.tipo}</p>
        <h3 className="display mt-2 text-2xl">{maquina.modelo}</h3>
        <div className="mt-5">
          <SpecList specs={maquina.specs} limit={3} />
        </div>
        <div className="mt-5 flex items-baseline justify-between gap-4">
          <span className="text-sm text-verde-noche/75">Precio</span>
          <span className="font-display text-lg font-black">{maquina.precio}</span>
        </div>
        <WhatsAppLink
          message={waMessages.maquina(`${maquina.tipo.toLowerCase()} ${maquina.modelo}`)}
          source={`maquina:${maquina.slug}`}
          className="btn mt-6 w-full bg-verde-noche text-crema hover:bg-verde-hexa hover:text-verde-noche"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {ui.cotizar}
        </WhatsAppLink>
      </div>
    </article>
  );
}
