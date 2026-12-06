"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  as?: ElementType;
  className?: string;
  id?: string;
  children: ReactNode;
  /** "lines": línea por línea con máscara. "chars": letra por letra. */
  by?: "lines" | "chars";
  stagger?: number;
  /** Punto de inicio de ScrollTrigger. */
  start?: string;
};

/**
 * Texto que se revela con máscara al entrar en pantalla. Usa SplitText con
 * autoSplit, así las líneas se recalculan si cambia el ancho de la pantalla.
 */
export default function RevealText({
  as: Tag = "h2",
  className,
  id,
  children,
  by = "lines",
  stagger,
  start = "top 85%",
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || prefersReducedMotion()) return;

      let played = false;
      let split: SplitText | null = null;
      // Separar el texto cuesta: lo hacemos recién cuando el bloque se acerca a la
      // pantalla (no todos juntos al cargar), así la página responde antes.
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((e) => e.isIntersecting)) return;
          io.disconnect();
          split = SplitText.create(el, {
        type: by === "chars" ? "words,chars" : "lines",
        mask: by,
        autoSplit: true,
        // Por líneas el texto sigue legible para lectores de pantalla; por
        // letras se agrega aria-label (solo en títulos, donde está permitido).
        aria: by === "chars" ? "auto" : "none",
        onSplit(self) {
          gsap.set(el, { autoAlpha: 1 });
          const targets = by === "chars" ? self.chars : self.lines;
          // Si ya se reveló y cambia el ancho, no se vuelve a ocultar.
          if (played) return;
          return gsap.from(targets, {
            yPercent: 110,
            duration: by === "chars" ? 0.9 : 1.1,
            stagger: stagger ?? (by === "chars" ? 0.025 : 0.1),
            ease: "expo.out",
            scrollTrigger: {
              trigger: el,
              start,
              once: true,
              onEnter: () => {
                played = true;
              },
            },
          });
        },
          });
        },
        { rootMargin: "0px 0px 60% 0px" },
      );
      io.observe(el);

      return () => {
        io.disconnect();
        split?.revert();
      };
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} data-reveal className={className}>
      {children}
    </Tag>
  );
}
