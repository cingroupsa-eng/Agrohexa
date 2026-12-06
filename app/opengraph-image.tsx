import { ogImage, OG_SIZE } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Agro Hexa: granos, ganadería, silvicultura y alquiler de maquinaria en Paraguay";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return ogImage({ eyebrow: "Paraguay · Desde 2018", title: "Granos, ganadería, silvicultura y maquinaria" });
}
