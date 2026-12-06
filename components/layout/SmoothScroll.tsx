"use client";

import Lenis from "lenis";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

const LenisContext = createContext<Lenis | null>(null);

/** Devuelve la instancia de Lenis (null si hay movimiento reducido). */
export function useLenis() {
  return useContext(LenisContext);
}

/**
 * Smooth scroll con Lenis, sincronizado con el ticker de GSAP para que
 * ScrollTrigger y Lenis lean exactamente la misma posición en cada frame.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    // Sin smooth scroll si el usuario prefiere menos movimiento.
    if (prefersReducedMotion()) return;

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // En táctil dejamos el scroll nativo (más natural y más rápido).
      syncTouch: false,
    });

    instance.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    setLenis(instance);

    return () => {
      gsap.ticker.remove(raf);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  // Recalcula los ScrollTrigger cuando terminan de cargar imágenes y fuentes.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });
    document.fonts?.ready.then(refresh).catch(() => {});

    // Imágenes con lazy loading que cargan después: refresco con debounce.
    let t: ReturnType<typeof setTimeout> | undefined;
    const onImgLoad = (e: Event) => {
      if (!(e.target instanceof HTMLImageElement)) return;
      clearTimeout(t);
      t = setTimeout(refresh, 150);
    };
    document.addEventListener("load", onImgLoad, true);

    return () => {
      window.removeEventListener("load", refresh);
      document.removeEventListener("load", onImgLoad, true);
      clearTimeout(t);
    };
  }, []);

  // Links internos con ancla (#seccion o /#seccion en la misma página):
  // scroll suave con Lenis en vez del salto nativo.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href*='#']") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(el, { force: true, duration: 1.4 });
      else el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      history.replaceState(null, "", url.hash);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
