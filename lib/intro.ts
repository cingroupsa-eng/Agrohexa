"use client";

/**
 * Coordina el final del preloader con las animaciones de entrada (hero).
 * El preloader llama a markIntroDone(); el hero espera con whenIntroDone().
 */
const EVENT = "ah:intro-done";

declare global {
  interface Window {
    __ahIntroDone?: boolean;
  }
}

export function markIntroDone() {
  if (typeof window === "undefined" || window.__ahIntroDone) return;
  window.__ahIntroDone = true;
  window.dispatchEvent(new Event(EVENT));
}

/** Ejecuta cb cuando termina la intro. Devuelve una función para cancelar. */
export function whenIntroDone(cb: () => void): () => void {
  if (window.__ahIntroDone) {
    cb();
    return () => {};
  }
  window.addEventListener(EVENT, cb, { once: true });
  return () => window.removeEventListener(EVENT, cb);
}
