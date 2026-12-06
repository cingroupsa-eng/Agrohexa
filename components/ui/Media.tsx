import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  src: string;
  alt: string;
  /** true si el archivo existe en public/ (se calcula en el servidor). */
  available: boolean;
  /** Ilustración que se muestra mientras no hay foto. */
  fallback: ReactNode;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * Imagen optimizada con next/image (AVIF/WebP, lazy load) o, si la foto todavía
 * no se cargó, una ilustración de la marca con el mismo texto alternativo.
 * El contenedor padre debe tener posición relativa y tamaño definido.
 */
export default function Media({ src, alt, available, fallback, sizes, priority, className = "" }: Props) {
  if (available) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div role="img" aria-label={alt} className={`absolute inset-0 ${className}`}>
      {fallback}
    </div>
  );
}
