"use client";

import { useRef } from "react";
import { marquee } from "@/content/site";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const BASE_SPEED = 70; // px por segundo
const MAX_BOOST = 10; // multiplicador máximo por velocidad de scroll

/**
 * Cinta dorada infinita con los rubros. Avanza sola, se acelera con la
 * velocidad del scroll y cambia de dirección cuando el usuario sube.
 */
export default function Marquee() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const tr = track.current;
      if (!el || !tr || prefersReducedMotion()) return;

      const group = tr.firstElementChild as HTMLElement;
      let width = group.offsetWidth;
      let x = 0;
      let dir = 1;
      let boost = 0;
      let visible = false;
      const setX = gsap.quickSetter(tr, "x", "px");

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          visible = self.isActive;
        },
        onUpdate: (self) => {
          dir = self.direction;
          boost = Math.min(Math.abs(self.getVelocity()) / 250, MAX_BOOST);
        },
        onRefresh: () => {
          width = group.offsetWidth;
        },
      });
      visible = st.isActive;

      const tick = (_t: number, deltaMs: number) => {
        if (!visible) return;
        const dt = Math.min(deltaMs, 50) / 1000;
        boost *= 0.92; // vuelve suave a la velocidad base
        x -= BASE_SPEED * (1 + boost) * dt * dir;
        x = gsap.utils.wrap(-width, 0, x);
        setX(x);
      };
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        st.kill();
      };
    },
    { scope: root },
  );

  // Repetimos la lista para cubrir pantallas anchas sin huecos.
  const items = [...marquee, ...marquee];

  return (
    <div
      ref={root}
      className="relative overflow-hidden border-y border-verde-noche/10 bg-dorado py-5 text-verde-noche lg:py-7"
    >
      <h2 className="sr-only">Nuestros rubros</h2>
      <div ref={track} className="flex w-max will-change-transform">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1 ? true : undefined}
            className="flex shrink-0 items-center"
          >
            {items.map((item, i) => (
              <li key={`${item}-${i}`} className="flex items-center" aria-hidden={i >= marquee.length ? true : undefined}>
                <span className="display whitespace-nowrap px-6 text-[clamp(2rem,6vw,4.75rem)] lg:px-10">
                  {item}
                </span>
                <svg viewBox="0 0 20 22" className="h-5 w-5 shrink-0 lg:h-7 lg:w-7" aria-hidden="true">
                  <path d="M10 0l10 5.5v11L10 22 0 16.5v-11Z" fill="var(--verde-noche)" />
                </svg>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
