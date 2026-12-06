import { galeria, maquinas, servicios, type Maquina, type Servicio } from "@/content/site";
import { assetExists } from "./assets.server";

export type ServicioConFoto = Servicio & { imageAvailable: boolean };
export type MaquinaConFotos = Omit<Maquina, "images"> & {
  images: (Maquina["images"][number] & { available: boolean })[];
};

/** Servicios con la info de si la foto existe (para usar placeholder si no). */
export function getServicios(): ServicioConFoto[] {
  return servicios.map((s) => ({ ...s, imageAvailable: assetExists(s.image) }));
}

export function getServicio(slug: string) {
  return getServicios().find((s) => s.slug === slug);
}

/** Máquinas con la info de qué fotos existen. */
export function getMaquinas(): MaquinaConFotos[] {
  return maquinas.map((m) => ({
    ...m,
    images: m.images.map((img) => ({ ...img, available: assetExists(img.src) })),
  }));
}

export function getMaquina(slug: string) {
  return getMaquinas().find((m) => m.slug === slug);
}

export type FotoGaleria = { src: string; alt: string; available: boolean };

/** Fotos de la galería con la info de si existen. */
export function getGaleria(): FotoGaleria[] {
  return galeria.images.map((img) => ({ ...img, available: assetExists(img.src) }));
}
