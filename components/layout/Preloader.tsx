"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { markIntroDone } from "@/lib/intro";
import { useLenis } from "@/components/layout/SmoothScroll";
import LogoMark from "@/components/ui/LogoMark";

const STORAGE_KEY = "ah-preloaded";

/**
 * Preloader de la primera visita: el ícono se dibuja, el contador va de 0 a 100
 * y sale con una cortina hacia arriba. Duración total: 2 segundos.
 * En visitas siguientes de la misma sesión (o con movimiento reducido) no aparece:
 * el script de arranque agrega `ah-seen` al <html> y el CSS lo oculta antes de pintar.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(false);
  const lenis = useLenis();

  useGSAP(
    () => {
      const html = document.documentElement;
      if (html.classList.contains("ah-seen")) {
        markIntroDone();
        setDone(true);
        return;
      }

      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* modo privado: no pasa nada */
      }
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      window.scrollTo(0, 0);
      html.style.overflow = "hidden";

      const counter = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          // (No agregamos "ah-seen" aquí: cambiar una clase del <html> obliga a
          // recalcular los estilos de toda la página justo al terminar la intro.)
          html.style.overflow = "";
          setDone(true);
        },
      });

      tl.fromTo(
        "[data-logo-stroke]",
        { strokeDasharray: 1, strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.15, stagger: 0.12, ease: "power2.inOut" },
        0,
      )
        .to(
          counter,
          {
            v: 100,
            duration: 1.3,
            ease: "power2.inOut",
            onUpdate: () => {
              if (count.current) count.current.textContent = String(Math.round(counter.v));
            },
          },
          0,
        )
        .to("[data-preloader-content]", { autoAlpha: 0, y: -24, duration: 0.35, ease: "power2.in" }, 1.3)
        .add(markIntroDone, 1.45)
        .to(root.current, { yPercent: -100, duration: 0.55, ease: "expo.inOut" }, 1.45);

      return () => {
        html.style.overflow = "";
      };
    },
    { scope: root },
  );

  // Lenis puede inicializarse después del preloader: lo frenamos mientras dura.
  useEffect(() => {
    if (!lenis) return;
    if (done) lenis.start();
    else lenis.stop();
  }, [lenis, done]);

  if (done) return null;

  return (
    <div
      ref={root}
      data-preloader
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-verde-noche text-crema will-change-transform"
    >
      <div data-preloader-content className="flex flex-col items-center gap-6">
        <LogoMark className="h-20 w-20 text-verde-hexa" strokeWidth={2.5} />
        <span className="font-display text-2xl font-black lowercase tracking-[-0.02em]">agro hexa</span>
      </div>
      <span
        ref={count}
        className="display absolute bottom-6 right-6 text-[18vw] leading-none text-crema/15 tabular-nums lg:text-[10vw]"
      >
        0
      </span>
    </div>
  );
}
