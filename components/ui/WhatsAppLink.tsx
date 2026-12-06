"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { waLink } from "@/lib/whatsapp";
import { trackWhatsApp } from "@/lib/analytics";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  /** Mensaje prellenado. */
  message: string;
  /** Identificador del botón para analítica (ej: "hero", "maquina:cosechadora-1"). */
  source: string;
  children: ReactNode;
};

/** Link a WhatsApp con mensaje prellenado y evento de analítica. */
export default function WhatsAppLink({ message, source, children, onClick, ...rest }: Props) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        trackWhatsApp(source);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
