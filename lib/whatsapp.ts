import { WHATSAPP } from "@/content/site";

/** Arma el link de WhatsApp con un mensaje prellenado. */
export function waLink(message: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}
