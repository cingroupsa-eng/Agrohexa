import { maquinas } from "@/content/site";
import { ogImage, OG_SIZE } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Maquinaria agrícola en alquiler — Agro Hexa";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return maquinas.map((m) => ({ slug: m.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = maquinas.find((x) => x.slug === slug);
  return ogImage({ eyebrow: "Alquiler de maquinaria", title: m ? `${m.tipo} ${m.modelo}` : "Maquinaria" });
}
