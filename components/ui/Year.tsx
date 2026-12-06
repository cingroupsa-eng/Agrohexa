"use client";

/** Año actual calculado en el navegador (no queda "congelado" en el build). */
export default function Year() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
