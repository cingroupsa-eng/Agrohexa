"use client";

/**
 * Punto único de entrada para GSAP. Todos los componentes importan desde acá
 * para que los plugins se registren una sola vez y solo en el cliente.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, MotionPathPlugin, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 0.9 });
  // Evita saltos en celulares cuando la barra de direcciones aparece/desaparece.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** true si el usuario pidió reducir el movimiento en su sistema. */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Media queries compartidas para gsap.matchMedia(). */
export const MQ = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)",
  motion: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
} as const;

export { gsap, ScrollTrigger, SplitText, MotionPathPlugin, useGSAP };
