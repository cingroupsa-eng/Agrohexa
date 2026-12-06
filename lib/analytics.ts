"use client";

type Gtag = (...args: unknown[]) => void;
type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
    dataLayer?: unknown[];
  }
}

export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "";
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

/** Evento genérico (GA4 + Meta Pixel si están configurados). */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
  window.fbq?.("trackCustom", event, params);
}

/**
 * Evento personalizado para cada clic a WhatsApp.
 * `source` identifica el botón (hero, header, maquina:slug, etc.).
 */
export function trackWhatsApp(source: string) {
  track("whatsapp_click", { source });
  // "Contact" es un evento estándar de Meta, útil para campañas.
  if (typeof window !== "undefined") window.fbq?.("track", "Contact", { source });
}
