"use client";

import { AnimatePresence, m as motion } from "framer-motion";
import { useState } from "react";
import type { MaquinaConFotos } from "@/lib/catalog.server";
import Media from "@/components/ui/Media";
import MachineArt from "@/components/illustrations/MachineArt";

/** Galería de fotos de una máquina: imagen principal + miniaturas. */
export default function MachineGallery({ maquina, priority }: { maquina: MaquinaConFotos; priority?: boolean }) {
  const [index, setIndex] = useState(0);
  const current = maquina.images[index] ?? maquina.images[0];

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-arena">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <Media
              src={current.src}
              alt={current.alt}
              available={current.available}
              fallback={<MachineArt categoria={maquina.categoria} />}
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority={priority}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      {maquina.images.length > 1 && (
        <ul className="mt-3 grid grid-cols-4 gap-3" aria-label="Fotos">
          {maquina.images.map((img, i) => (
            <li key={img.src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ver foto ${i + 1}`}
                aria-pressed={i === index}
                className={`relative block aspect-[4/3] w-full overflow-hidden rounded-xl border-2 transition-colors ${
                  i === index ? "border-verde-hexa" : "border-transparent"
                }`}
              >
                <Media
                  src={img.src}
                  alt=""
                  available={img.available}
                  fallback={<MachineArt categoria={maquina.categoria} />}
                  sizes="120px"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
