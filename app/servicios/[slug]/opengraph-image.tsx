import { servicios } from "@/content/site";
import { ogImage, OG_SIZE } from "@/lib/og";

export const dynamic = "force-static";

export const alt = "Servicio de Agro Hexa";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return servicios.map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = servicios.find((x) => x.slug === slug);
  return ogImage({ eyebrow: "Servicios · Agro Hexa", title: s?.title ?? "Agro Hexa" });
}
