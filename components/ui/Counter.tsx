"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  value: number;
  suffix?: string;
  /** Sin separador de miles (ej: un año). */
  plain?: boolean;
  duration?: number;
  className?: string;
};

const fmt = new Intl.NumberFormat("es-PY");

function format(n: number, plain?: boolean) {
  const r = Math.round(n);
  return plain ? String(r) : fmt.format(r);
}

/**
 * Contador animado de 0 al valor final, una sola vez, recién cuando es visible.
 * El HTML del servidor ya trae el valor final (SEO, sin JS y movimiento reducido).
 */
export default function Counter({ value, suffix = "", plain, duration = 2, className }: Props) {
  const num = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    const el = num.current;
    if (!el || prefersReducedMotion()) return;

    const state = { v: 0 };
    el.textContent = format(0, plain);

    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(state, {
          v: value,
          duration,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = format(state.v, plain);
          },
          onComplete: () => {
            el.textContent = format(value, plain);
          },
        });
      },
    });

    return () => {
      st.kill();
      // Si se desmonta a mitad de camino, que quede el valor real.
      el.textContent = format(value, plain);
    };
  }, [value, plain, duration]);

  return (
    <span className={className}>
      <span ref={num} className="tabular-nums">
        {format(value, plain)}
      </span>
      {suffix}
    </span>
  );
}
