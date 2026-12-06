"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/**
 * Revela su contenido (una imagen) con una máscara clip-path al entrar en
 * pantalla, con un leve zoom de salida en la imagen.
 */
export default function ImageReveal({
  children,
  className = "",
  start = "top 88%",
}: {
  children: ReactNode;
  className?: string;
  start?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;
      const inner = el.firstElementChild;
      gsap
        .timeline({ scrollTrigger: { trigger: el, start, once: true } })
        .fromTo(el, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.out" })
        .fromTo(inner, { scale: 1.2 }, { scale: 1, duration: 1.6, ease: "expo.out" }, 0);
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      <div className="absolute inset-0">{children}</div>
    </div>
  );
}
