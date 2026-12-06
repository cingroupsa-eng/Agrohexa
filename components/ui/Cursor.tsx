"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Cursor personalizado (solo escritorio con mouse). Un punto que sigue al
 * puntero y se agranda con una etiqueta sobre elementos con `data-cursor="Ver"`.
 * Se desactiva en pantallas táctiles y con movimiento reducido.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled || !dot.current) return;
    const el = dot.current;
    gsap.set(el, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    let shown = false;
    let last = { x: -1, y: -1 };
    // Recalcula la etiqueta según lo que haya bajo el puntero (al hacer scroll,
    // clic o abrir un modal el elemento cambia aunque el mouse no se mueva).
    const refreshLabel = () => {
      if (last.x < 0) return;
      const target = document.elementFromPoint(last.x, last.y)?.closest("[data-cursor]");
      setLabel(target ? target.getAttribute("data-cursor") : null);
    };
    const onScroll = () => requestAnimationFrame(refreshLabel);
    const onClick = () => setTimeout(refreshLabel, 120);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (!shown) {
        gsap.set(el, { x: e.clientX, y: e.clientY });
        gsap.to(el, { autoAlpha: 1, duration: 0.3 });
        shown = true;
      }
      last = { x: e.clientX, y: e.clientY };
      xTo(e.clientX);
      yTo(e.clientY);
      const target = (e.target as Element | null)?.closest?.("[data-cursor]");
      setLabel(target ? target.getAttribute("data-cursor") : null);
    };
    const onLeave = () => {
      gsap.to(el, { autoAlpha: 0, duration: 0.3 });
      shown = false;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("click", onClick);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("click", onClick);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center"
    >
      <span
        className={[
          "flex items-center justify-center rounded-full font-semibold text-verde-noche transition-[width,height,background-color] duration-500 ease-expo",
          label ? "h-24 w-24 bg-dorado text-base" : "h-3 w-3 bg-verde-hexa text-[0px]",
        ].join(" ")}
      >
        {label}
      </span>
    </div>
  );
}
