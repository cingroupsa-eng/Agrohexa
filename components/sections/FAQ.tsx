"use client";

import { AnimatePresence, m as motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { faq } from "@/content/site";

/** Acordeón: un ítem abierto a la vez, con altura animada. */
export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const baseId = useId();

  return (
    <section id="preguntas" aria-labelledby="faq-title" className="section-y bg-crema text-verde-noche">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-6 flex items-center gap-3 text-verde-campo">
            <span className="h-2 w-2 rotate-45 bg-verde-hexa" aria-hidden="true" />
            {faq.eyebrow}
          </p>
          <h2 id="faq-title" className="display max-w-[12ch] text-[clamp(2.4rem,6vw,5.5rem)] lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
            {faq.title}
          </h2>
        </div>
        <ul className="border-t border-[var(--linea-clara)] lg:col-span-7">
          {faq.items.map((item, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-b${i}`;
            const panelId = `${baseId}-p${i}`;
            return (
              <li key={item.q} className="border-b border-[var(--linea-clara)]">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left lg:py-8"
                  >
                    <span className="font-display text-xl font-bold leading-tight lg:text-2xl">{item.q}</span>
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen ? "border-verde-noche bg-verde-noche text-crema" : "border-[var(--linea-clara)] group-hover:border-verde-noche"
                      }`}
                      aria-hidden="true"
                    >
                      <Plus className={`h-5 w-5 transition-transform duration-500 ease-expo ${isOpen ? "rotate-45" : ""}`} />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-14 text-lg leading-relaxed text-verde-noche/85">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
