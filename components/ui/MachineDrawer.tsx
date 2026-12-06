"use client";

import Link from "next/link";
import { m as motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { maquinariaIntro, ui, waMessages } from "@/content/site";
import type { MaquinaConFotos } from "@/lib/catalog.server";
import { useLenis } from "@/components/layout/SmoothScroll";
import MachineGallery from "@/components/ui/MachineGallery";
import SpecList from "@/components/ui/SpecList";
import WhatsAppLink from "@/components/ui/WhatsAppLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

/**
 * Ficha de la máquina: panel lateral en escritorio, hoja inferior en celular.
 * Bloquea el scroll del fondo, se cierra con Escape o tocando fuera, y
 * devuelve el foco al botón que la abrió.
 */
export default function MachineDrawer({
  maquina,
  onClose,
}: {
  maquina: MaquinaConFotos;
  onClose: () => void;
}) {
  const lenis = useLenis();
  const closeBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    lenis?.stop();
    html.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      // Mantiene el foco dentro del panel.
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = "";
      lenis?.start();
      prevFocus?.focus({ preventScroll: true });
    };
  }, [lenis, onClose]);

  const titleId = `ficha-${maquina.slug}`;
  // Solo se monta tras un clic, así que window existe: panel lateral o inferior.
  const offscreen = window.matchMedia("(min-width: 1024px)").matches ? { x: "100%" } : { y: "100%" };

  return (
    <div className="fixed inset-0 z-[60]" role="presentation">
      <motion.div
        className="absolute inset-0 bg-verde-noche/60 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-lenis-prevent
        className="absolute inset-x-0 bottom-0 max-h-[92svh] overflow-y-auto overscroll-contain rounded-t-[20px] bg-crema text-verde-noche lg:inset-y-0 lg:left-auto lg:right-0 lg:max-h-none lg:w-[min(560px,92vw)] lg:rounded-none lg:rounded-l-[20px]"
        initial={offscreen}
        animate={{ x: 0, y: 0 }}
        exit={offscreen}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between bg-crema/95 px-6 py-4 backdrop-blur-sm">
          <span className="eyebrow text-verde-campo">{maquina.tipo}</span>
          <button
            ref={closeBtn}
            type="button"
            onClick={onClose}
            aria-label={ui.cerrar}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--linea-clara)] transition-colors hover:bg-verde-noche hover:text-crema"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="px-6 pb-[max(2rem,env(safe-area-inset-bottom))]">
          <h2 id={titleId} className="display mb-6 text-4xl">
            {maquina.modelo}
          </h2>
          <MachineGallery maquina={maquina} />
          <p className="mt-6 text-lg leading-snug text-verde-noche/85">{maquina.resumen}</p>
          <h3 className="eyebrow mb-3 mt-8 text-verde-campo">{maquinariaIntro.fichaTitle}</h3>
          <SpecList specs={maquina.specs} />
          <div className="mt-6 flex items-baseline justify-between gap-4">
            <span className="text-sm text-verde-noche/75">{maquinariaIntro.precioLabel}</span>
            <span className="display text-2xl">{maquina.precio}</span>
          </div>
          <div className="mt-8 flex flex-col gap-3">
            <WhatsAppLink
              message={waMessages.maquina(`${maquina.tipo.toLowerCase()} ${maquina.modelo}`)}
              source={`maquina-ficha:${maquina.slug}`}
              className="btn w-full bg-whatsapp text-verde-noche hover:bg-verde-hexa"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {ui.cotizar}
            </WhatsAppLink>
            <Link
              href={`/maquinaria/${maquina.slug}`}
              className="btn w-full border border-verde-noche/30 hover:border-verde-noche hover:bg-verde-noche hover:text-crema"
            >
              {maquinariaIntro.verPagina}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
