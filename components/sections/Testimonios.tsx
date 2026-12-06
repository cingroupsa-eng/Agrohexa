"use client";

import { animate, m as motion, useMotionValue, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { testimonios } from "@/content/site";

/**
 * Carrusel arrastrable (mouse o dedo) con botones para teclado.
 * IMPORTANTE: usar solo testimonios reales (ver content/site.ts).
 */
export default function Testimonios() {
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const [bounds, setBounds] = useState({ left: 0, right: 0 });
  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);
  const reduce = useReducedMotion();
  const items = testimonios.items;

  const measure = useCallback(() => {
    if (!viewport.current || !track.current) return;
    const overflow = Math.max(0, track.current.scrollWidth - viewport.current.clientWidth);
    setBounds({ left: -overflow, right: 0 });
    const first = track.current.children[0] as HTMLElement | undefined;
    const gap = parseFloat(getComputedStyle(track.current).columnGap || "0");
    const step = first ? first.offsetWidth + gap : 0;
    setMaxIndex(step ? Math.ceil(overflow / step - 0.01) : 0);
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (viewport.current) ro.observe(viewport.current);
    return () => ro.disconnect();
  }, [measure]);

  const cardStep = () => {
    const first = track.current?.children[0] as HTMLElement | undefined;
    if (!first) return 0;
    const gap = parseFloat(getComputedStyle(track.current!).columnGap || "0");
    return first.offsetWidth + gap;
  };

  const goTo = (i: number) => {
    const clamped = Math.max(0, Math.min(maxIndex, i));
    const target = Math.max(bounds.left, -clamped * cardStep());
    setIndex(clamped);
    animate(x, target, reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 32 });
  };

  const onDragEnd = () => {
    const step = cardStep();
    if (!step) return;
    const i = Math.round(-x.get() / step);
    goTo(i);
  };

  return (
    <section aria-labelledby="testimonios-title" className="section-y overflow-hidden bg-verde-noche text-crema">
      <div className="container-x">
        <div className="mb-12 flex flex-col gap-8 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-3 text-dorado">
              <span className="h-2 w-2 rotate-45 bg-verde-hexa" aria-hidden="true" />
              {testimonios.eyebrow}
            </p>
            <h2 id="testimonios-title" className="display max-w-[16ch] text-[clamp(2.4rem,6vw,5.5rem)]">
              {testimonios.title}
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={index === 0}
              aria-label="Testimonio anterior"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--linea-oscura)] transition-colors hover:bg-crema hover:text-verde-noche disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-crema"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={index >= maxIndex}
              aria-label="Testimonio siguiente"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--linea-oscura)] transition-colors hover:bg-crema hover:text-verde-noche disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-crema"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div ref={viewport} className="cursor-grab active:cursor-grabbing">
          <motion.ul
            ref={track}
            className="flex gap-4 lg:gap-6"
            style={{ x }}
            drag="x"
            dragConstraints={bounds}
            dragElastic={0.12}
            onDragEnd={onDragEnd}
            aria-roledescription="carrusel"
          >
            {items.map((t, i) => (
              <li
                key={i}
                aria-roledescription="testimonio"
                aria-label={`${i + 1} de ${items.length}`}
                className="flex w-[85%] shrink-0 select-none flex-col justify-between rounded-[20px] bg-verde-campo p-7 sm:w-[60%] lg:w-[calc((100%-3rem)/3)] lg:p-9"
              >
                <Quote className="h-8 w-8 text-dorado" aria-hidden="true" />
                <blockquote className="mt-6 flex-1 text-xl leading-snug lg:text-2xl">“{t.quote}”</blockquote>
                <footer className="mt-10 border-t border-[var(--linea-oscura)] pt-5">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-sm text-crema/75">{t.role}</p>
                </footer>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
