"use client";

import { ScrollTrigger } from "@/lib/gsap";

/**
 * Cola de tareas "para cuando el navegador esté libre".
 * Las animaciones de las secciones de más abajo se preparan una por una,
 * en tareas separadas, en lugar de todas juntas al cargar. Así el hilo
 * principal no queda bloqueado y la página responde antes (mejor TBT/INP).
 * Al vaciarse la cola se recalculan las posiciones de ScrollTrigger.
 */
type Job = { fn: () => void; cancelled: boolean };
const queue: Job[] = [];
let scheduled = false;
let ranAny = false;

const ric: (cb: () => void) => void =
  typeof window !== "undefined" && "requestIdleCallback" in window
    ? (cb) => window.requestIdleCallback(cb, { timeout: 600 })
    : (cb) => window.setTimeout(cb, 16);

function pump() {
  scheduled = false;
  const job = queue.shift();
  if (job && !job.cancelled) {
    job.fn();
    ranAny = true;
  }
  if (queue.length) {
    scheduled = true;
    ric(pump);
  } else if (ranAny) {
    ranAny = false;
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }
}

/** Agenda `fn` para cuando haya tiempo libre. Devuelve una función para cancelar. */
export function afterIdle(fn: () => void): () => void {
  const job: Job = { fn, cancelled: false };
  queue.push(job);
  if (!scheduled) {
    scheduled = true;
    ric(pump);
  }
  return () => {
    job.cancelled = true;
  };
}
